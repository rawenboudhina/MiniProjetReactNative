import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { getParticipations } from '../../src/api/missions';

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    const { data: participations } = useQuery({
        queryKey: ['participations', user?.id],
        queryFn: () => getParticipations(user!.id),
        enabled: !!user,
    });

    if (!user) {
        return <Redirect href="/login" />;
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="bg-emerald-600 pb-10 pt-6 px-6 rounded-b-3xl items-center">
                <View className="w-24 h-24 bg-white rounded-full items-center justify-center mb-4">
                    <Ionicons name="person" size={48} color="#059669" />
                </View>
                <Text className="text-white text-xl font-bold">{user.name}</Text>
                <Text className="text-emerald-100">{user.email}</Text>
            </View>

            <View className="p-6 -mt-8">
                <View className="bg-white p-6 rounded-xl shadow-sm mb-6 flex-row justify-between items-center">
                    <View className="items-center flex-1">
                        <Text className="text-3xl font-bold text-emerald-600">{user.stats.actions_completed}</Text>
                        <Text className="text-gray-500 text-xs text-center">Actions Réalisées</Text>
                    </View>
                    <View className="h-10 w-[1px] bg-gray-200" />
                    <View className="items-center flex-1">
                        <Text className="text-3xl font-bold text-emerald-600">{participations?.length || 0}</Text>
                        <Text className="text-gray-500 text-xs text-center">Inscriptions</Text>
                    </View>
                </View>

                <TouchableOpacity
                    className="bg-white flex-row items-center p-4 rounded-xl shadow-sm mb-4"
                    onPress={logout}
                >
                    <View className="w-10 h-10 bg-red-100 rounded-full items-center justify-center mr-4">
                        <Ionicons name="log-out-outline" size={24} color="#ef4444" />
                    </View>
                    <Text className="text-gray-700 font-medium text-lg">Se déconnecter</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
