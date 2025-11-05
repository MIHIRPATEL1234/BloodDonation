const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const recipientRoutes = require('./Routes/recipientRoutes');
const userRoutes = require('./Routes/userRoutes');

require('dotenv').config();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/recipients', recipientRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected'));

app.listen(process.env.PORT);