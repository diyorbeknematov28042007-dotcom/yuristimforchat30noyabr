import { describe,it,expect } from 'vitest';
import app from './index';
describe('foundation',()=>{
 it('health',async()=>expect((await app.request('/health')).status).toBe(200));
 it('unknown route',async()=>expect((await app.request('/unknown')).status).toBe(404));
 it('readiness fails closed without DB',async()=>expect((await app.request('/ready')).status).toBe(503));
});
