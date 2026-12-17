function randomFail() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) resolve("Данные получены");
      else reject(new Error("Сервер не ответил"));
    }, 300);
  });
}

function load() {
  console.log("Загрузка...");
  return randomFail()
    .then((result) => console.log("Успех:", result))
    .catch((error) => console.log("Ошибка:", error.message))
    .finally(() => console.log("Загрузка завершена"));
}

export { randomFail, load };
