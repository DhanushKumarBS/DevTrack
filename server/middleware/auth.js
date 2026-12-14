import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { HttpError } from '../utils/http.js';
export function requireAuth(req,res,next) {
  const header = req.get('Authorization') || '';
  if (!header.startsWith('Bearer ')) return next(new HttpError(401,'Authentication required'));
  try {
    const data = jwt.verify(header.slice(7), process.env.JWT_SECRET, {algorithms:['HS256']});
    if (!mongoose.isObjectIdOrHexString(data.sub)) throw new Error('Invalid subject');
    req.userId = data.sub;
    next();
  } catch { next(new HttpError(401,'Invalid or expired session')); }
}
