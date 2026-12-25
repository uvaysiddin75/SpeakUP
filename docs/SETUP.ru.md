# speakUP: что настроить на Vercel

Vercel → проект → **Settings → Environment Variables**. После любого изменения нажмите **Redeploy**.

| Переменная | Зачем |
|---|---|
| `DATABASE_URL` | База PostgreSQL |
| `AUTH_SECRET` | Длинная случайная строка для входа |
| `AUTH_URL` | Адрес сайта с `https://` |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Вход через Google |
| `ADMIN_EMAILS` | Почта, которой открыта админка `/admin`. Несколько адресов через запятую |
| `SMTP_USER`, `SMTP_PASS` | Письма с кодами: регистрация по почте и «Забыли пароль?» |

Значения не присылайте в чаты и не добавляйте в GitHub.

## Google
Google Cloud Console → Credentials → OAuth client → **Authorized redirect URIs**:
`https://ВАШ-САЙТ/api/auth/callback/google`

## Письма через Gmail
1. Включите двухэтапную проверку в аккаунте Google.
2. Создайте **пароль приложения** и вставьте его в `SMTP_PASS`. Обычный пароль не подойдёт.
3. В `SMTP_USER` укажите этот адрес Gmail.

Пока этих двух переменных нет, форма почты скрыта и работает только Google.

## База
Структуру создаёт `npm run db:push`, содержание добавляет `npm run db:seed`.
Файл в `prisma/migrations` устарел: в нём нет части таблиц. Не запускайте `migrate deploy` на новой базе.

## Как открываются уровни
A1 открыт всем. Следующий уровень открывается при 60% на предыдущем или после его итогового теста.
Уже начатые уровни не закрываются. Порог: `LEVEL_UNLOCK_PERCENT` в `src/services/level-access.ts`.
