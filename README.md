# Team Grid Interactive

Интерактивная сетка команды: **фильтр**, **сортировка**, **expand/collapse** карточек.

**Источник:** cDfinity_v1 — [`team.js`](../_sources/cDfinity_v1/src/js/modules/team.js).

## Проблема

Страница collaborators: десятки карточек, фильтр по роли, сортировка по имени/публикациям, раскрытие одной или всех карточек без перезагрузки.

## Решение

Vanilla JS state через CSS-классы (`active-card`, `_hidden`, `hidden-slow` → `slow-show`), DOM reorder при сортировке, click-outside для dropdown.

## Запуск

```bash
npx serve .
```

## Senior-сигнал

Сложная UI-логика на чистом DOM без фреймворка — типичный enterprise marketing site pattern.
