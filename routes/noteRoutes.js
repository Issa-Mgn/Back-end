const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

router.get('/:article_id', noteController.getNotesByArticle);
router.post('/', noteController.addNote);

module.exports = router;
