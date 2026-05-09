import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from '../config/db.js';
// configure env package
import dotenv from "dotenv";
dotenv.config();
//console.log(process.env.db_connection)

const app = express();

// middleware
app.use(express.json())

app.use("/api/notes", notesRoutes)

const startServer = async () => {
    await connectDB()
    app.listen(5001, () => {
        console.log('Server is running on port 5001');
    });
}

startServer();

