export interface User {
    id: string;
    email: string;
    name: string;
    stats: {
        actions_completed: number;
    };
}

export interface Mission {
    id: string;
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    spots_total: number;
    spots_taken: number;
}

export interface Participation {
    id: string; // usually userId_missionId
    user_id: string;
    mission_id: string;
    status: 'confirmed' | 'cancelled';
}
