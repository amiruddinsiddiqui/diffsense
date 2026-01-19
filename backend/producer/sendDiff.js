const amqp = require('amqplib');
require('dotenv').config();

async function enqueJob(message){
    try {
        const connection = await amqp.connect(process.env.AMQP_URL);
        const channel = await connection.createChannel();
        const queueName = process.env.QUEUENAME;
        const exchange = process.env.EXCHANGE;
        const routing_key = process.env.ROUTING_KEY;

        await channel.assertExchange(exchange, "direct", {durable:false});
        await channel.assertQueue(queueName, {durable:false});

        await channel.bindQueue(queueName, exchange, routing_key);

        // JSON.stringify turns that object into a string. Buffer.from turns
        // that string into binary so rabbitMQ can carry it efficiently
        const status = await channel.publish(exchange, routing_key, Buffer.from(JSON.stringify(message)));
        if (status) {
            console.log("Event has been published to queue");
        }
        setTimeout(()=>{
            connection.close();
        }, 3500);
    } catch (e) {
        console.log(e);
        throw e;
    }
}

module.exports = enqueJob;