import { HttpError } from './http.js';
export const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];
export const CATEGORIES = ['Server', 'Database', 'Network', 'API', 'Security', 'Deployment', 'Other'];
const fail = message => { throw new HttpError(400, message); };
export function validateCredentials(body, register = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) fail('Invalid request body');
  const {name, email, password} = body;
  if (register && (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 60)) fail('Name must be 2–60 characters');
  if (typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) fail('Enter a valid email');
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) fail('Password must be at least 8 characters and at most 72 bytes');
  return { ...(register ? {name:name.trim()} : {}), email:email.trim().toLowerCase(), password };
}
export function validateIncident(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) fail('Invalid incident body');
  const fields = ['title','description','priority','status','category'];
  if (Object.keys(body).some(k => !fields.includes(k))) fail('Unknown incident field');
  const out = {};
  for (const key of fields) {
    if (partial && !Object.hasOwn(body,key)) continue;
    const val = body[key];
    if (typeof val !== 'string') fail(`${key} is required`);
    const clean = val.trim();
    if (key === 'title' && (clean.length < 3 || clean.length > 100)) fail('Title must be 3–100 characters');
    if (key === 'description' && (clean.length < 10 || clean.length > 2000)) fail('Description must be 10–2000 characters');
    if (key === 'priority' && !PRIORITIES.includes(clean)) fail('Invalid priority');
    if (key === 'status' && !STATUSES.includes(clean)) fail('Invalid status');
    if (key === 'category' && !CATEGORIES.includes(clean)) fail('Invalid category');
    out[key] = clean;
  }
  if (!Object.keys(out).length) fail('No fields to update');
  return out;
}
