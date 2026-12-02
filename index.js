const { App } = require('@slack/bolt');
const { ironyResponse } = require('./data/responses');

// change this to configVars if running locally
const AlanisBot = new App({
	token: process.env.SLACK_TOKEN,
	signingSecret: process.env.SLACK_SIGNING_SECRET,
	appToken: process.env.SLACK_APP_TOKEN,
	socketMode: true,
});

const triggerPattern = /rollcall|roll call|irony|ironic|alanis/i;

AlanisBot.message(async ({ message, say }) => {
	const { text } = message;
	if (!text || !triggerPattern.test(text)) return;

	const quote = ironyResponse[Math.floor(Math.random() * ironyResponse.length)];
	await say(quote);
});

console.log('Starting AlanisBot...');
AlanisBot.start(3001);
