import 'dotenv/config';
import {connectDB} from './config/db.js';
import User from './models/User.js';
import Incident from './models/Incident.js';
import app from './app.js';
try {
  if(!process.env.JWT_SECRET || process.env.JWT_SECRET.length<32 || process.env.JWT_SECRET.startsWith('replace_')) throw new Error('Set a secure JWT_SECRET (at least 32 characters)');
  await connectDB(process.env.MONGODB_URI);
  await Promise.all([User.init(),Incident.init()]);
  const port=process.env.PORT || 5000;
  app.listen(port,()=>console.log(`DevTrack running on port ${port}`));
} catch(err) {console.error('Startup failed:',err.message);process.exit(1);}
