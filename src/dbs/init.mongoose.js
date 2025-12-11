'use strict'

// const mongoose = require('mongoose')
// const connectString = 'mongodb://localhost:27017/shopDEV'

// class Database{
//     constructor() {
//         this.connect();
//     }
//     connect(type = 'mongodb') {
//         if (1 === 1) {
//             mongoose.set('debug', true)
//             mongoose.set('debug', {color: true})
//         }
//         mongoose.connect(connectString).then( _ => console.log('connect mongo success')).catch( err => console.log(`Error connected`))
//     }
//     static getInstance() {
//         if (!Database.instance) {
//             Database.instance = new Database();
//         }
//         return Database.instance;
//     }
// }

// const instanceMongodb = Database.getInstance();
// module.exports = instanceMongodb;


/* Improvement version */
const mongoose = require('mongoose')
// const connectString = 'mongodb://localhost:27017/shopDEV'
const { db: {host, name, port}} = require('../configs/config.mongodb')
const {
    MONGO_URI = `mongodb://${host}:${port}/${name}`,
    NODE_ENV = 'development'
} = process.env

console.log(MONGO_URI)

const MAX_POOL_SIZE = 100;
const SERVER_SELECTION_TIMEOUT_MS = 5000;
const SOCKET_TIMEOUT_MS = 45000;

class Database{
    constructor() {
        this.connect();
        this._setupEventListeners();
    }
    connect(type = 'mongodb') {
        if (NODE_ENV === 'development') {
            mongoose.set('debug', true)
            mongoose.set('debug', {color: true})
       }
        const options = {
            maxPoolSize: MAX_POOL_SIZE,
            // serverSeclectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
            // socketTimeoutMS: SOCKET_TIMEOUT_MS,
       }
        mongoose.connect(MONGO_URI, options)
            .then(() => console.log(`Mongodb connected success`))
            .catch(err => {
                console.error(`MongoDB connection error: `, err.message)
                process.exit(1)
            })
    }
    _setupEventListeners() {
        const connection = mongoose.connection;
        connection.on('connected', () => {
            console.log(`Mongoose connected to DB`)
        })
        connection.on('error', (err) => {
            console.error('Mongooose connection error: ', err)
        })
         connection.on('disconnected', () => {
            console.error('Mongooose disconnected')
        })
        process.on('SIGINT', async () => {
            await connection.close();
            console.log('Mongoose connection closed due to app termination');
            process.exit(0)
        })
        
    }
    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
}

const instanceMongodb = Database.getInstance();
module.exports = instanceMongodb;