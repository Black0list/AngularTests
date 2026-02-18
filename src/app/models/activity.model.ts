export interface Activity {
    id: number;
    type: string;
    duration: number;
    calories: number;
    intensity: 'low' | 'medium' | 'high';
    date: string;
}
