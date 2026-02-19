import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const { login, isLoading } = useAuth();

    return (
        <SafeAreaView className="flex-1 bg-white justify-center items-center p-4">
            <Text className="text-2xl font-bold mb-8 text-emerald-700">EcoAction Connexion</Text>

            <View className="w-full max-w-sm">
                <Text className="mb-2 text-gray-700">Email</Text>
                <TextInput
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                    placeholder="user@example.com"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <TouchableOpacity
                    className={`w-full bg-emerald-600 p-4 rounded-lg items-center ${isLoading ? 'opacity-70' : ''}`}
                    onPress={() => login(email)}
                    disabled={isLoading}
                >
                    <Text className="text-white font-bold text-lg">
                        {isLoading ? 'Connexion en cours...' : 'Se connecter / S\'inscrire'}
                    </Text>
                </TouchableOpacity>

                <Text className="mt-4 text-center text-gray-500 text-sm">
                    Pour le test, utilisez : user@example.com
                </Text>
            </View>
        </SafeAreaView>
    );
}
