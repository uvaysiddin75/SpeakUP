/** Admins: users with role ADMIN, plus the addresses listed in ADMIN_EMAILS. */
export function isAdminUser(user: { email?: string | null; role?: string | null }) {
  if (user.role === "ADMIN") return true;
  const email = user.email?.trim().toLowerCase();
  if (!email) return false;
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .includes(email);
}
