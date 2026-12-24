---
title: Analytics
description: Connect Umami to the documentation site.
---

This documentation site can count visits with [Umami](https://umami.is), either Umami Cloud or your own
server. It is off until you add a website ID.

**The app itself is never tracked.** Only the pages of this site load the script, and it respects the
browser's Do Not Track setting.

## Set it up

1. In Umami, add a website. As the domain, enter only the hostname, such as
   `your-name.github.io`.
2. Copy the website ID from its settings.
3. In your GitHub repository, open **Settings → Secrets and variables → Actions** and add:

| Name | Type | Value |
|---|---|---|
| `PUBLIC_UMAMI_WEBSITE_ID` | Secret | The website ID, not the whole script tag |
| `PUBLIC_UMAMI_SCRIPT_URL` | Variable, optional | Your server's script, such as `https://analytics.example.com/script.js`. Default: Umami Cloud |
| `PUBLIC_UMAMI_DOMAINS` | Variable, optional | Hostnames to count, separated by commas. Default: the hostname in `website/site.config.ts` |

4. Run the **Docs site** workflow, or merge a docs change.

:::note
A secret keeps the ID out of the repository and the build logs, but not out of the site: anyone can see
it in the page source. It only allows sending visits, not reading your statistics.
:::

## Try it locally

Copy `website/.env.example` to `website/.env` and fill in the values. Git ignores `.env`. Visits from
`localhost` are not counted unless you add it to `PUBLIC_UMAMI_DOMAINS`.

## If no visits appear

- **No script in the page source:** the workflow logs a notice when the website ID is missing. Add it
  and run the workflow again.
- **The build fails:** a value has the wrong format, and the message says which.
- **The script is there but nothing is counted:** check that `data-domains` matches the address in your
  browser, and turn off ad blockers and Do Not Track for the test.
