import { Request, Response, NextFunction } from 'express';
import { TodoService } from '../services/TodoService';

export class TodoController {
    private service: TodoService;

    constructor() {
        this.service = new TodoService();
    }

    create = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const todo = await this.service.createTodo(req.body);
            res.status(201).json(todo);
        } catch (error) {
            res.status(400).json({ error: (error as Error).message });
        }
    };

    getAll = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await this.service.getAllTodos(req.query);
            res.json(result);
        } catch (error) {
            next(error);
        }
    };

    getOne = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const todo = await this.service.getTodoById(req.params.id);
            res.json(todo);
        } catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    };

    update = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const todo = await this.service.updateTodo(req.params.id, req.body);
            res.json(todo);
        } catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    };

    delete = async (req: Request, res: Response, next: NextFunction) => {
        try {
            await this.service.deleteTodo(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(404).json({ error: (error as Error).message });
        }
    };
}
