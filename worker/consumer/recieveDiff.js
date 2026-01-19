const amqp = require('amqplib');
require("dotenv").config();
const repoDb = require('../../common/model/githubRepoModel');
const {llmResponse} = require("./../service/gemini.service.js");
const { postGithubComment } = require('./../service/postCodeReview.service.js');

async function consumer() {
    try {
        const connection = await amqp.connect(process.env.AMQP_URL);
        const channel = await connection.createChannel();

        const queueName = process.env.QUEUENAME;
        const exchange = process.env.EXCHANGE
        const routing_key = process.env.ROUTING_KEY

        await channel.assertQueue(queueName, {durable:false});
        await channel.assertExchange(exchange, "direct", {durable:false});
        await channel.bindQueue(queueName, exchange, routing_key);

        await channel.consume(queueName, async (msg) => {
            if (msg !== null) {
                try {
                    const { eventId, event, access_token } = JSON.parse(msg.content.toString()); // binary -> string -> object
                    // console.log("Event received", event);

                    const codeReview = await llmResponse(event.payload);
                    // console.log(codeReview);

                    await repoDb.updateEventAnalysis(eventId, codeReview);
                    // console.log("Analysis updated for event:", eventId);

                    if(event.event_type === "pull_request"){
                        try {
                            await postGithubComment(
                                event.repo_owner,
                                event.repo_name,
                                event.pr_number,
                                access_token,
                                codeReview
                            );
                        } catch (err) {
                            console.error("POST FAILED:", err.message);
                        }
                    }

                    channel.ack(msg); // Acknowledge the message was processed
                } catch (e) {
                    console.log("Error processing message", e);
                    // nack tells rabbitmq the processing failed
                    // requeue: true -> puts it back in line to try again
                    channel.nack(msg, false, false);
                }
            }
        }, {noAck:false}); // noAck is false to use manual acknowledgments above in the try-catch block
    } catch (e) {
        console.log("consumer connection error", e);
        throw e;
    }
}

consumer().then(r => console.log("worker started")).catch((err)=>console.log("worker failed to start", err));