import { after, NextResponse } from "next/server";
import { z } from "zod";
import { locales } from "@/i18n/routing";
import { isEmailConfigured, sendCodeEmail } from "@/lib/mailer";
import {
  accountExists,
  createSession,
  issueCode,
  loginWithPassword,
  setPasswordWithCode,
} from "@/services/account-service";

export const runtime = "nodejs";

const email = z.string().trim().toLowerCase().max(200).pipe(z.email());
const password = z.string().min(8).max(200);
const locale = z.enum(locales);
const code = z.string().trim().regex(/^\d{6}$/);

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("send_code"), purpose: z.enum(["register", "reset"]), email, locale }),
  z.object({
    action: z.literal("register"),
    email,
    password,
    code,
    locale,
    name: z.string().trim().min(2).max(40),
  }),
  z.object({ action: z.literal("reset"), email, password, code, locale }),
  z.object({ action: z.literal("login"), email, password: z.string().min(1).max(200) }),
]);

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return Boolean(origin) && new URL(origin!).host === host;
  } catch {
    return false;
  }
}

/** Auth.js uses the __Secure- cookie name on https. */
function isSecure(request: Request) {
  const configured = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
  if (configured) return configured.startsWith("https:");
  return (request.headers.get("x-forwarded-proto") ?? new URL(request.url).protocol).startsWith("https");
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("forbidden", 403);
  if (!isEmailConfigured()) return fail("not_configured", 503);

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail("invalid", 400);
  const body = parsed.data;

  try {
    if (body.action === "send_code") {
      // Same answer whether or not the account exists.
      // Reset mail goes out after the response, so timing does not reveal it either.
      if (body.purpose === "reset") {
        after(async () => {
          try {
            if (!(await accountExists(body.email))) return;
            const issued = await issueCode(body.email);
            if (issued.ok) await sendCodeEmail(body.email, issued.code, body.locale);
          } catch (error) {
            console.error("reset email failed", error instanceof Error ? error.message : error);
          }
        });
        return NextResponse.json({ ok: true });
      }
      const issued = await issueCode(body.email);
      if (!issued.ok) return fail(issued.error, 429);
      await sendCodeEmail(body.email, issued.code, body.locale);
      return NextResponse.json({ ok: true });
    }

    const result =
      body.action === "login"
        ? await loginWithPassword(body.email, body.password)
        : await setPasswordWithCode({
            email: body.email,
            code: body.code,
            password: body.password,
            name: body.action === "register" ? body.name : undefined,
            language: body.locale,
            create: body.action === "register",
          });
    if (!result.ok) return fail(result.error, result.error === "too_many" ? 429 : 401);

    const session = await createSession(result.userId);
    const secure = isSecure(request);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(
      `${secure ? "__Secure-" : ""}authjs.session-token`,
      session.sessionToken,
      { httpOnly: true, sameSite: "lax", path: "/", secure, expires: session.expires },
    );
    return response;
  } catch (error) {
    console.error("account route failed", error instanceof Error ? error.message : error);
    return fail("server", 500);
  }
}
