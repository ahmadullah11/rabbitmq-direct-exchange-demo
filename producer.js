import amqp from "amqplib";

const connection = await amqp.connect("amqp://localhost:5672");
const channel = await connection.createChannel();

await channel.assertQueue("OrderProcessingQueue", {
  durable: true,
});

await channel.assertExchange("OrderExchange", "direct", {
  durable: true,
});

const order = {
  orderId: 101,
  customer: "Muzammil",
  amount: 5000,
};

channel.sendToQueue(
  "OrderProcessingQueue",
  Buffer.from(JSON.stringify(order)),
  {
    persistent: true,
  },
);

channel.publish(
  "OrderExchange",
  "order.created",
  Buffer.from(JSON.stringify(order)),
);

console.log("Order Sent");
