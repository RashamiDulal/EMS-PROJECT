import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.js';
import connectToDatabase from './db/db.js';

// 1. Load environment variables
dotenv.config();
// 2. Connect to the Database
connectToDatabase(process.env.MONGODB_URI);

const app = express();

// 3. Middleware
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json()); // Allows the server to read JSON data from the frontend

// 4. Routes
// This line tells the server: "Any request starting with /api/auth should use authRouter"
app.use('/api/auth', authRouter); 

// Test Route to check if server is healthy
app.get('/test', (req, res) => {
    res.send("The server is alive and healthy!");
});

// 5. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});