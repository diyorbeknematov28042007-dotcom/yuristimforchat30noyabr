import { Hono } from 'hono';
type Bindings = { DB: D1Database };
type Variables = { requestId: string };
const app = new Hono<{Bindings: Bindings; Variables: Variables}>();
app.use('*', async (c,next) => {
  c.set('requestId',crypto.randomUUID());
  c.header('X-Request-ID',c.get('requestId'));
  c.header('Cache-Control','no-store');
  await next();
});
app.get('/health',c=>c.json({status:'ok'}));
app.get('/ready',async c=>{
  try { await c.env.DB.prepare('SELECT 1').first(); return c.json({status:'ready'}); }
  catch { return c.json({status:'unavailable'},503); }
});
app.get('/api/v1/status',c=>c.json({status:'ok'}));
app.get('/api/v1/version',c=>c.json({version:'0.3.0'}));
app.get('/api/v1/config/public',c=>c.json({languages:['uz','ru','en'],currency:'UZS',timezone:'Asia/Tashkent',features:{ai:false,research:false,payments:false,creditPurchase:false,proPurchase:false,lawyerRegistration:false,uploads:false,productionWebhook:false}}));
app.get('/api/v1/services',c=>c.json({services:['Account','Auth','AI','Research','Lawyer','Interactive','Financial','Knowledge','Document','Storage','Notification','Support','Admin','Analytics','Security','Job'].map(name=>({name,enabled:false}))}));
app.notFound(c=>c.json({error:{code:'NOT_FOUND',requestId:c.get('requestId')}},404));
app.onError((_e,c)=>c.json({error:{code:'INTERNAL',requestId:c.get('requestId')}},500));
export default app;
