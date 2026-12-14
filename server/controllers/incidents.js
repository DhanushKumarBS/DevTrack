import mongoose from 'mongoose';
import Incident from '../models/Incident.js';
import {validateIncident, PRIORITIES, STATUSES, CATEGORIES} from '../utils/validation.js';
import {HttpError} from '../utils/http.js';
function owned(req) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) throw new HttpError(400,'Invalid incident ID');
  return {_id:req.params.id,owner:req.userId};
}
function found(doc) { if (!doc) throw new HttpError(404,'Incident not found'); return doc; }
export async function list(req,res) {
  const filter = {owner:req.userId};
  for (const [key,allowed] of [['priority',PRIORITIES],['status',STATUSES],['category',CATEGORIES]]) {
    if (req.query[key] !== undefined && req.query[key] !== '') {
      if (!allowed.includes(req.query[key])) throw new HttpError(400,`Invalid ${key} filter`);
      filter[key] = req.query[key];
    }
  }
  if (req.query.search !== undefined) {
    if (typeof req.query.search !== 'string' || req.query.search.length > 100) throw new HttpError(400,'Invalid search');
    const term = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    if (term) filter.$or = [{title:{$regex:term,$options:'i'}},{description:{$regex:term,$options:'i'}}];
  }
  res.json(await Incident.find(filter).sort({createdAt:-1}));
}
export async function create(req,res) {
  const values = validateIncident(req.body);
  res.status(201).json(await Incident.create({...values,owner:req.userId}));
}
export async function get(req,res) { res.json(found(await Incident.findOne(owned(req)))); }
export async function update(req,res) {
  const values = validateIncident(req.body,true);
  res.json(found(await Incident.findOneAndUpdate(owned(req),{$set:values},{new:true,runValidators:true})));
}
export async function remove(req,res) {
  found(await Incident.findOneAndDelete(owned(req)));
  res.status(204).end();
}
export async function stats(req,res) {
  const [data] = await Incident.aggregate([{$match:{owner:new mongoose.Types.ObjectId(req.userId)}},{$facet:{statuses:[{$group:{_id:'$status',count:{$sum:1}}}],priorities:[{$group:{_id:'$priority',count:{$sum:1}}}]}}]);
  const statuses = Object.fromEntries(STATUSES.map(s=>[s,0]));
  const priorities = Object.fromEntries(PRIORITIES.map(p=>[p,0]));
  for(const x of data?.statuses || []) statuses[x._id]=x.count;
  for(const x of data?.priorities || []) priorities[x._id]=x.count;
  res.json({total:Object.values(statuses).reduce((a,b)=>a+b,0),statuses,priorities});
}
