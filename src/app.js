require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const compression = require('compression');
const app = express();


// init middleware
app.use(morgan("dev"))
app.use(helmet())
app.use(compression())
app.use(express.json())
app.use(express.urlencoded({
    extended: true
}))

// log body for debugging
app.use((req, res, next) => {
    // console.log('Request Headers:', req.headers);
    // console.log('Request Body:', req.body);
    next();
});


//init db
require(`./dbs/init.mongoose`)
// const {countConnect, checkOverload} = require('./helpers/check.connect')
// countConnect();
// checkOverload();

app.use('/', require('./routes'))




module.exports = app;