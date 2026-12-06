import { auth, db } from "./auth";
export async function membership(headers: Headers, shopId: string) {
 const session = await auth.api.getSession({headers});
 if (!session) return null;
 const result = await db.query<{role:string; permissions:string[]}>(
  "SELECT role, permissions FROM shop_memberships WHERE shop_id=$1 AND user_id=$2",
  [shopId,session.user.id]);
 const member = result.rows[0];
 return member ? {...member,userId:session.user.id} : null;
}
export function permitted(member: {role:string;permissions:string[]}, permission:string) {
 return member.role === "owner" || member.permissions.includes(permission);
}
