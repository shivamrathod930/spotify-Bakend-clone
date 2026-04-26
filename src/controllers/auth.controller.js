import usermodel from '../model/user.model.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'


export async function registeruser(req, res) {


     const { username, email, password, role = 'user' } = req.body;

     const isexist = await usermodel.findOne(
          {
               $or: [
                    { username },
                    { email }
               ]
          }
     );

     if (isexist) { return res.status(409).json({ message: "user alredy exist" }) }

     const hashpassword = await bcrypt.hash(password, 10);

     const user = await usermodel.create({
          username,
          email,
          password: hashpassword,
          role
     });

     const token = jwt.sign({ id: user._id, role: user.role }, process.env.JET_SECRET);

     res.cookie('token', token, {
          httpOnly: true,
     });

     res.status(201).json({ message: 'register successfull', user });

}

export async function loginuser(req, res) {
     const { username, email, password } = req.body;

     const user = await usermodel.findOne({
          $or: [
               { username },
               { email }
          ]
     });

     if (!user) { return res.status(401).json({ message: 'Invelid credentiols' }) }

     const isvelidpassword = await bcrypt.compare(password, user.password);

     if (!isvelidpassword) {
          return res.status(401).json({ message: 'invelid credentiols' });
     }

     const token = jwt.sign({ id: user._id, role: user.role }, process.env.JET_SECRET);

     res.cookie('token', token, {
          httpOnly: true,
     })

     res.status(200).json({
          message: 'user logged in successfully',
           user: {
               id: user._id,
               username: user.username,
               email: user.email,
               role: user.role
          }
     })
}

export async function logout(req,res){
     res.clearCookie("Token");
     res.status(200).json({message:"user logged out successfull"
     });
}