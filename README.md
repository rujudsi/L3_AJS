# ЛР4. Асинхронный JS

Запросы к https://jsonplaceholder.typicode.com тремя способами.

## Файлы

- `callbacks.js` — пункт a: XMLHttpRequest + колбэки (`/posts`, `/comments`)
- `promises.js` — пункт b: fetch + промисы (`/users`, `/todos`)
- `async.js` — пункт c: async/await, повтор пунктов a и b
- `index.js` — запуск и вывод в консоль
- `index.html` — подключает `index.js` как модуль

Принцип: одна логика — одна функция (загрузка / преобразование / вывод разделены).

## Запуск

Открывать через локальный сервер, не через `file://`:

```
python -m http.server 8000
```

Затем http://localhost:8000, открыть консоль: F12 → Console.

## Что сделано по заданию

| Пункт | Запрос | Обработка |
|---|---|---|
| a1 | `/posts` | сортировка по убыванию `title.length` |
| a2 | `/comments` | сортировка по `name` (имя автора) |
| b1 | `/users` | оставлены только `id`, `name`, `username`, `email`, `phone` |
| b2 | `/todos` | оставлены только `completed === false` |
| c | все четыре | те же операции через async/await |

## Event Loop кратко

1. Сначала выполняется весь синхронный код (стек).
2. Затем полностью опустошается очередь микро-задач: `Promise.then`, `await`.
3. Затем берётся одна макро-задача: `setTimeout`, события, ответы сети.
4. Пункты 2–3 повторяются.

```js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1, 4, 3, 2
```

`setTimeout(..., 0)` — не «сразу», а «после всего синхронного кода».
