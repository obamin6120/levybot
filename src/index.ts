
import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, client }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await client.chat.postMessage({
        channel: event.channel,
        text: `Get me out, get a car and get me ROOKROOKROOKROOKROOKROOKROOK' <@${event.user}>!`,

      });
    }
  });
app.command("/iloveyou", async ({ command, ack, say }) => {
  await ack();
  await say("free me");
});
app.command("/rook", async ({ command, ack, say }) => {
  await ack();
  await say("ROOKROOKROOKROOKROOKROOKROOKROOKROhhelpOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOKROOK");
});

  await app.start(process.env.PORT || 3000);

  app.logger.info("im alive");
})();
