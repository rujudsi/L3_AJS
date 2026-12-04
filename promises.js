// Пункт b: получение данных через fetch и промисы.
import { API_URL } from './callbacks.js';

// fetch + проверка статуса + разбор JSON. Возвращает промис с данными.
export function fetchJson(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    return response.json();
  });
}

// Оставляем только нужные поля пользователя.
export function keepUserFields(users) {
  return users.map(({ id, name, username, email, phone }) => ({
    id,
    name,
    username,
    email,
    phone,
  }));
}

// Оставляем только записи, где completed falsy (то есть false).
export function onlyUncompleted(todos) {
  return todos.filter((todo) => !todo.completed);
}

// b1: /users, только id, name, username, email, phone.
export function getUsersShort() {
  return fetchJson(API_URL + '/users').then(keepUserFields);
}

// b2: /todos, только невыполненные.
export function getUncompletedTodos() {
  return fetchJson(API_URL + '/todos').then(onlyUncompleted);
}
