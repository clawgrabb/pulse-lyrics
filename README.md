# Pulse

A local tracker for people who time lyrics. Find a song that needs work, inspect a TTML file, and tick **Done** to collect it under **My timings**.

![Pulse demo library](preview.png)

## Try it

Open **index.html** in a browser for the offline demo. Its artwork, popularity scores, sync labels and providers are illustrative. Select a song to inspect a local TTML file or open the [Spicy Lyrics TTML Tool](https://tool.spicylyrics.org/). The download button exports the filtered list as CSV.

**Done** is your personal checklist. It never submits lyrics or changes the source's sync status. Checkmarks and local timing results live in the current browser profile, separately for demo and live tracks. Opening the file directly and using the server store separate progress. The browser discards the TTML contents after inspection.

## Connect Spotify

1. Install [Node.js 22.13+](https://nodejs.org/) and double-click **Start Pulse.cmd** on Windows. On other systems run `node server.mjs`. No npm install is needed. Keep the terminal open.
2. Register a Web API app in the [Spotify dashboard](https://developer.spotify.com/dashboard). Set its redirect URI to **http://127.0.0.1:8787/** including the final slash. Check [development mode eligibility](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security) and add any permitted testers in the dashboard.
3. Visit [Pulse](http://127.0.0.1:8787/), click **Connect Spotify**, enter the public client ID and authorize read access. Never enter a client secret. Pulse uses PKCE and reads [saved tracks](https://developer.spotify.com/documentation/web-api/reference/get-users-saved-tracks) with user-library-read. Reconnect after the session expires. Refresh to reimport. Disconnect clears the tab's access token.

Pulse ranks by Spotify's track popularity where supplied. Missing scores display as a dash. If all scores are missing it defaults to recently liked. Local-only tracks and entries without Spotify IDs are skipped.

## Spicy Lyrics integration pending

Live Apple Music and community coverage needs an authorized Spicy Lyrics API contract and key. The implementation in **server.mjs** is a proposed adapter. Confirm the endpoint, authentication header, rate limits, missing-result behavior and response fields with the owner before using it. Pulse does not access Apple Music directly.

- Copy `.env.example` to `.env` beside the server. Set SPICY_URL to the authorized HTTPS URL template containing `{id}` for a Spotify track ID and SPICY_KEY to the server credential. Keep this file private. Restart Pulse.
- The adapter expects GET with Bearer authorization. Map the response to JSON with source `apple` or `community` and status `word`, `line`, `text` or `none`. An optional `ttml` string overrides status. A failed request is never taken as evidence that lyrics are missing.
- After connecting Spotify, choose **Settings → Scan library** to send track IDs to the configured endpoint. Scans run sequentially with a 500 ms delay and stop on authentication or rate-limit errors. Refresh clears remote results. Local overrides take priority until removed.

## What timing detection means

Pulse checks the structure of TTML with explicit begin times. Multiple distinct timed leaf spans in a paragraph indicate word or syllable sync. A timed paragraph or single timed span indicates line sync. Untimed paragraphs indicate plain text. Empty bodies have no lyric lines. Mixed files show the finest detected timing. This heuristic cannot verify timing against audio, guarantee coverage of every word, or reliably distinguish phrases from individual words.

## Share privately

Invite a reviewer through GitHub repository **Settings → Collaborators**. A private link alone does not grant access. A reviewer can also try the demo by downloading the source ZIP and opening index.html after extraction. Keep .env files, tokens, library exports and private lyrics out of shared archives.

