import express from 'express'
import cors from 'cors'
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


app.use('/api/auth', authroute);
app.use('/api/music',musicroute);





export default app