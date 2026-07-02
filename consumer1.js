// Import RabbitMQ library
import amqp from "amqplib";

// Connect to RabbitMQ
const connection = await amqp.connect("amqp://localhost:5672");

// Create channel
const channel = await connection.createChannel();

// Create Exchange
await channel.assertExchange("OrderExchange", "direct", {
  durable: true,
});

// Create Queue
const q = await channel.assertQueue("emailQueue", {
  durable: true,
});

// Bind Queue with Exchange
await channel.bindQueue(
  q.queue,
  "OrderExchange",
  "order.created"
);

console.log(" Email Consumer Waiting...");

// Consume Messages
channel.consume(q.queue, (message) => {
  const data = JSON.parse(message.content.toString());

  console.log("📧 Email Consumer:", data);

  // Send Email Logic Here

  channel.ack(message);
});