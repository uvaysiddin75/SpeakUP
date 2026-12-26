"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiCheck } from "@/lib/ai";
import { cn } from "@/lib/utils";

const STEPS = [
  ["Вместе с родителем откройте console.groq.com и войдите. По правилам Groq до 18 лет нужно согласие родителя.", "https://console.groq.com/keys"],
  ["Нажмите API Keys → Create API Key и скопируйте ключ. Никому его не присылайте.", null],
  ["В Vercel откройте проект speakup → Settings → Environment Variables. Имя: AI_API_KEY, значение: ваш ключ. Нажмите Save.", "https://vercel.com/dashboard"],
  ["В Vercel откройте Deployments → три точки у верхней строки → Redeploy. Через 2 минуты вернитесь сюда и нажмите «Проверить ИИ».", null],
] as const;

const reason = (status: number | null) =>
  status === 401 || status === 403
    ? "ключ не подошёл"
    : status === 404
      ? "такой модели больше нет"
      : status === 429
        ? "дневной лимит закончился"
        : status
          ? `ошибка ${status}`
          : "нет ответа";

/** For the owner only, so it is in Russian. */
export function AiCard({ configured }: { configured: boolean }) {
  const [busy, setBusy] = useState(false);
  const [models, setModels] = useState<AiCheck[] | null>(null);
  const [failed, setFailed] = useState(false);

  async function check() {
    setBusy(true);
    setFailed(false);
    const response = await fetch("/api/admin/ai", { method: "POST" }).catch(() => null);
    const data = response?.ok ? ((await response.json()) as { models: AiCheck[] | null }) : null;
    setModels(data?.models ?? null);
    setFailed(!data);
    setBusy(false);
  }

  const works = models?.some((model) => model.ok);
  return (
    <Card lang="ru">
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-3">
          Искусственный интеллект
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            <span className={cn("h-2.5 w-2.5 rounded-full", configured ? "bg-success" : "bg-warning")} aria-hidden />
            {configured ? "ключ добавлен" : "ключа нет"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {configured ? (
          <>
            <p className="text-sm text-muted-foreground">
              ИИ проверяет тексты, объясняет ответы и переводит новости. Если он не отвечает, сайт показывает объяснения из уроков.
            </p>
            <Button onClick={check} loading={busy}>
              Проверить ИИ
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">
              Сейчас ответы объясняют сами уроки, а тексты проверяет LanguageTool. Чтобы включился настоящий ИИ, нужен бесплатный ключ. Карта не нужна.
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm">
              {STEPS.map(([text, href]) => (
                <li key={text}>
                  {text}{" "}
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">
                      Открыть
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          </>
        )}
        <div role="status" className="space-y-2 text-sm">
          {failed ? <p className="text-danger">Проверка не прошла. Обновите страницу и попробуйте ещё раз.</p> : null}
          {models ? (
            <>
              <p className={cn("font-semibold", works ? "text-success" : "text-danger")}>
                {works ? "ИИ работает." : "ИИ не отвечает."}
              </p>
              <ul className="space-y-1">
                {models.map((model) => (
                  <li key={model.model}>
                    {model.model}: {model.ok ? `отвечает за ${(model.ms / 1000).toFixed(1)} с` : reason(model.status)}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
