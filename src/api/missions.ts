import { client } from './client';
import { Mission, Participation } from '../types';

export const getMissions = async (): Promise<Mission[]> => {
    const response = await client.get<Mission[]>('/missions');
    return response.data;
};

export const getMission = async (id: string): Promise<Mission> => {
    const response = await client.get<Mission>(`/missions/${id}`);
    return response.data;
};

export const getParticipations = async (userId: string): Promise<Participation[]> => {
    const response = await client.get<Participation[]>(`/participations?user_id=${userId}`);
    return response.data;
};

export const joinMission = async (participation: Omit<Participation, 'id'>): Promise<Participation> => {
    // Generate a simple ID
    const newParticipation = {
        ...participation,
        id: `${participation.user_id}_${participation.mission_id}`
    };
    const response = await client.post<Participation>('/participations', newParticipation);
    return response.data;
};

export const leaveMission = async (participationId: string): Promise<void> => {
    await client.delete(`/participations/${participationId}`);
};
