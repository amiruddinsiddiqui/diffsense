const router = require('express').Router();
const {getAllUserRepoGithub, getAllRepoAnalysis} = require("./../controllers/repo.controller");

router.get("/all", getAllUserRepoGithub);
router.get("/processed", getAllRepoAnalysis)

module.exports = router;