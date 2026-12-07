type DeliveryMethod = "pickup" | "courier"

interface Order {
  name: string
  price: number
  quantity: number
  delivery: DeliveryMethod
  urgent: boolean
}

function validateOrder(order: Order): string | null {
  if (order.name === "") {
    return "название товара не должно быть пустым"
  }
  if (order.price < 0) {
    return "цена должна быть неотрицательным конечным числом"
  }
  if (order.quantity <= 0) {
    return "количество должно быть целым числом больше 0"
  }
  return null
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity
  const deliveryCost = order.delivery === "courier" ? 300 : 0
  const urgentCost = order.urgent ? 500 : 0
  const total = subtotal + deliveryCost + urgentCost

  return {
    subtotal,
    deliveryCost,
    urgentCost,
    total,
  }
}

function printOrder(order: Order): void {
  const error = validateOrder(order)
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`) return }  const res = calculateOrder(order) console.log( `${order.name} | подытог: ${res.subtotal} \vert{} доставка: ${res.deliveryCost} | срочность: ${res.urgentCost} \vert{} итого: ${res.total}`
  )
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
]

for (const order of orders) {
  printOrder(order)
}