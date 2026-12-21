# Submission checklist

Deadline: Tuesday 22 December 2026, 23:00 Saudi time (12:00 PT). [TO CONFIRM on the official Codegeist rules page.]

Each step below needs Hisham. Step 3 is done; the others are not.

1. **Rules.** Read the Codegeist rules and the Devpost form. We could not open them during development. Check the
   deadline, video length, repository access and required fields.
2. **Privacy notice.** Choose a support contact, put it in `PRIVACY.md`, and publish that page at a public address.
3. **Production. Done** on 22 December 2026: version 2.0.0, from commit `86acfe2`. To deploy again, from `echolock/`: `npm ci`, `npm test`, `npm run build`, `npx forge lint`, then
   `npx forge deploy -e production`.
4. **Sharing link.** Follow "Installation link" in [../docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md).
5. **Test the link** on a different Jira site. Until this works, do not call the link verified.
6. **Fill in the link** in `docs/GETTING_STARTED.md` and `submission/DEVPOST.md`.
7. **Video.** Record from [VIDEO_SCRIPT.md](VIDEO_SCRIPT.md), upload it to YouTube as public, and add the link to `DEVPOST.md`.
8. **Repository.** Decide whether it becomes public. The Devpost text must not link to a page judges cannot open.
9. **Submit** on Devpost with the text in [DEVPOST.md](DEVPOST.md) and the pictures listed in
   [screenshots/README.md](screenshots/README.md).
10. **Keep it running** through judging (5 January to 3 February 2027 [TO CONFIRM]). Do not press "Generate new link", change scopes or
    add licensing.
