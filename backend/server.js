import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import { connectDB } from "./config/db.js";
import homePageController from './controllers/homePage.controller.js';
import titleController from "./controllers/title.controller.js";
import celebController from "./controllers/celeb.controller.js";
import autoComplete from "./controllers/autoComplete.controller.js";



dotenv.config(); 

const app = express();

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use(cors({
  origin: [
    'https://imdb-redesign-mu.vercel.app',
    process.env.FRONTEND_URL,
    'http://localhost:5173',
    
  ], // allow your frontend origin
  credentials: true               // if you're using cookies or auth headers
}));

app.get('/api/v1/person/:id',celebController);

app.get('/api/v1/home_page/:key', homePageController);

app.get('/api/v1/title/:id', titleController);

app.get('/api/v1/auto_complete/:input', autoComplete);

app.listen(PORT, () => {
    connectDB();
    console.log("Server running on port 5000")
});