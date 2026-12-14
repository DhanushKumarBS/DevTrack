import {test} from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../app.js';
import User from '../models/User.js';
import Incident from '../models/Incident.js';
process.env.JWT_SECRET='test-only-secret-12345678901234567890';
test('unauthenticated incident access returns 401',async()=>{await request(app).get('/api/incidents').expect(401);});
test('invalid registration returns 400',async()=>{await request(app).post('/api/auth/register').send({email:'bad'}).expect(400);});
test('unknown API route returns JSON 404',async()=>{await request(app).get('/api/missing').expect(404).expect('Content-Type',/json/);});
test('database integration: auth, CRUD, filters, stats and ownership', {skip:!process.env.TEST_MONGODB_URI},async()=>{
  // A unique disposable database prevents touching application data.
  const dbName=`devtrack_test_${Date.now()}_${process.pid}`;
  await mongoose.connect(process.env.TEST_MONGODB_URI,{dbName});
  try {
    await Promise.all([User.init(),Incident.init()]);
    const a={name:'Tester A',email:'a@example.com',password:'password123'};
    const b={name:'Tester B',email:'b@example.com',password:'password123'};
    const tokenA=(await request(app).post('/api/auth/register').send(a).expect(201)).body.token;
    const tokenB=(await request(app).post('/api/auth/register').send(b).expect(201)).body.token;
    await request(app).post('/api/auth/register').send(a).expect(409);
    await request(app).post('/api/auth/login').send({email:a.email,password:'wrongpass'}).expect(401);
    await request(app).post('/api/auth/login').send({email:a.email,password:a.password}).expect(200);
    const authA={Authorization:`Bearer ${tokenA}`},authB={Authorization:`Bearer ${tokenB}`};
    const sample={title:'Database outage',description:'Database connection timed out',priority:'Critical',status:'Open',category:'Database'};
    const created=(await request(app).post('/api/incidents').set(authA).send(sample).expect(201)).body;
    assert.equal(created.title,sample.title);
    await request(app).post('/api/incidents').set(authA).send({...sample,priority:'bad'}).expect(400);
    await request(app).get(`/api/incidents/${created._id}`).set(authA).expect(200);
    await request(app).get(`/api/incidents/${created._id}`).set(authB).expect(404);
    await request(app).patch(`/api/incidents/${created._id}`).set(authB).send({status:'Resolved'}).expect(404);
    await request(app).delete(`/api/incidents/${created._id}`).set(authB).expect(404);
    assert.equal((await request(app).get('/api/incidents?search=outage&priority=Critical').set(authA).expect(200)).body.length,1);
    assert.equal((await request(app).get('/api/incidents').set(authB).expect(200)).body.length,0);
    await request(app).patch(`/api/incidents/${created._id}`).set(authA).send({status:'Resolved'}).expect(200);
    const stats=(await request(app).get('/api/incidents/stats').set(authA).expect(200)).body;
    assert.equal(stats.statuses.Resolved,1);
    await request(app).delete(`/api/incidents/${created._id}`).set(authA).expect(204);
    await request(app).get(`/api/incidents/${created._id}`).set(authA).expect(404);
  } finally {try {await mongoose.connection.dropDatabase();} finally {await mongoose.disconnect();}}
});
