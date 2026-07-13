export function verifyAdminToken(request: Request): boolean {
  const token = request.headers.get("x-admin-token");
  const secret = process.env.ADMIN_SECRET;
  if (!secret || !token) return false;
  return token === secret;
}
