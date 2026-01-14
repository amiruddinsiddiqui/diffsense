const findUser = require('../services/user.service');

const getUser = async (req, res) => {
    try {
        const { id } = req.user;
        const userData = await findUser(id);
        const user = {
            name: userData.name,
            email: userData.email
        }
        return res.status(200).json({response:user});
    } catch (e) {
        return res.status(401).json({error:"user not found"});
    }
}

module.exports = getUser;