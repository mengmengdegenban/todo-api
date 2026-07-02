import express from 'express';
import cors from 'cors';
import { todoRouter } from './routes/todo';

const app = express();
const PORT = 3001;

app.use(cors());                    // 允许跨域
app.use(express.json());            // 解析 JSON body

app.use('/api/todos', todoRouter);
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`🚀 API server running at http://localhost:${PORT}`);
});