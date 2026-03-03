import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'; // Add this line
import connectToDatabase from './db/db.js';

dotenv.config(); // Add this line to load the .env file

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});

//bn//