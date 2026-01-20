const app = require('./app.js');
require('dotenv').config();
const db = require('../common/config/db.js');


const port = process.env.PORT || 3000
app.listen(port, ()=>{
    console.log("Server is listening on PORT:",port);
})
