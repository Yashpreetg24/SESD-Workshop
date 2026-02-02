import express from 'express';
import cors from 'cors';
import { TodoController } from './controllers/TodoController'; // Changed
import { authMiddleware } from './middlewares/authMiddleware';

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const todoController = new TodoController(); // Changed

// Public route listing endpoints
app.get('/', (req, res) => {
    res.send(`
    <h1>Todo Management API</h1>
    <p>Server is running!</p>
    <ul>
      <li><a href="/api/todos?apiKey=secret-key">View All Todos</a></li>
      <li><a href="/index.html">View Dashboard (UI)</a></li>
    </ul>
    <p><em>Note: functionality requires generic API key 'secret-key'</em></p>
  `);
});

// Protected Routes
const router = express.Router();
router.use(authMiddleware);

router.post('/todos', todoController.create);
router.get('/todos', todoController.getAll);
router.get('/todos/:id', todoController.getOne);
router.put('/todos/:id', todoController.update);
router.delete('/todos/:id', todoController.delete);

app.use('/api', router);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
