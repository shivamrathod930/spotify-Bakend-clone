import express from 'express';
import { createMusic, createAlbum, getAllMusic, getAllAlbum, getAlbumById } from '../controllers/music.controller.js';
import { authArtist, authUser } from '../Middleware/Auth.middleware.js';
import multer from 'multer'

const upload = multer({
     storage: multer.memoryStorage()
})

const route = express.Router();

route.post('/upload', authArtist, upload.single("music"), createMusic);

route.post('/Album', authArtist, createAlbum);

route.get("/", authUser, getAllMusic);

route.get("/Album", authUser, getAllAlbum);

route.get("/AlbumMusic/:albumId", authUser, getAlbumById);

export default route