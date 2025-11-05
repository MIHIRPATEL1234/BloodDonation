const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUser,
  getAllDonors,
  deleteUser,
  updateUser,
  getDonorsByBloodGroup
} = require('../Controller/userController');

const {
  getAllDonorsAdmin,
  getAllRecipientsAdmin,
  updateUserAdmin,
  deleteUserAdmin,
} = require("../Controller/adminController");


router.post('/register',registerUser);
router.post('/login', loginUser);
router.get('/donors', getAllDonors);
router.put('/update/:id', updateUser);
router.delete('/delete/:id', deleteUser);
router.get('/donors/:bloodGroup', getDonorsByBloodGroup);

router.get('/admin/donors', getAllDonorsAdmin);
router.get('/admin/recipients', getAllRecipientsAdmin);
router.put('/admin/update/:id', updateUserAdmin);
router.delete('/admin/delete/:id', deleteUserAdmin);
router.get('/:id',getUser);

module.exports = router;