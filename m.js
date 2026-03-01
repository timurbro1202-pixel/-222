// --- Исходные функции (не меняем) ---
const getUser = () => {
  return new Promise((res) => {
    setTimeout(() => res({ id: 1, name: 'Ivan' }), 1000);
  });
};

const getOrders = (userId) => {
  return new Promise((res) => {
    setTimeout(() => res([
      { id: 101, item: 'Phone' },
      { id: 102, item: 'Laptop' }
    ]), 1000);
  });
};

const getOrderDetails = (orderId) => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (orderId === 101)
        res("Детали заказа: Цвет черный, 128GB");
      else
        rej("Заказ не найден!");
    }, 1000);
  });
};

// Решение через then
getUser()
  .then(user => getOrders(user.id))
  .then(orders => getOrderDetails(orders[0].id))
  .then(result => console.log(result))
  .catch(err => console.log("Ошибка:", err));




  async function run() {
  try {
    const user = await getUser();
    const orders = await getOrders(user.id);
    const result = await getOrderDetails(orders[0].id);

    console.log(result);
  } catch (err) {
    console.log("Ошибка:", err);
  }
}

run();