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



//init db
require(`./dbs/init.mongoose`)
const {countConnect, checkOverload} = require('./helpers/check.connect')
countConnect();
checkOverload();

//init routes
app.use('/', (req, res, next) => {
    return res.status(200).json({
        message: 'Welcome Minmin'
    })
})
//handling error

module.exports = app;