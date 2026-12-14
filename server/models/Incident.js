import mongoose from 'mongoose';
import { PRIORITIES, STATUSES, CATEGORIES } from '../utils/validation.js';
const schema = new mongoose.Schema({
  owner: {type:mongoose.Schema.Types.ObjectId, ref:'User', required:true, immutable:true},
  title: {type:String, required:true, trim:true, minlength:3, maxlength:100},
  description: {type:String, required:true, trim:true, minlength:10, maxlength:2000},
  priority: {type:String, enum:PRIORITIES, required:true},
  status: {type:String, enum:STATUSES, default:'Open', required:true},
  category: {type:String, enum:CATEGORIES, required:true}
}, {timestamps:true});
schema.index({owner:1, createdAt:-1});
export default mongoose.model('Incident', schema);
