// Имитация: каждая функция падает с вероятностью 20%
const maybe = (value, name) => new Promise((resolve, reject) => {
  setTimeout(() => (Math.random() < 0.8 ? resolve(value) : reject(new Error(name))), 100);
});

const getAuth = () => maybe("token-123", "auth");               // → token
const getUser = (token) => maybe(42, "user");                   // → userId
const getOrder = (token, userId) => maybe({ id: 7, total: 1500 }, "order"); // → order
const getData = (token) => maybe({ theme: "dark" }, "data");    // → data
async function fetchData() {
  let token;
  try {
    token = await getAuth();
  } catch {
    return null;
  }

  const result = { token };
  const [userRes, dataRes] = await Promise.allSettled([getUser(token), getData(token)]);

  if (dataRes.status === "fulfilled") result.data = dataRes.value;
  if (userRes.status === "fulfilled") {
    result.userId = userRes.value;
    try {
      result.order = await getOrder(token, result.userId);
    } catch {
      // заказ не получили — просто не добавляем поле
    }
  }
  return result;
}

export { fetchData };
