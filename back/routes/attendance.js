const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET attendance for a specific date
router.get('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const result = await pool.query(`
      SELECT a.id, a.student_id, a.date, a.status, s.name, s.roll_number
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      WHERE a.date = $1
      ORDER BY s.roll_number
    `, [date]);
    
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

// GET all attendance dates
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT DISTINCT date FROM attendance ORDER BY date DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance dates' });
  }
});

// GET attendance report for a single date
router.get('/report/:date', async (req, res) => {
  try {
    const { date } = req.params;
    
    const result = await pool.query(`
      SELECT a.id, a.student_id, a.date, a.status, s.name, s.roll_number
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      WHERE a.date = $1
      ORDER BY s.roll_number
    `, [date]);
    
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance report' });
  }
});

// POST - Mark attendance for a date
router.post('/', async (req, res) => {
  try {
    const { date, attendance } = req.body;
    
    if (!date || !Array.isArray(attendance)) {
      return res.status(400).json({ error: 'Invalid request body' });
    }
    
    // Use transaction to ensure all attendance records are saved
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      for (const record of attendance) {
        await client.query(`
          INSERT INTO attendance (student_id, date, status)
          VALUES ($1, $2, $3)
          ON CONFLICT (student_id, date)
          DO UPDATE SET status = $3
        `, [record.student_id, date, record.status]);
      }
      
      await client.query('COMMIT');
      
      res.json({ message: 'Attendance marked successfully' });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
});

// PUT - Update attendance record
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!status || !['present', 'absent'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    const result = await pool.query(
      'UPDATE attendance SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Attendance record not found' });
    }
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update attendance' });
  }
});

// DELETE attendance for a date
router.delete('/:date', async (req, res) => {
  try {
    const { date } = req.params;
    await pool.query('DELETE FROM attendance WHERE date = $1', [date]);
    res.json({ message: 'Attendance deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete attendance' });
  }
});

module.exports = router;
