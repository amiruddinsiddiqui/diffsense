const amqp = require('amqplib');

async function enqueJob(repoEvent){
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();
        const queueName = "diff_queue";
        const exchange = "diff_x";
        const routing_key = "diff_binding";

        await channel.assertExchange(exchange, "direct", {durable:false});
        await channel.assertQueue(queueName, {durable:false});

        await channel.bindQueue(queueName, exchange, routing_key);

        const status = await channel.publish(exchange, routing_key, Buffer.from(JSON.stringify(repoEvent)));
        if (status) {
            console.log("Event has been published to queue");
        }
        setTimeout(()=>{
            connection.close();
        }, 500);
    } catch (e) {
        console.log(e);
        throw e;
    }
}

module.exports = enqueJob;