import axios from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const getBaseUrl = () => {
    if (Platform.OS === 'web') return 'http://localhost:3000';

    // Attempt to get the IP address of the machine running Expo Go
    const debuggerHost = Constants.expoConfig?.hostUri;
    const localhost = debuggerHost?.split(':')[0];

    if (!localhost) {
        // Fallback for Android Emulator if hostUri is missing (e.g. standalone app)
        return Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';
    }

    return `http://${localhost}:3000`;
};

export const client = axios.create({
    baseURL: getBaseUrl(),
    timeout: 10000, // Timeout after 10 seconds
    headers: {
        'Content-Type': 'application/json',
    },
});
