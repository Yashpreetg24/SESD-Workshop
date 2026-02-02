import { Todo } from '../models/Todo';
import { TodoRepository } from '../repositories/TodoRepository';

export class TodoService {
    private repository: TodoRepository;

    constructor() {
        this.repository = new TodoRepository();
    }

    async createTodo(data: Omit<Todo, 'id' | 'createdAt'>): Promise<Todo> {
        if (!data.title) {
            throw new Error('Title is required');
        }

        const newTodo: Todo = {
            id: Math.random().toString(36).substring(7),
            createdAt: new Date(),
            ...data,
            isCompleted: data.isCompleted || false,
            priority: data.priority || 'medium'
        };

        return this.repository.create(newTodo);
    }

    async getAllTodos(query: any) {
        return this.repository.findAll(query);
    }

    async getTodoById(id: string) {
        const todo = await this.repository.findById(id);
        if (!todo) throw new Error('Todo not found');
        return todo;
    }

    async updateTodo(id: string, updates: Partial<Todo>) {
        const updated = await this.repository.update(id, updates);
        if (!updated) throw new Error('Todo not found');
        return updated;
    }

    async deleteTodo(id: string) {
        const deleted = await this.repository.delete(id);
        if (!deleted) throw new Error('Todo not found');
        return true;
    }
}
