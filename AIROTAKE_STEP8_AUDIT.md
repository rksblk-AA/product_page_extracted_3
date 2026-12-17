# Step 8 | Local verification and release checklist

Local implementation only. The site has not been pushed or deployed. The supplied doPost contract was checked with mocks. Verify the deployed version separately with approval. The isolated preview used a temporary hash and disabled destination. No customer records were submitted or changed.

## Authorised follow-up test

One live submission from localhost using dummy data was authorised after the mock checks. Test reference AIRO-TEST-20261218-022210 received the script acknowledgement, HTTP 200 from the local server and the Enquiry received message. Form reset and one local lead event verified. No direct Sheet read-back or live Analytics traffic. This supersedes the earlier pending receipt status.

## Owner access

- Open a private terminal at the project root. Run `npm.cmd run admin:setup` and enter a unique 16–256 character passphrase twice. Input stays hidden. No password should be sent in chat. The command stores a salted scrypt hash in ignored .env.local. Repeat to rotate. Restart Vite if the environment does not reload.
- Tap the footer copyright five times or use Ctrl+Shift+A where the browser permits. The server returns the studio template only after authentication. Close removes it. It also closes after 15 minutes. If AIRO_ADMIN_HASH is absent, access stays disabled. There is no default password.
- Article drafts and sheet preview changes remain local to the browser. Publishing still requires authorised edits to the existing Google Sheet. The published CSV is public and must contain only public article content. Never use the enquiry sheet as the article feed.
- The server exposes no admin write endpoint. If remote publishing is added in future, authenticate and authorise every write on the server. Password handling follows the [OWASP storage guide](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).

## Enquiry confirmation

1. The original frontend webhook was moved into AIRO_ENQUIRY_URL in ignored .env.local. Localhost is connected to that endpoint for manual submissions. Use mocks for testing. Do not share this file. Never use VITE_ for private settings.
2. Locate the original enquiry spreadsheet, then Extensions → Apps Script → Editor → Code.gs. If the project is standalone, check [My Projects](https://script.google.com/home). Compare the deployment privately with the existing destination. Do not overwrite the live script or create a blank replacement. See [Google’s bound script guide](https://developers.google.com/apps-script/guides/bound).
3. The supplied doPost(e) appends timestamp, name, company, email, phone, airflow, project type and message to the first sheet. It then returns plain text Success. The proxy accepts this exact trimmed text only with HTTP 200 and text/plain when no token is configured. This is a script acknowledgement without independent row read-back or request ID verification. The existing handler ignores extra fields. The server sends text/plain JSON containing name, company, email, phone, airflow, projectType, message, requestId and optionally token. Values beginning with spreadsheet formula characters are escaped. Verify phone and text formatting on an authorised test copy.
4. Before release, rotate the previously exposed endpoint and use a shared AIRO_SHEET_TOKEN in server settings and Apps Script Script Properties. Reject unauthorised requests before writes. Preserve existing rows and headers. Under a script lock, check the request ID against durable storage, save it alongside the enquiry only once and read the ID back after the write. Repeated confirmed IDs should return the same receipt without appending another row.
5. After upgrading the handler and setting AIRO_SHEET_TOKEN, the required JSON receipt is `{"ok":true,"saved":true,"requestId":"<matching request UUID>"}`. server/receipt.gs contains optional helpers, not a replacement handler. Coordinate the change with the owner before adding any request ID storage. The proxy follows the [Apps Script Content Service](https://developers.google.com/apps-script/guides/content) read redirect. HTTP 200 alone, generic success strings, HTML, silent or mismatched responses do not confirm delivery.
6. A failure leaves the form populated and offers WhatsApp. The same unchanged form reuses its ID. An unconfirmed submission may already exist in Sheets. Check before resending. Browser busy state and short in-memory server limits reduce duplicates. They expire and are not shared across serverless instances. Use durable downstream deduplication and a shared edge rate limit before relying on protection at scale.
7. After explicit approval, configure the private variables on the target server. The application requires the api/ handlers as well as dist/. Static-only hosting will not support sign-in or forwarding. Confirm routing, HTTPS and security headers on an approved preview before release.

## Analytics and performance

GA4 configuration is retained across 22 pages. Fixed event names are whatsapp_click, phone_click, email_click, catalogue_download, specifications_download, view_item, calculator_use, select_model, quote_click and generate_lead. Calculator usage counts once per page. Only an accepted script acknowledgement triggers generate_lead. Dynamic WhatsApp enquiry text is assembled in the click handler. Custom analytics payloads exclude form values except allowlisted project type, model selection, quantity and numeric design flow. No uploaded customer records or live GA reports were accessed.

Use [GA4 DebugView](https://support.google.com/analytics/answer/7201382) only after approval to verify live collection, Enhanced Measurement, consent settings, duplicate events and URL redaction. Do not count clicks as delivered enquiries.

The homepage uses local compiled Tailwind styles and loads Chart.js near the charts. Video pauses offscreen. Responsive WebP variants retain original image files. Remote dependencies remain for Google Fonts, GA4, the public CSV and external article covers. Local Chrome samples at 390 and 1440 pixels recorded LCP of 712 and 236 ms with initial layout shift sums of 0.0144 and 0.0020. These short, unthrottled samples with Google requests mocked do not establish production Web Vitals or INP.

## Checks performed

- Run `npm.cmd run build`, then `npm.cmd run lint` and `npm.cmd test`. Tests include selection boundaries, admin verification, form validation, duplicate handling, mocked receipts, rate limiting, metadata, links and build privacy checks.
- Local Chrome covered the homepage from 320 to 1440 px, 13 information pages and eight model pages. Tested menus, prices and technical links, CSV and PDF downloads, model prefill, gallery, FAQ, video, chart pixels, mock CSV escaping, owner access, WhatsApp fallback and event queues.
- Isolated built preview verified actual server password authentication using an ephemeral test credential. Expected 503 for a disabled webhook and 404 for a missing page. No live Apps Script, hosting or Google account changes.
- Remaining release decisions include live receipt compatibility, admin setup, deployment approval, confirmation of provisional equipment figures, delivery of tracking events and production performance. No certification or ranking claims are inferred from local tests.



