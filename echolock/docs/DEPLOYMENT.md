# Deployment

Use Node 22 or 24. Run everything from `echolock/`. `forge login` needs your Atlassian email and an API token, typed at
its prompt. Never put the token in a file, a command or a chat.

```bash
npm ci
npm test
npm run build
npx forge login
```

First time only. This writes the app id into `manifest.yml`. Running it twice creates a second app. It also accepts the
Atlassian developer terms for your account:

```bash
npx forge register ECHOLOCK
```

Development, then production:

```bash
npx forge lint
npx forge deploy -e development
npx forge install -e development -p Jira -s YOUR-SITE.atlassian.net
npx forge deploy -e production
```

`forge deploy` uploads `static/app/build` as it is, so run `npm run build` first.

## Installation link

1. Open https://developer.atlassian.com/console/myapps/ and choose ECHOLOCK.
2. Choose **Distribution**, then **Edit** under "Distribution controls".
3. Choose **Sharing**. "Sharing within organization" does not work for judges.
4. Fill in the details (a public privacy policy URL and a support contact are needed) and save.
5. Choose **Jira** and copy the complete link, including everything after `?`.
6. Test it: open the link in a private window as an admin of a *different* site.

After sharing, do not press "Generate new link" (the old one stops working), do not change scopes, and do not add
licensing or submit to the Marketplace (links are then disabled).
