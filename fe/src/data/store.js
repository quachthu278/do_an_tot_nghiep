// In-memory request state for the mock demo. Restarting the server resets it.
const mock = require("./mock.json");

const comments = {};

for (const [postId, detail] of Object.entries(mock.FEED_POST_DETAILS)) {
  comments[postId] = detail.comments.map((comment) => ({ ...comment }));
}

const threadMessages = mock.INBOX_THREAD.messages.map((message) => ({
  ...message,
}));

module.exports = { comments, threadMessages };
