import express from 'express';
import { query } from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', database: 'ok', uptime: process.uptime().toFixed(0) });
  } catch (error) {
    res.status(503).json({ status: 'fail', database: 'unavailable' });
  }
});

export default router;
