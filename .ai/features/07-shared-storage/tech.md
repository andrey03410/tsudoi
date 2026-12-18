# Технические решения

## Исходная система

- `media.ts` сравнивает сумму вложений участника с `grant.limits.storageBytes` в потоке и при фиксации.
- `kaname.ts` `/api/kaname/account`, `apps/web/src/Kaname.tsx`, копия SDK `packages/kaname-client`.

## Решения

### T01. Проверка
- **Решение:** проверка не меняется. Kaname 06 отдаёт `limits.storageBytes` = общий лимит − занятое на других площадках. Tsudoi работает и со старым Kaname.

### T02. Ответы
- В потоке: 413 `storage_quota`. При фиксации: 409 `storage_quota`. Оба ответа с текстом про общее хранилище. Лимит размера файла по-прежнему возвращает `file_too_large`.

### T03. Контракт
- `index.d.ts` SDK синхронизирован с Kaname. `/api/kaname/account` пробрасывает `storage`.

## Затронутые зоны

- [`.ai/map/chat.md`](../../map/chat.md) — вложения и квота
