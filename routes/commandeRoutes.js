const express = require('express');
const router = express.Router();
const commandeController = require('../controllers/commandeController');

router.get('/', commandeController.getAllCommandes);
router.post('/', commandeController.createCommande);
router.get('/:id', commandeController.getCommandeById);
router.delete('/:id', commandeController.deleteCommande);
router.delete('/device/:device_id', commandeController.deleteAllCommandesByDevice);

module.exports = router;
