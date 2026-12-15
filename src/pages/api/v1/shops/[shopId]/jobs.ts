import type { APIRoute } from "astro";
import { db } from "../../../../../lib/auth";
import { membership, permitted } from "../../../../../lib/permissions";
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const GET: APIRoute = async ({params,request}) => {
 const shop = params.shopId ?? "";
 if (!uuid.test(shop)) return new Response(null,{status:404});
 const member = await membership(request.headers,shop);
 if (!member) return new Response(null,{status:404});
 const result = await db.query(
  "SELECT j.id,j.title,j.vehicle_type,j.status,j.created_at FROM repair_jobs j WHERE j.shop_id=$1 AND ($3::boolean OR EXISTS (SELECT 1 FROM job_assignments a WHERE a.shop_id=j.shop_id AND a.job_id=j.id AND a.user_id=$2)) ORDER BY j.created_at DESC LIMIT 100",
  [shop,member.userId,permitted(member,"jobs:read_all")]);
 return Response.json({jobs:result.rows},{headers:{"Cache-Control":"no-store"}});
};
export const POST: APIRoute = async ({params,request,url}) => {
 if (request.headers.get("origin") !== url.origin) return new Response(null,{status:403});
 const shop = params.shopId ?? "";
 if (!uuid.test(shop)) return new Response(null,{status:404});
 const member = await membership(request.headers,shop);
 if (!member || !permitted(member,"jobs:create")) return new Response(null,{status:403});
 let body: unknown;
 try {body=await request.json();} catch {return new Response(null,{status:400});}
 if (!body || typeof body !== "object") return new Response(null,{status:400});
 const {title,vehicle_type}=body as Record<string,unknown>;
 if(typeof title!=="string" || !title.trim() || title.trim().length>200 || typeof vehicle_type!=="string" || !["rv","auto","diesel"].includes(vehicle_type)) return Response.json({error:"Invalid job details"},{status:400});
 const client=await db.connect();
 try {
 await client.query("BEGIN");
 const result=await client.query("INSERT INTO repair_jobs(shop_id,title,vehicle_type) VALUES($1,$2,$3) RETURNING id,title,vehicle_type,status",[shop,title.trim(),vehicle_type]);
 await client.query("INSERT INTO job_assignments(shop_id,job_id,user_id) VALUES($1,$2,$3)",[shop,result.rows[0].id,member.userId]);
 await client.query("COMMIT");
 return Response.json(result.rows[0],{status:201});
 } catch(e){await client.query("ROLLBACK");throw e;} finally{client.release();}
};
