import { Scene } from "@/components/scene/scene";
import type { SceneName } from "@/components/scene/scenes";

/** The dark band that opens every information page. */
export function PageHead({
  title,
  lead,
  scene = "suzani",
  children,
}: {
  title: string;
  lead?: string;
  scene?: SceneName;
  children?: React.ReactNode;
}) {
  return (
    <header className="speakup-hero-panel relative -mt-20 overflow-hidden pt-20 text-white print:hidden">
      <Scene name={scene} />
      <div className="relative mx-auto max-w-5xl px-4 pb-12 pt-12 sm:px-6 lg:pb-16 lg:pt-16">
        <h1 className="max-w-3xl font-loud text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-tight tracking-tight text-balance">
          {title}
        </h1>
        {lead ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}

export function PageBody({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-5xl space-y-14 px-4 py-12 sm:px-6 lg:py-16">{children}</div>;
}
