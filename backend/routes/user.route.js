const user = require('./../models/UserModel.js');
const router = require('express').Router();
const getUser = require('../controllers/user.controller');


router.get("/user", getUser);

router.get("/get", async (req, res)=>{
    try {
        // return res.status(200).json({response: await getUser()});
        const rows = await user.find();
        if (!rows) {
            return res.status(500).json({error: "DB fetch failed"});
        }
        return res.status(200).json({response: rows});

    } catch (e) {
        console.log(e);
        return res.status(404).json({response: "sth went wrong"})
    }
})

router.post("/post", async (req, res)=>{
    try {
        // return res.status(200).json({response: await getUser()});
        const data = req.body;
        const created = await user.save(data);
        if (!created) {
            return res.status(500).json({error: "creation failed"});
        }
        return res.status(201).json({response: created});

    } catch (e) {
        console.log(e);
        return res.status(404).json({response: "sth went wrong"})
    }
})


module.exports = router;

