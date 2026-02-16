const express = require('express');
const router = express.Router();
const Place = require('../models/Place');

/* =========================
   GET /api/places
========================= */
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.popular) {
      filter.popular = req.query.popular === 'true';
    }

    if (req.query.category) {
      filter.category = req.query.category;
    }

    const places = await Place.find(filter).sort({ id: 1 });
    res.json(places);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener lugares' });
  }
});

/* =========================
   GET /api/places/:id
========================= */
router.get('/:id', async (req, res) => {
  try {
    const place = await Place.findOne({ id: Number(req.params.id) });

    if (!place) {
      return res.status(404).json({ error: 'Lugar no encontrado' });
    }

    res.json(place);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener lugar' });
  }
});

/* =========================
   POST /api/places
========================= */
router.post('/', async (req, res) => {
  try {
    const place = new Place(req.body);
    await place.save();
    res.status(201).json(place);
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar lugar' });
  }
});

/* =========================
   DELETE /api/places/:id
   🔥 ELIMINA EN MONGODB
========================= */
router.delete('/:id', async (req, res) => {
  try {
    const deletedPlace = await Place.findOneAndDelete({
      id: Number(req.params.id)
    });

    if (!deletedPlace) {
      return res.status(404).json({ error: 'Lugar no encontrado' });
    }

    res.json({
      message: 'Lugar eliminado correctamente en MongoDB',
      place: deletedPlace
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar lugar' });
  }
});

module.exports = router;
