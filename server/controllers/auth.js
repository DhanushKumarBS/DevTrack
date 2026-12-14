import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import {validateCredentials} from '../utils/validation.js';
import {HttpError} from '../utils/http.js';
function session(user) {
  const token = jwt.sign({sub:user.id},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'2h'});
  return {token,user:{id:user.id,name:user.name,email:user.email}};
}
export async function register(req,res) {
  const {name,email,password} = validateCredentials(req.body,true);
  if (await User.exists({email})) throw new HttpError(409,'An account with this email already exists');
  const user = await User.create({name,email,passwordHash:await bcrypt.hash(password,12)});
  res.status(201).json(session(user));
}
export async function login(req,res) {
  const {email,password} = validateCredentials(req.body);
  const user = await User.findOne({email}).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password,user.passwordHash))) throw new HttpError(401,'Incorrect email or password');
  res.json(session(user));
}
