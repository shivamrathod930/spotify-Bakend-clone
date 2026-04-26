import mongoose from "mongoose";

const musicSchema = new mongoose.Schema({
     uri: {
          type: String,
          require: true
     },
     title: {
          type: String,
          require: true
     },
     artist: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'users'
     }
});

const musicmodel = mongoose.model("Music", musicSchema);

export default musicmodel