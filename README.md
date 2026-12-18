# Lyka

Lyka turns a meeting link or pasted transcript into a summary, decisions and action items grouped by speaker. The [agent console](src/components/agent/AgentConsole.tsx) tracks each run and shows which follow-ups succeeded, failed or were skipped.

## Run locally

Use Node.js 22.18 or newer, npm, a Supabase project and a Gemini API key. You can try the transcript workflow without a recording bot.

1. Install dependencies with `npm ci`.
2. In a fresh Supabase project, run [supabase/schema.sql](supabase/schema.sql) in the SQL editor. It creates the meeting tables, vector search function and run history. Review existing tables before applying this schema to an older installation.
3. Copy [.env.example](.env.example) to `.env.local` and set the variables below. Keep secrets out of version control.
4. Run `npm run dev` and open [the console](http://localhost:3000/agent). Enter your access code.

| Variable | Purpose |
| --- | --- |
| `MERIDIAN_ACCESS_CODE` | Shared login code. Everyone with this code can view runs and trigger integrations. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only database access |
| `GEMINI_API_KEY` | Meeting analysis and embeddings |

For a first run, leave optional integrations unset. Select Engineering and paste a short transcript such as:

> Alex: We agreed to release on Thursday. I will update the release notes by Wednesday.
>
> Sam: I will check the staging deployment before launch.

Check the run history for the result. A configured integration can create real records even when the input is pasted text. The configuration indicators show whether keys are present. Check the run outputs to verify delivery.

## Record a meeting

Set `RECALL_API_KEY`, the matching `RECALL_REGION` and `DEEPGRAM_API_KEY`. Restart the app, enter a meeting link in the console and admit the bot if prompted. Obtain recording consent before joining. Recall captures the meeting and Deepgram transcribes the completed recording.

For a persistent server, use `AGENT_RECORDING_WAIT=poll`. For serverless deployment, set `AGENT_RECORDING_WAIT=defer` and subscribe Recall's `bot.done` and `bot.fatal` events to `https://YOUR_HOST/api/recall/webhook`. Lyka checks the bot status with Recall before resuming a waiting run.

## Connect integrations

Set the corresponding variables in [.env.example](.env.example) on the server. Restart or redeploy after changing settings.

| Scope | Destination | Output |
| --- | --- | --- |
| All departments | Slack | Summary and failure alerts via incoming webhook |
| All departments | Gmail and Google Calendar | Summary draft and follow-up events via Google OAuth |
| Engineering | Jira and GitHub | Issues for action items |
| Finance | Airtable and Excel | Action rows |
| Marketing | Airtable and HubSpot | Action rows and unassigned tasks due in 24 hours |

Use text fields named `Meeting`, `Title`, `Owner` and `Task` in Airtable. Use that column order in Excel and renew the delegated Microsoft Graph access token when it expires. Leave `AGENT_ENABLE_CODE_COMMITS=false` to limit GitHub automation to issues.

To join scheduled Google Meet calls automatically, configure Google OAuth and `CRON_SECRET`. Schedule a GET request to `/api/agent/calendar-poll` every minute with the header `Authorization: Bearer <CRON_SECRET>`. Skip this schedule for manual joins.

## Development

The Next.js App Router serves the [API routes](src/app/api). [LangGraph](src/lib/agent/graph.ts) coordinates recording, transcription, retrieval, analysis and [integration delivery](src/lib/agent/integrations). Supabase stores meeting data and run status.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start development server |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run build -- --webpack` | Build for production |
| `npm start` | Serve the production build |
