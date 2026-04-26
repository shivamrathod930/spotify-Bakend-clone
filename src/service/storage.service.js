import ImageKit from "@imagekit/nodejs"
import dotenv from 'dotenv';
dotenv.config();

const imagekitclint = new ImageKit({
     publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
     privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
     urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

const uploadfile = async (file) => {
     try{
          const result = await imagekitclint.files.upload({
               file,
               fileName: 'music' + Date.now(),
               folder: 'Backend-project',
          });    
          return result
     }catch(error){
          console.log('music can not uploaded');
     }
}

export default uploadfile