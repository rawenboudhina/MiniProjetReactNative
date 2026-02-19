import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMission, joinMission, leaveMission, getParticipations } from '../../src/api/missions';
import { useAuth } from '../../src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MissionDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: mission, isLoading: isLoadingMission } = useQuery({
        queryKey: ['mission', id],
        queryFn: () => getMission(id!),
        enabled: !!id,
    });

    const { data: participations } = useQuery({
        queryKey: ['participations', user?.id],
        queryFn: () => getParticipations(user!.id),
        enabled: !!user,
    });

    const userParticipation = participations?.find(p => p.mission_id === id);
    const isParticipating = !!userParticipation;

    const joinMutation = useMutation({
        mutationFn: joinMission,
        onMutate: async (newParticipation) => {
            await queryClient.cancelQueries({ queryKey: ['participations', user?.id] });
            const previousParticipations = queryClient.getQueryData(['participations', user?.id]);

            queryClient.setQueryData(['participations', user?.id], (old: any) => [
                ...(old || []),
                { ...newParticipation, id: 'temp-id', status: 'confirmed' },
            ]);

            return { previousParticipations };
        },
        onError: (err, newParticipation, context: any) => {
            queryClient.setQueryData(['participations', user?.id], context.previousParticipations);
            Alert.alert('Erreur', "Impossible de rejoindre la mission.");
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['participations', user?.id] });
            queryClient.invalidateQueries({ queryKey: ['missions'] });
            queryClient.invalidateQueries({ queryKey: ['mission', id] });
        },
    });

    const leaveMutation = useMutation({
        mutationFn: leaveMission,
        onMutate: async (participationId) => {
            await queryClient.cancelQueries({ queryKey: ['participations', user?.id] });
            const previousParticipations = queryClient.getQueryData(['participations', user?.id]);

            queryClient.setQueryData(['participations', user?.id], (old: any) =>
                old?.filter((p: any) => p.id !== participationId)
            );

            return { previousParticipations };
        },
        onError: (err, variables, context: any) => {
            queryClient.setQueryData(['participations', user?.id], context.previousParticipations);
            Alert.alert('Erreur', "Impossible de quitter la mission.");
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['participations', user?.id] });
            queryClient.invalidateQueries({ queryKey: ['missions'] });
            queryClient.invalidateQueries({ queryKey: ['mission', id] });
        },
    });

    if (isLoadingMission) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    if (!mission) {
        return (
            <View className="flex-1 justify-center items-center">
                <Text>Mission non trouvée</Text>
            </View>
        );
    }

    const handleAction = () => {
        if (isParticipating) {
            leaveMutation.mutate(userParticipation.id);
        } else {
            if (mission.spots_taken >= mission.spots_total) {
                Alert.alert('Complet', 'Il n\'y a plus de places disponibles.');
                return;
            }
            joinMutation.mutate({
                user_id: user!.id,
                mission_id: mission.id,
                status: 'confirmed',
            });
        }
    };

    return (
        <View className="flex-1 bg-white">
            <ScrollView className="flex-1">
                <View className="bg-emerald-100 p-8 items-center justify-center">
                    <Ionicons name={getIconName(mission.category)} size={64} color="#047857" />
                    <Text className="text-emerald-800 text-lg font-bold mt-2">{mission.category}</Text>
                </View>

                <View className="p-6">
                    <Text className="text-2xl font-bold text-gray-800 mb-2">{mission.title}</Text>

                    <View className="flex-row items-center mb-4">
                        <Ionicons name="location" size={20} color="#6b7280" />
                        <Text className="text-gray-600 ml-2 text-base">{mission.location}</Text>
                    </View>

                    <View className="flex-row items-center mb-4">
                        <Ionicons name="calendar" size={20} color="#6b7280" />
                        <Text className="text-gray-600 ml-2 text-base">
                            {new Date(mission.date).toLocaleDateString()} à {new Date(mission.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Text>
                    </View>

                    <View className="flex-row items-center mb-6">
                        <Ionicons name="people" size={20} color="#6b7280" />
                        <Text className="text-gray-600 ml-2 text-base">
                            {mission.spots_taken} / {mission.spots_total} places prises
                        </Text>
                    </View>

                    <View className="bg-gray-50 p-4 rounded-lg mb-6">
                        <Text className="text-gray-800 leading-relaxed font-medium">Description</Text>
                        <Text className="text-gray-600 leading-relaxed mt-1">{mission.description}</Text>
                    </View>
                </View>
            </ScrollView>

            <View className="p-4 border-t border-gray-100">
                <TouchableOpacity
                    className={`w-full p-4 rounded-lg items-center ${isParticipating ? 'bg-red-500' : 'bg-emerald-600'
                        } ${mission.spots_taken >= mission.spots_total && !isParticipating ? 'opacity-50' : ''}`}
                    onPress={handleAction}
                    disabled={mission.spots_taken >= mission.spots_total && !isParticipating}
                >
                    <Text className="text-white font-bold text-lg">
                        {isParticipating ? 'Annuler ma participation' : 'Je participe !'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

function getIconName(category: string) {
    switch (category) {
        case 'Nettoyage': return 'trash-bin';
        case 'Plantation': return 'leaf';
        case 'Atelier': return 'construct';
        default: return 'help-circle';
    }
}
