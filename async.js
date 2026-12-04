// Пункт c: те же операции через async/await.
import { API_URL, sortByTitleLengthDesc, sortByName } from './callbacks.js';
import { fetchJson, keepUserFields, onlyUncompleted } from './promises.js';

// c1: /posts по убыванию длины title.
export async function getPostsSortedAsync() {
  const posts = await fetchJson(API_URL + '/posts');
  return sortByTitleLengthDesc(posts);
}

// c2: /comments по имени автора.
export async function getCommentsSortedAsync() {
  const comments = await fetchJson(API_URL + '/comments');
  return sortByName(comments);
}

// c3: /users только нужные поля.
export async function getUsersShortAsync() {
  const users = await fetchJson(API_URL + '/users');
  return keepUserFields(users);
}

// c4: /todos только невыполненные.
export async function getUncompletedTodosAsync() {
  const todos = await fetchJson(API_URL + '/todos');
  return onlyUncompleted(todos);
}
