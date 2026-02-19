import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getMissions } from '../../src/api/missions';
import { MissionItem } from '../../src/components/MissionItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { Redirect } from 'expo-router';

const CATEGORIES = ['Tout', 'Nettoyage', 'Plantation', 'Atelier'];

export default function MissionsScreen() {
    const { user } = useAuth();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Tout');

    const { data: missions, isLoading, error } = useQuery({
        queryKey: ['missions'],
        queryFn: getMissions,
    });

    if (!user) {
        return <Redirect href="/login" />;
    }

    if (isLoading) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    if (error) {
        return (
            <View className="flex-1 justify-center items-center">
                <Text className="text-red-500">Erreur lors du chargement des missions</Text>
            </View>
        );
    }

    const filteredMissions = missions?.filter((mission) => {
        const matchesSearch = mission.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'Tout' || mission.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
            <View className="p-4 bg-white shadow-sm z-10">
                <Text className="text-2xl font-bold text-emerald-800 mb-4">Explorer</Text>

                {/* Search Bar */}
                <View className="flex-row items-center bg-gray-100 rounded-lg p-2 mb-4">
                    <Ionicons name="search" size={20} color="#9ca3af" />
                    <TextInput
                        className="flex-1 ml-2 text-gray-700"
                        placeholder="Rechercher une mission..."
                        value={search}
                        onChangeText={setSearch}
                    />
                </View>

                {/* Categories */}
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={CATEGORIES}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            className={`px-4 py-2 rounded-full mr-2 ${selectedCategory === item ? 'bg-emerald-600' : 'bg-gray-200'
                                }`}
                            onPress={() => setSelectedCategory(item)}
                        >
                            <Text
                                className={`${selectedCategory === item ? 'text-white' : 'text-gray-700'
                                    } font-medium`}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <FlatList
                data={filteredMissions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MissionItem mission={item} />}
                contentContainerStyle={{ padding: 16 }}
                ListEmptyComponent={
                    <Text className="text-center text-gray-500 mt-10">Aucune mission trouvée</Text>
                }
            />
        </SafeAreaView>
    );
}
