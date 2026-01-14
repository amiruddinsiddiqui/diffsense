const router = require('express').Router();
const getAllUserRepo = require("./../controllers/repo.controller");

router.get("/repo", getAllUserRepo);

module.exports = router;