// Sets up Express
const express = require('express');
const cors = require('cors');
const petsRouter = require('./routes/pets');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || '*' })); // who may call the API
app.use(express.json()); // lets us read JSON sent to us
app.use('/api/pets', petsRouter); // all pet routes start with /api/pets

module.exports = app;
