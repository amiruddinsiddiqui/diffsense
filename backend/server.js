const express = require('express');
require('dotenv').config();
const db = require('./config/db.js');
const userRoute = require('./routes/userRoute');

const webhookRoute = require('./routes/webhookRoute');

const app = express();

// app.use(express.json());
app.use(
    express.json({
        verify: (req, res, buf) => {
            req.rawBody = buf;
        },
    })
);


app.use('/webhook', webhookRoute);
app.use('/users', userRoute);

const port = process.env.PORT || 3000
app.listen(port, ()=>{
    console.log("Server is listening on PORT:",port);
})
