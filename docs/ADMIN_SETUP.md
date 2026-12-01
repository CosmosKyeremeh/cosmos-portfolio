# Optional content administration

The public site works with `CONTENT_SOURCE=local` and administration disabled. No MongoDB database, OAuth application, owner account, or storage provider has been provisioned by this implementation. The legacy `backend/` is unused; do not run its seed script to configure this admin.

The implemented owner workspace at `/admin` supports projects, writing, journey entries, the profile and CV URL, and media references. It includes draft/published states, explicit local-content import, validation and revision checks. The inbox lists stored messages and supports status changes and deletion. **Binary uploads and contact-to-inbox delivery are not connected.** EmailJS delivery remains a separate integration.

## Configure owner access

1. Provision a MongoDB database and a database user scoped to that database. Configure its network access for your deployment. Set `MONGODB_URI` privately and set `MONGODB_DB` (default `cosmos_portfolio`). Never put these values in a `NEXT_PUBLIC_` variable.
2. Register a GitHub OAuth application for the exact origin where administration will run. Its callback URL is `https://YOUR-ORIGIN/api/auth/callback/github`. For local development, use a separate OAuth application with `http://localhost:3000/api/auth/callback/github` and consistently use that origin in the browser.
3. Set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` from that application. Set `ADMIN_GITHUB_ID` to the owner's numeric GitHub user ID, not their username. Only that ID can create an authorized account or use protected operations.
4. Set `BETTER_AUTH_URL` to the exact origin without a path, query or credentials. Production requires HTTPS. Plain HTTP is accepted only for localhost or 127.0.0.1 during development. Origin checks intentionally reject writes from another hostname or port.
5. Generate a unique cryptographically random `BETTER_AUTH_SECRET` of at least 32 characters. For example, Node's `crypto.randomBytes(32).toString('base64url')` produces a suitable value; store it privately in your environment manager.
6. Set `ADMIN_ENABLED=true`, leaving `CONTENT_SOURCE=local` initially. Restart the server, visit `/admin/login` and sign in with the owner GitHub account.

An incomplete configuration shows an unavailable state and rejects private API operations. There is no password sign-in, public registration, linking API, or client-editable owner ID. GitHub OAuth and session handling use Better Auth. Sessions expire after eight hours; cookies use HttpOnly and SameSite=Lax, with Secure required for HTTPS. Auth requests have a database-backed rate limit. Keep the database and OAuth application under your control.

## Initialize and switch public content

Use **Import local content** on the admin Overview page. This is an explicit write, and it inserts only missing keys. It preserves existing records and drafts. A retry after a partial failure safely skips records already inserted. The import includes the profile, verified local projects, journey entries, and references to existing assets; it does not invent articles or create uploads.

Review all imported records before changing the public source. The `profile` record must be published. Then set `CONTENT_SOURCE=mongodb` and restart or redeploy. MongoDB mode reads published records at request time; local mode continues to read the repository files regardless of admin edits. There is no silent fallback to local content on a database failure.

Saving a published project, article or journey entry makes that version public. Saving it as a draft removes it from public listings and detail pages. This editor stores one revision of each record, not a separate unpublished revision of an already published record. The published profile cannot be unpublished or deleted because all public pages need it. Edit and save it as published. Keep backups if you need version history or rollback beyond the source repository.

Keys are fixed after creation. Create a new key if a slug must change, and plan redirects separately. The complete JSON editor exposes structured case-study sections, article blocks and nested profile fields; basic fields provide shortcuts. The server validates both editors. If another tab changes a record, a stale save or delete receives a conflict instead of overwriting newer work. Reload and reconcile your changes. The workspace shows at most the newest 500 records per resource and the newest 200 inbox messages.

## Images and CV

The media library stores asset paths, labels, dimensions and alt text. It does not upload or delete files. Use a file already deployed under `frontend/public/`, such as `/projects/printly-desktop.png`, or an existing HTTPS URL on a host listed in `MEDIA_ALLOWED_HOSTS`. The same setting configures both server validation and Next.js image remote patterns; rebuild/redeploy after changing allowed hosts.

Use exact trusted hostnames without schemes or paths, separated by commas. Media URLs with credentials or nonstandard ports are rejected. Avoid allowing a public host where unrelated users can upload arbitrary files. A media-library edit does not automatically replace embedded project/gallery references: update the affected project or article to use that asset URL and its dimensions.

For a CV replacement, deploy the new PDF and update the profile's `cv` path. Clear `cvUpdateNote` when the PDF is current. The existing PDF is retained until the owner supplies a replacement. The current public portrait is a repository asset; profile photo upload/editing is not implemented.

## Contact inbox and email

The inbox can read and manage records in `portfolio_submissions`; `createContactSubmission` is an internal server helper, not a public endpoint. No public ingestion route exists yet. The current EmailJS contact form sends email only and does not populate this collection. Do not interpret an empty inbox as proof no email was sent.

Opening a reply launches your email application. Marking a message “replied” changes its local tracking state and does not send email. Before connecting inbox ingestion, add server-side anti-spam controls, request limits, clear visitor-facing delivery feedback and an appropriate retention policy. Connect an upload provider separately if browser-based binary uploads become necessary.

## Validation before enabling in production

Run the repository's lint, typecheck, build and browser checks. In a configured staging environment, also verify owner sign-in/out, rejection of a non-owner account, import retry behavior, create/update/draft/publish/delete, stale-revision conflicts and cross-origin write rejection. Check that the published profile remains available and that every configured asset URL loads.

Database-backed editing and live OAuth cannot be certified by checks run without credentials. No real MongoDB, GitHub OAuth or EmailJS delivery was exercised during local implementation. Keep admin disabled until that configured validation is complete. Disabling `ADMIN_ENABLED` prevents further protected access; switching `CONTENT_SOURCE` back to `local` returns public rendering to repository content.
