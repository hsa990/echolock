# Submission checklist

Deadline: Tuesday 22 December 2026, 23:00 Saudi time (12:00 PT). Checked on the [official rules page](https://codegeist2026.devpost.com/rules) on 22 December 2026.

Each step below needs Hisham. Steps 1 to 6 and 8 are done, except the Devpost form in step 1. The others are not.

1. **Rules. Read** on 22 December 2026. The video must be under five minutes and public on YouTube. An installation link,
   a text description, setup instructions and a category are required. The rules do not ask for a repository. Still to
   check: the required fields on the Devpost form, which needs your sign-in. Confirm your own eligibility in section 3 of the rules.
2. **Privacy notice. Done.** Support contact: https://github.com/hsa990/echolock/issues. Privacy page:
   https://github.com/hsa990/echolock/blob/main/echolock/PRIVACY.md. Both are in the sharing form.
3. **Production. Done** on 22 December 2026: version 2.0.0, from commit `86acfe2`. To deploy again, from `echolock/`: `npm ci`, `npm test`, `npm run build`, `npx forge lint`, then
   `npx forge deploy -e production`.
4. **Sharing link. Done.** Created on 22 December 2026 and public since the same day. To repeat it, follow "Installation link" in [../docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md).
5. **Test the link. Done** on 22 December 2026 on a second Jira site that we own. The install and the steps in the guide worked: see
   [LIVE_VALIDATION.md](../validation/LIVE_VALIDATION.md). Nobody outside our organization has tried it. The **Download**
   button in Setup was tested while recording the video: `run-all-2.echolock.json` downloaded, attached in Jira and was read by Reassess.
6. **Fill in the link. Done** in `docs/GETTING_STARTED.md` and `submission/DEVPOST.md`.
7. **Video.** Made: see [video/README.md](video/README.md). Still to do: upload it to YouTube as public with the text in
   [video/YOUTUBE.md](video/YOUTUBE.md), and add the link to `DEVPOST.md`.
8. **Repository.** Decided on 22 December 2026: public. Check that the links open in a private window.
9. **Submit** on Devpost with the text in [DEVPOST.md](DEVPOST.md) and the pictures listed in
   [screenshots/README.md](screenshots/README.md).
10. **Keep it running** through judging (5 January to 3 February 2027). Do not press "Generate new link", change scopes or
    add licensing.
