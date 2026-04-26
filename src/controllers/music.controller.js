import musicmodel from '../model/music.model.js'
import uploadfile from '../service/storage.service.js';
import AlbumModel from '../model/album.model.js';
import jwt from 'jsonwebtoken'

async function createMusic(req, res) {


     const { title } = req.body;
     const file = req.file;


     const result = await uploadfile(file.buffer.toString('base64'))

     const music = await musicmodel.create({
          uri: result.url,
          title,
          artist: req.user.id
     })

  return  res.status(201).json({
          message: 'Music created successfully',
          music: {
               id: music._id,
               uri: music.uri,
               title: music.title,
               artist: music.artist,
          }
     })

}

async function createAlbum(req, res) {

     const { title, music } = req.body

     const Album = await AlbumModel.create({
          title,
          music,
          artist: req.user.id
     });

    return res.status(201).json({
          message: "Album created successfully ",
          Album: {
               id: Album._id,
               title: Album.title,
               artist: Album.artist,
               music: Album.music
          }
     })

}


async function getAllMusic(req, res) {
     const musics = await musicmodel.find()
     .skip(0).limit(10).populate("artist", "username");

    return res.status(200).json({
          message: 'music fetch successfully',
          musics
     });

}

async function getAllAlbum(req, res) {
     const Album = await AlbumModel.find().select("title artist").populate("artist", "username -_id");

     return res.status(200).json({
          message: 'Album fetch successfully',
          Album
     });
}

async function getAlbumById(req, res) {

     const AlbumId = req.params.albumId;

     const AlbumMusic = await AlbumModel.findById(AlbumId).populate("artist", "username").populate({
    path: "music",
    populate: {
      path: "artist",
      select: "username -_id"
    }
  });

    return res.status(200).json({
          message: "musics",
          AlbumMusic 
     })
}


export { createMusic, createAlbum, getAllMusic, getAllAlbum, getAlbumById }