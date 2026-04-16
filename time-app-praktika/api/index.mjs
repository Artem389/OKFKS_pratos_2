import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { getAllTimes, insertTime, deleteTimeById } from './src/utils/records.mjs';

const app = express();
const port = 5555;

app.use(cors()); // Важно для запросов с фронтенда
app.use(bodyParser.json());

// Получить все записи
app.get('/times', async (req, res) => {
    try {
        const times = await getAllTimes();
        res.json(times);
    } catch (error) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Добавить новую запись
app.post('/times', async (req, res) => {
    const { time } = req.body;
    if (!time) {
        return res.status(400).json({ error: 'Поле "time" обязательно' });
    }
    try {
        const result = await insertTime(time);
        res.status(201).json({ insertId: result.lastID });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

// Удалить запись по ID
app.delete('/time/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await deleteTimeById(id);
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Запись не найдена' });
        }
        res.json({ affectedRows: result.changes });
    } catch (error) {
        res.status(500).json({ error: 'Ошибка сервера' });
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`API сервер запущен на http://0.0.0.0:${port}`);
});