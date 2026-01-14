const {findAllUserRepo, getAllRepoFromGithub} = require('../services/repo.service');

const getAllUserRepo = async (req, res) => {
    try {
        const {id} = req.user; // jwt payload
        const data = await getAllRepoFromGithub(id);

        return res.status(200).json({response: data});
    } catch (e) {
        return res.status(401).json({error:"repo not found"});
    }
}



module.exports = getAllUserRepo;