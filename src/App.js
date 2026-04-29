import express from 'express'
import cors from 'cors'
import rateLimit from "express-rate-limit"
import cookieParser from 'cookie-parser';
import authroute from './routes/auth.routes.js'
import musicroute from './routes/music.route.js'
import dotenv from 'dotenv';
dotenv.config();


const app = express();
app.use(express.json());
app.use(cookieParser());


const allowedOrigins = [
  "http://localhost:5173"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
}));

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  max: 10,
  message: "Too many requests, please try again later"
});


app.use(limiter);

app.use('/api/auth', authroute);
app.use('/api/music',musicroute);




export default app