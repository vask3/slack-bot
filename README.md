# Vasko bot

Slack bot built with **Node.js**, **TypeScript**, and **Slack Bolt**

## Features

- **Channel Welcomer (`member_joined_channel`)**: Greets new members
- **Secret Word Listener (`app.message`)**: Replies with a mention when a message matches `/vasko/i`.
- **Slash Command (`/ping`)**: Acknowledges the command
- **Slack Channel**: [Open in Slack](https://app.slack.com/client/E09V59WQY1E/C0CU1GFM13N)

## Project Structure

```text
.
├── src/
│   └── index.ts
├── .env.example
├── package.json
└── tsconfig.json