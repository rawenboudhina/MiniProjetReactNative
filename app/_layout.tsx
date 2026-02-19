import "../global.css";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";

const queryClient = new QueryClient();

import { AuthProvider } from "../src/context/AuthContext";

export default function RootLayout() {
    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <SafeAreaProvider>
                    <Stack screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="(tabs)" />
                        <Stack.Screen name="login" options={{ presentation: 'modal' }} />
                        <Stack.Screen name="mission/[id]" options={{ presentation: 'modal', headerTitle: 'Détails' }} />
                    </Stack>
                </SafeAreaProvider>
            </AuthProvider>
        </QueryClientProvider>
    );
}
