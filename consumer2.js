import amqp from "amqplib";

const connection = await amqp.connect("amqp://localhost:5672");

const channel = await connection.createChannel();

await channel.assertExchange("OrderExchange", "direct", {
  durable: true,
});

const q = await channel.assertQueue("analyticsQueue", {
  durable: true,
});

await channel.bindQueue(
  q.queue,
  "OrderExchange",
  "order.created"
);

console.log("Analytics Consumer Waiting...");

channel.consume(q.queue, (message) => {
  const data = JSON.parse(message.content.toString());

  console.log("Analytics Consumer:", data);

  // Analytics Logic Here

  channel.ack(message);
});