# Setup before you press Record (do this once, off camera)

1. **Unzip** the project and open Terminal in that folder. Run `npm start` once and open http://localhost:3000 in Safari to confirm it loads. Stop it with Control-C.
2. **Make it a repo and put it on GitHub:**
   - `git init -b main && git add . && git commit -m "Initial commit"`
   - Create a **private** repo on GitHub, enable Issues, then `git remote add origin <your-repo-url>` and `git push -u origin main`.
   - Delete `docs/SOLUTION.md` from the repo (or move it outside the folder) so it is not on screen during the recording.
3. **Create the GitHub Issue** from `docs/ISSUE.md`. Attach a screenshot of the wrong results.
4. **Send yourself the Slack message** from `docs/SLACK_MESSAGE.md`.
5. **Check the baseline:** `npm test` should show 5 passing tests. `npm run check:tz` should show MISMATCH in the non-UTC zones (that is the bug).
6. Close other Slack channels, email and personal tabs. Turn on Do Not Disturb.

# Narration outline (say why, not only what)

1. **Read the ticket and message.** "The support lead wants an ETA. The issue says results follow the wrong day for non-UTC users. Expected: orders on my local Oct 28. Actual: UTC day."
2. **Reproduce.** Start the app, filter to Oct 28 in Safari, compare the Placed column with the results. "ORD-1010 is Oct 29 for me but still shows, so the filter is not using my local day."
3. **Find the cause.** Search the project for `createdAt` or `slice`. "It cuts the first 10 characters of a UTC timestamp. That is the UTC date, but the picker gives local dates."
4. **Test first, then fix.** Write the time zone test, run `npm test` and show it fail, change the code, run again and show 6 passing.
5. **Verify in two zones.** Check Safari in your Mac's own time zone, then run `npm run check:tz` to show OK in all four zones.
6. **Branch, commit, PR.** `git switch -c fix/date-filter-timezone`, commit, push, open the PR in Safari, write the cause and fix, link the issue.
7. **Close the loop.** Comment the PR link on the issue, then reply to the support lead in Slack with the cause, the PR link and the release timing.
