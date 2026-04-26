import mongoose from "mongoose";

const albumSchema = new mongoose.Schema({
     title: {
          type: String,
          require: true
     },
     music: [{
          type: mongoose.Schema.Types.ObjectId,
          ref:'Music',
          require: true
     }],
     artist: {
          type: mongoose.Schema.Types.ObjectId,
          ref:'users',
          require: true
     }
});


const AlbumModel = mongoose.model('Album',albumSchema);

export default AlbumModel