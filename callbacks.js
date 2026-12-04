// Пункт a: получение данных через XMLHttpRequest (колбэки).
export const API_URL = 'https://jsonplaceholder.typicode.com';

// Загрузка JSON. Одна логика — одна функция.
export function loadJson(url, onSuccess, onError) {
  const xhr = new XMLHttpRequest();
  xhr.open('GET', url);
  xhr.responseType = 'json';

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      onSuccess(xhr.response);
    } else {
      onError(new Error('HTTP ' + xhr.status));
    }
  };

  xhr.onerror = function () {
    onError(new Error('Не удалось выполнить запрос'));
  };

  xhr.send();
}

// Сортировка по убыванию длины поля title (исходный массив не меняем).
export function sortByTitleLengthDesc(posts) {
  return [...posts].sort((a, b) => b.title.length - a.title.length);
}

// Сортировка комментариев по имени автора.
export function sortByName(comments) {
  return [...comments].sort((a, b) => a.name.localeCompare(b.name));
}

// a1: /posts, отсортированные по убыванию длины title.
export function getPostsSorted(callback) {
  loadJson(
    API_URL + '/posts',
    (posts) => callback(sortByTitleLengthDesc(posts)),
    (error) => console.error('Ошибка /posts:', error.message)
  );
}

// a2: /comments, отсортированные по имени автора.
export function getCommentsSorted(callback) {
  loadJson(
    API_URL + '/comments',
    (comments) => callback(sortByName(comments)),
    (error) => console.error('Ошибка /comments:', error.message)
  );
}
