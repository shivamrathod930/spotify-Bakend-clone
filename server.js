import app from './src/App.js';
import connectDB from './src/db/db.js';


connectDB();



const PORT = process.env.PORT

app.listen(PORT,()=>{
     console.log('server is started',PORT);
})