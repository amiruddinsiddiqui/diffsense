const cors = require("cors");

const corsConfig = cors({
    origin:"http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowHeaders: ["Content-Type", "Authorization"]
})

module.exports = corsConfig
