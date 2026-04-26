import express from 'express'
import cookieParser from 'cookie-parser';
import authroute from './routes/auth.routes.js'
import musicroute from './routes/music.route.js'
import dotenv from 'dotenv';
dotenv.config();


const app = express();
app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authroute);
app.use('/api/music',musicroute);




export default app