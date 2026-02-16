const express = require("express");
const router = express.Router();

let favorites = [];
let idCounter = 1;


router.post("/", (req, res) => {
  const { userId, placeId, placeName, notes } = req.body;

  if (!userId || !placeId || !placeName) {
    return res.status(400).json({
      message: "userId, placeId y placeName son obligatorios"
    });
  }

  const newFavorite = {
    id: idCounter++,
    userId,
    placeId,
    placeName,
    notes: notes || ""
  };

  favorites.push(newFavorite);

  res.status(201).json({
    message: "Favorito agregado",
    favorite: newFavorite
  });
});


/// ✅ ACTUALIZAR FAVORITO
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { placeName, notes } = req.body;

  const favorite = favorites.find(f => f.id === id);

  if (!favorite) {
    return res.status(404).json({ message: "Favorito no encontrado" });
  }

  if (placeName) favorite.placeName = placeName;
  if (notes) favorite.notes = notes;

  res.json({
    message: "Favorito actualizado",
    favorite
  });
});


/// ✅ ELIMINAR FAVORITO
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = favorites.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Favorito no encontrado" });
  }

  favorites.splice(index, 1);

  res.json({
    message: "Favorito eliminado"
  });
});

module.exports = router;
