import { Router, Request, Response } from 'express';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// 内存"数据库"（重启就没了）
let todos: Todo[] = [
  { id: 1, text: '学习 React', completed: true },
  { id: 2, text: '写 Todo App', completed: false },
];
let nextId = 3;

export const todoRouter = Router();

// 1. 获取所有
todoRouter.get('/', (req: Request, res: Response) => {
  res.json({ data: todos });
});

// 2. 创建
todoRouter.post('/', (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'text is required' });
  }
  const todo: Todo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
  };
  todos.push(todo);
  res.status(201).json({ data: todo });
});

// 3. 更新（勾选完成 / 改文字）
todoRouter.patch('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'not found' });

  if (typeof req.body.completed === 'boolean') {
    todo.completed = req.body.completed;
  }
  if (typeof req.body.text === 'string') {
    todo.text = req.body.text.trim();
  }
  res.json({ data: todo });
});

// 4. 删除
todoRouter.delete('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'not found' });
  todos.splice(index, 1);
  res.status(204).send();
});