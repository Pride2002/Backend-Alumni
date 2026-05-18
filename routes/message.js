const express = require('express');

const {  sendMessage, getMessage, patchMessage, deleteMessage
 } = require('../controllers/message');

const router = express.Router();

router.post('/', sendMessage);
router.get('/:id', getMessage);
router.patch('/:id', patchMessage);
router.delete('/:id', deleteMessage);

module.exports = router;