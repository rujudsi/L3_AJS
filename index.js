import { getPostsSorted, getCommentsSorted } from './callbacks.js';
import { getUsersShort, getUncompletedTodos } from './promises.js';
import {
  getPostsSortedAsync,
  getCommentsSortedAsync,
  getUsersShortAsync,
  getUncompletedTodosAsync,
} from './async.js';

function printList(title, list) {
  const shown = list.slice(0, 10);
  console.log(`\n ${title} всего: ${list.length}`);
  console.table(shown);
}

function fromCallback(run) {
  return new Promise((resolve) => run(resolve));
}


async function partA() {
  printList('a1) /posts: сортировка по убыванию длины title', await fromCallback(getPostsSorted));
  printList('a2) /comments: сортировка по имени автора', await fromCallback(getCommentsSorted));
}

async function partB() {
  printList(
    'b1) /users: только id, name, username, email, phone',
    await getUsersShort()
  );
  printList('b2) /todos: только невыполненные', await getUncompletedTodos());
}

// c) async/await — повтор пунктов a и b
async function partC() {
  printList('c1) /posts через async/await', await getPostsSortedAsync());
  printList('c2) /comments через async/await', await getCommentsSortedAsync());
  printList('c3) /users через async/await', await getUsersShortAsync());
  printList('c4) /todos через async/await', await getUncompletedTodosAsync());
}

async function main() {
  console.log('ЛР4. Асинхронный JS. Результаты в консоли (F12).');
  try {
    await partA();
    await partB();
    await partC();
    console.log('\nГотово.');
  } catch (error) {
    console.error('Ошибка:', error.message);
  }
}

main();
