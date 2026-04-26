import jwt from 'jsonwebtoken'

async function authArtist(req, res, next) {

     const token = req.cookies.token;

     if (!token) { return res.status(401).json({ message: "unauthorized" }) }

     try {
          const decode = jwt.verify(token, process.env.JET_SECRET);

          if (decode.role !== 'artist') {
               return res.status(403).json({ message: "you Don't have access to create music. " });
          }

          req.user = decode;

          next();

     } catch (error) {
          return res.status(401).json({ message: "unauthorized" })
     }

}

async function authUser(req, res, next) {
     const token = req.cookies.token;

     if (!token) { return res.status(401).json({ message: "unauthorized" }) }

     try {
          const decode = jwt.verify(token, process.env.JET_SECRET);

          if (decode.role !== 'artist' && decode.role !== 'user') {
               return res.status(403).json({ message: "you Don't have access to create music. " });
          }
          next();
     } catch (error) {
          return res.status(401).json({ message: "unauthorized" })
     }
}


export { authArtist, authUser }