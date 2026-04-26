import express from 'express'
import { registeruser,loginuser ,logout} from '../controllers/auth.controller.js';

const route = express.Router();

route.post('/register',registeruser);
route.post('/login',loginuser);
route.post('/logout',logout)


export default route;