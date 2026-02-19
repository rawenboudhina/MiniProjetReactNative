import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Mission } from '../types';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface Props {
    mission: Mission;
}

export const MissionItem: React.FC<Props> = ({ mission }) => {
    return (
        <Link href={`/mission/${mission.id}`} asChild>
            <TouchableOpacity className="bg-white p-4 rounded-xl shadow-sm mb-3 border border-gray-100">
                <View className="flex-row justify-between items-start mb-2">
                    <View className="bg-emerald-100 px-2 py-1 rounded">
                        <Text className="text-emerald-700 text-xs font-bold">{mission.category}</Text>
                    </View>
                    <View className="flex-row items-center">
                        <Ionicons name="people" size={14} color="#6b7280" />
                        <Text className="text-gray-500 text-xs ml-1">
                            {mission.spots_taken}/{mission.spots_total}
                        </Text>
                    </View>
                </View>

                <Text className="text-lg font-bold text-gray-800 mb-1">{mission.title}</Text>
                <View className="flex-row items-center mb-1">
                    <Ionicons name="calendar-outline" size={14} color="#6b7280" />
                    <Text className="text-gray-500 text-sm ml-1">{new Date(mission.date).toLocaleDateString()}</Text>
                </View>
                <View className="flex-row items-center">
                    <Ionicons name="location-outline" size={14} color="#6b7280" />
                    <Text className="text-gray-500 text-sm ml-1">{mission.location}</Text>
                </View>
            </TouchableOpacity>
        </Link>
    );
};
