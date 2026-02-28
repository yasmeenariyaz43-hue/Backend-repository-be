const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Supabase Configuration
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// --- API ROUTES ---

// 1. Get all habits with their completions
app.get('/api/habits', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('habits')
      .select('*, completions(*)');
    
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Add a new habit
app.post('/api/habits', async (req, res) => {
  try {
    const { name, category } = req.body;
    const { data, error } = await supabase
      .from('habits')
      .insert([{ name, category }])
      .select();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Toggle/Mark habit as done for today
app.post('/api/complete', async (req, res) => {
  try {
    const { habitId, date } = req.body;
    const { data, error } = await supabase
      .from('completions')
      .insert([{ habit_id: habitId, date: date }]);

    if (error) throw error;
    res.json({ message: 'Success', data });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
});
