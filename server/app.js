import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import {existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import auth from './routes/auth.js';
import incidents from './routes/incidents.js';
import {errorHandler} from './middleware/errors.js';
const app=express();
app.disable('x-powered-by');
if(process.env.TRUST_PROXY === '1') app.set('trust proxy',1);
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_URL || 'http://localhost:5173'}));
app.use(express.json({limit:'32kb'}));
app.get('/api/health',(req,res)=>{const connected=mongoose.connection.readyState===1;res.status(connected?200:503).json({status:connected?'ok':'unavailable',database:connected?'connected':'disconnected'});});
app.use('/api/auth',auth);
app.use('/api/incidents',incidents);
app.use('/api',(req,res)=>res.status(404).json({message:'API route not found'}));
const dist=fileURLToPath(new URL('../client/dist/',import.meta.url));
if(existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*',(req,res)=>res.sendFile(fileURLToPath(new URL('../client/dist/index.html',import.meta.url))));
}
app.use(errorHandler);
export default app;
