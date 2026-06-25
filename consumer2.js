import amqp from "amqplib";

const connection = await amqp.connect("amqp://localhost:5672");
const channel = await connection.createChannel();

await channel.assertExchange("OrderExchange", "direct", {
  durable: true,
});

const q = await channel.assertQueue("emailQueue", {
  durable: true,
});

await channel.bindQueue(q.queue, "OrderExchange", "order.created");

await channel.consume(q.queue, (message) => {
  const data = JSON.parse(message.content.toString());

  console.log("Email Consumer: ", data);

  channel.ack(message);
});
