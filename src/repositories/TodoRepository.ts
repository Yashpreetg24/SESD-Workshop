import { Todo } from '../models/Todo';

export class TodoRepository {
    private todos: Todo[] = [];

    async create(todo: Todo): Promise<Todo> {
        this.todos.push(todo);
        return todo;
    }

    async findAll(query: any): Promise<{ data: Todo[]; total: number }> {
        let filtered = this.todos;

        // Search
        if (query.search) {
            const searchLower = query.search.toLowerCase();
            filtered = filtered.filter(t =>
                t.title.toLowerCase().includes(searchLower) ||
                t.description?.toLowerCase().includes(searchLower)
            );
        }

        // Filter by completion
        if (query.isCompleted !== undefined) {
            const isCompleted = query.isCompleted === 'true';
            filtered = filtered.filter(t => t.isCompleted === isCompleted);
        }

        // Filter by priority
        if (query.priority) {
            filtered = filtered.filter(t => t.priority === query.priority);
        }

        // Sort
        if (query.sortBy) {
            const sortField = query.sortBy as keyof Todo;
            const order = query.order === 'desc' ? -1 : 1;

            filtered.sort((a, b) => {
                if (a[sortField]! < b[sortField]!) return -1 * order;
                if (a[sortField]! > b[sortField]!) return 1 * order;
                return 0;
            });
        } else {
            // Default sort by createdAt desc
            filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        }

        // Pagination
        const page = parseInt(query.page as string) || 1;
        const limit = parseInt(query.limit as string) || 50; // Higher default for Todos
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;

        const paginated = filtered.slice(startIndex, endIndex);

        return { data: paginated, total: filtered.length };
    }

    async findById(id: string): Promise<Todo | undefined> {
        return this.todos.find(t => t.id === id);
    }

    async update(id: string, updates: Partial<Todo>): Promise<Todo | undefined> {
        const index = this.todos.findIndex(t => t.id === id);
        if (index === -1) return undefined;

        this.todos[index] = { ...this.todos[index], ...updates };
        return this.todos[index];
    }

    async delete(id: string): Promise<boolean> {
        const index = this.todos.findIndex(t => t.id === id);
        if (index === -1) return false;

        this.todos.splice(index, 1);
        return true;
    }
}
