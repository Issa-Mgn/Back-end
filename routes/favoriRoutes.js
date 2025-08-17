const express = require('express');
const router = express.Router();
const favoriController = require('../controllers/favoriController');

router.get('/:device_id', favoriController.getFavorisByDevice);
router.post('/', favoriController.addFavori);
router.delete('/:id', favoriController.deleteFavori);
router.delete('/device/:device_id', favoriController.deleteAllFavorisByDevice);

module.exports = router;
