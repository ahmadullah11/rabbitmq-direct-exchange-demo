import amqp from "amqplib";

const connection = await amqp.connect("amqp://localhost:5672");
const channel = await connection.createChannel();

await channel.assertQueue("OrderProcessingQueue", {
  durable: true,
});

channel.consume("OrderProcessingQueue", async (message) => {
  const data = JSON.parse(message.content.toString());

  console.log(data);

  channel.ack(message);
});
