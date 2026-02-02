export interface Todo {
    id: string;
    title: string;
    description?: string;
    isCompleted: boolean;
    priority: 'low' | 'medium' | 'high';
    createdAt: Date;
}
