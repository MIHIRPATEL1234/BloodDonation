const express = require('express');
const router = express.Router();
const { addRecipient, loginUser ,getRecipients, deleteRecipient } = require('../Controller/recipientController');

router.post('/add', addRecipient);
router.post('/login', loginUser);
router.get('/', getRecipients);
router.delete('/delete/:id', deleteRecipient);
// router.get('/donors/:bloodGroup',getDonorsByBloodGroup);

module.exports = router;