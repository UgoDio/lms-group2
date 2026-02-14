const express = require('express');
const router = express.Router();

const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

// GET all courses
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase.from('courses').select('*');
    if (error) return res.status(400).json({ message: error.message });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET one course by ID
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('courses').select('*').eq('id', req.params.id).single();
    if (error) return res.status(400).json({ message: error.message });
    if (!data) return res.status(404).json({ message: 'Course not found' });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST - create new course
router.post('/', async (req, res) => {
  try {
    const { data, error } = await supabase.from('courses').insert(req.body).select();
    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT - update course by ID
router.put('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('courses').update(req.body).eq('id', req.params.id).select();
    if (error) return res.status(400).json({ message: error.message });
    if (data.length === 0) return res.status(404).json({ message: 'Course not found' });
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE - delete course by ID
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase.from('courses').delete().eq('id', req.params.id);
    if (error) return res.status(400).json({ message: error.message });
    res.json({ message: 'Course deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;