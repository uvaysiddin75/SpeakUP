import { Scene } from "@/components/scene/scene";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default async function AuthLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="speakup-hero-panel relative -mt-20 flex flex-1 items-center justify-center overflow-hidden px-4 pb-24 pt-32">
        <Scene name="night" />
        <div className="relative w-full max-w-md">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
