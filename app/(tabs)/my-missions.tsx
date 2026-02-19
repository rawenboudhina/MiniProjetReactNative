import React from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getMissions, getParticipations } from '../../src/api/missions';
import { useAuth } from '../../src/context/AuthContext';
import { MissionItem } from '../../src/components/MissionItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';

export default function MyMissionsScreen() {
    const { user } = useAuth();

    const { data: participations, isLoading: isLoadingParticipations } = useQuery({
        queryKey: ['participations', user?.id],
        queryFn: () => getParticipations(user!.id),
        enabled: !!user,
    });

    const { data: missions, isLoading: isLoadingMissions } = useQuery({
        queryKey: ['missions'],
        queryFn: getMissions,
    });

    if (!user) {
        return <Redirect href="/login" />;
    }

    if (isLoadingParticipations || isLoadingMissions) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    const myMissions = missions?.filter(mission =>
        participations?.some(p => p.mission_id === mission.id)
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
            <View className="p-4 bg-white shadow-sm mb-2">
                <Text className="text-2xl font-bold text-emerald-800">Mes Missions</Text>
            </View>

            <FlatList
                data={myMissions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MissionItem mission={item} />}
                contentContainerStyle={{ padding: 16 }}
                ListEmptyComponent={
                    <View className="items-center mt-10">
                        <Text className="text-gray-500">Vous n'êtes inscrit à aucune mission.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}
