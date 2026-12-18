import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    console.log("Joined channel:", event.channel, "Expected:", process.env.CHANNEL_ID);
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Welcome, <@${event.user}>!`);
    }
  });
app.message(/vasko/i, async ({ message, say})=> {
  if ("user" in message && message.user){
    await say(`You found the secret word, <@${message.user}>!`);
  }
  });

app.command("/ping", async ({ command, ack, respond }) => {
  await ack();
  await respond(`Pong, <@${command.user_id}>!`);
});

  await app.start(process.env.PORT || 3000);

  app.logger.info("Your Slack bot is running!");
})();
