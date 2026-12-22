const express = require('express');
const supabase = require('../db');
const validatePet = require('../validate');

const router = express.Router();

// Convert database column names into API names
function toApi(row) {
  const { arrival_date, created_at, ...rest } = row;
  return { ...rest, arrivalDate: arrival_date, createdAt: created_at };
}

// GET all pets
router.get('/', async (req, res) => {
  let query = supabase.from('pets').select('*').order('id');

  if (req.query.species) query = query.eq('species', req.query.species);
  if (req.query.status) query = query.eq('status', req.query.status);

  const { data, error } = await query;

  if (error) return res.status(500).json({ message: error.message });

  res.json(data.map(toApi));
});

// GET pet statistics
router.get('/stats', async (req, res) => {
  const { data, error } = await supabase.from('pets').select('status');

  if (error) return res.status(500).json({ message: error.message });

  res.json({
    total: data.length,
    available: data.filter(p => p.status === 'Available').length,
    adopted: data.filter(p => p.status === 'Adopted').length
  });
});

// GET one pet
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const { data, error } = await supabase
    .from('pets')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: 'Pet not found' });

  res.json(toApi(data));
});

// POST a new pet
router.post('/', async (req, res) => {
  const errorMessage = validatePet(req.body);

  if (errorMessage) {
    return res.status(400).json({ message: errorMessage });
  }

  const { name, species, age, arrivalDate, status, notes } = req.body;

  const newPet = {
    name,
    species,
    age,
    arrival_date: arrivalDate,
    status: status || 'Available',
    notes: notes || ''
  };

  const { data, error } = await supabase
    .from('pets')
    .insert(newPet)
    .select()
    .single();

  if (error) return res.status(500).json({ message: error.message });

  res.status(201).json(toApi(data));
});

// PATCH an existing pet
router.patch('/:id', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const allowedFields = ['name', 'species', 'age', 'arrivalDate', 'status', 'notes'];
  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field === 'arrivalDate' ? 'arrival_date' : field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'Nothing to update' });
  }

  const errorMessage = validatePet(req.body, true);

  if (errorMessage) {
    return res.status(400).json({ message: errorMessage });
  }

  const { data, error } = await supabase
    .from('pets')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: 'Pet not found' });

  res.json(toApi(data));
});

// DELETE a pet
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ message: 'Pet not found' });
  }

  const { data, error } = await supabase
    .from('pets')
    .delete()
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: 'Pet not found' });

  res.json({ message: 'Pet deleted successfully', pet: toApi(data) });
});

module.exports = router;