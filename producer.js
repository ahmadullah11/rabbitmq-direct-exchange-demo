// Import RabbitMQ library
import amqp from "amqplib";

// Connect to RabbitMQ Server
const connection = await amqp.connect("amqp://localhost:5672");

// Create channel
const channel = await connection.createChannel();

// Create Exchange
await channel.assertExchange("OrderExchange", "direct", {
  durable: true,
});

// Sample Order Data
const order = {
  orderId: 100,
  customer: "Ahmad",
  amount: 6000,
};

// Publish message to Exchange
channel.publish(
  "OrderExchange", // Exchange Name
  "order.created", // Routing Key
  Buffer.from(JSON.stringify(order)) // Message
);

console.log("Order Sent");

setTimeout(() => {
  connection.close();
}, 500);