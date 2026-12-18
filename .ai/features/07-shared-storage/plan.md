# План

## Задачи

- [x] **1. Ответы и контракт.** `media.ts`, `kaname.ts`, SDK. Тест `kaname.test.ts`: загрузка 60 байт при лимите 100, затем отказ `storage_quota`, блок `storage` в `/api/kaname/account`.
- [x] **2. Сайт.** `Kaname.tsx`.
- [x] **3. Знания.** `chat.md`.

## Проверки

- `npm test`, `npm run build`, `npm run typecheck` на Node 24.
- Прод после выпуска: `/health`, страница входа, WebSocket `/ws`.
