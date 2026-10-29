# Send this to yourself in Slack before recording

Use a private channel or a DM to yourself, and rename the sender if you like (for example "Priya, Support Lead").

**Message 1 (this is what you read on camera):**

> Hi! Three customers wrote in this week saying the date filter on the Orders dashboard shows the wrong orders. I filed it as an issue on GitHub. Do you have an ETA on a fix? I'd like to tell them something by end of day.

**Reply to send at the end (step 7), written in your own words, roughly:**

> Thanks for flagging this. Cause: the filter compared the UTC date of each order, not the viewer's local date. I've fixed it, added a regression test, and opened a PR (link). Once it's reviewed and merged, it ships in tomorrow's release. I'll update the ticket when it's live.
