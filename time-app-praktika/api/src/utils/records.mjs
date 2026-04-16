import { dbAll, dbRun } from './database.mjs';

export async function getAllTimes() {
    try {
        const rows = await dbAll('SELECT * FROM times ORDER BY id DESC');
        return rows;
    } catch (err) {
        console.error('Ошибка получения записей:', err);
        throw err;
    }
}

export async function insertTime(time) {
    try {
        const result = await dbRun('INSERT INTO times (time) VALUES (?)', [time]);
        return result; // Содержит lastID и changes
    } catch (err) {
        console.error('Ошибка вставки записи:', err);
        throw err;
    }
}

export async function deleteTimeById(id) {
    try {
        const result = await dbRun('DELETE FROM times WHERE id = ?', [id]);
        return result; // Содержит changes
    } catch (err) {
        console.error('Ошибка удаления записи:', err);
        throw err;
    }
}