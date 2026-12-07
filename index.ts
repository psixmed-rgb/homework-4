type DeliveryMethod = "pickup" | "courier"

interface Order {
  name: string
  price: number
  quantity: number
  delivery: DeliveryMethod
  urgent: boolean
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
  const res = calculateOrder(order)
  console.log(
    `${order.name} | подытог: ${res.subtotal} | доставка: ${res.deliveryCost} | срочность: ${res.urgentCost} | итого: ${res.total}`
  )
}

const order1: Order = {
  name: "Набор стикеров",
  price: 250,
  quantity: 4,
  delivery: "pickup",
  urgent: false,
}

const order2: Order = {
  name: "Футболка",
  price: 1200,
  quantity: 2,
  delivery: "courier",
  urgent: true,
}

printOrder(order1)
printOrder(order2)