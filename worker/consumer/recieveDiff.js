const amqp = require('amqplib');
const repoDb = require('../../common/model/githubRepoModel');

async function consumer() {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const queueName = "diff_queue";
        const exchange = "diff_x";
        const routing_key = "diff_binding";

        await channel.assertQueue(queueName, {durable:false});
        await channel.assertExchange(exchange, "direct", {durable:false});
        await channel.bindQueue(queueName, exchange, routing_key);

        await channel.consume(queueName, (msg) => {
            if (msg != null){
                try {
                    const data = JSON.parse(msg.content); // string -> object
                    console.log("Event received", data);
                    repoDb.saveRepoEvent(data);
                    channel.ack(msg); // Acknowledge the message was processed
                } catch (e) {
                    console.log("Error processing message", e);
                    // nack tells rabbitmq the processing failed
                    // requeue: true -> puts it back in line to try again
                    channel.nack(msg, false, true);
                }
            }
        }, {noAck:false}); // noAck is false to use manual acknowledgments above in the try-catch block
    } catch (e) {
        console.log("consumer connection error", e);
        throw e;
    }
}

consumer().then(r => console.log("worker started")).catch((err)=>console.log("worker failed to start", err));