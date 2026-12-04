const express = require('express');
const profileController = require('../controllers/profileController');
const multerMiddleware = require('../middleware/uploadMiddleware');

const router = new express.Router();

// add profile
router.post('/profile', multerMiddleware.single('profileImage'), profileController.addProfileController)
// get all profiles
router.get('/profiles', profileController.getProfileController)

// edit profile
router.put('/profile/:id', multerMiddleware.single('profileImage'), profileController.editProfileController)

// delete profile

router.delete('/profile/:id', profileController.deleteProfileController)

module.exports = router;