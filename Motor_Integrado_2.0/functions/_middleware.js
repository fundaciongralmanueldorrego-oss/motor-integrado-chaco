const enc=new TextEncoder();
async function same(a,b){const h=await Promise.all([a,b].map(x=>crypto.subtle.digest('SHA-256',enc.encode(x))));let v=0;const x=new Uint8Array(h[0]),y=new Uint8Array(h[1]);for(let i=0;i<x.length;i++)v|=x[i]^y[i];return v===0;}
export async function onRequest({request,env,next}){
 const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','X-Robots-Tag':'noindex, nofollow','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"};
 const password=env.MOTOR_PASSWORD;
 if(typeof password!=='string'||password.length<16)return new Response('Configuración pendiente: agregue el secreto MOTOR_PASSWORD (mínimo 16 caracteres) en Cloudflare y vuelva a desplegar.',{status:503,headers});
 let given='';try{const a=request.headers.get('Authorization')||'';if(a.startsWith('Basic '))given=atob(a.slice(6));}catch{}
 if(!(await same(given,'admin:'+password)))return new Response('Acceso reservado a Gran Chaco Consultora.',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="Gran Chaco Consultora", charset="UTF-8"'}});
 if(!['GET','HEAD'].includes(request.method)&&request.headers.get('Origin')!==new URL(request.url).origin)return new Response('Origen no autorizado',{status:403,headers});
 const r=await next();const out=new Response(r.body,r);for(const [k,v] of Object.entries(headers))out.headers.set(k,v);return out;
}
