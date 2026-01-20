const router = require('express').Router();
const {userProfile, userAccDel} = require('../controllers/user.controller');

router.get("/profile", userProfile);
router.delete("/delete", userAccDel);

module.exports = router;

