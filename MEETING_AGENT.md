# Lyka meeting agent

Use Node 22.18+ and npm ci. Configure .env.local from .env.example. Set a
strong MERIDIAN_ACCESS_CODE (shared access to all runs), Gemini and Supabase.
Use supabase/schema.sql in a fresh Supabase project. The older root schema is
not a migration. Review existing tables before applying to an existing database.

Run npm run dev and open /agent. Test a pasted transcript with optional
integrations disabled first. Configuring credentials enables real writes.
For live meetings configure Recall in the key's region and Deepgram.
On serverless hosts set AGENT_RECORDING_WAIT=webhook and subscribe Recall
bot.done and bot.fatal to https://YOUR_HOST/api/recall/webhook.
The callback triggers a fresh status lookup for known waiting bots.
For automatic Google Meet joins schedule authenticated calendar polling once
per minute with CRON_SECRET. Leave polling disabled for manual joins only.

Engineering routes actions to Jira and GitHub, Finance to Excel and Airtable,
Marketing to HubSpot and Airtable. Slack summaries, Gmail drafts and Calendar
events apply across departments. Keep code commits disabled unless reviewed.
Use node --experimental-strip-types --test scripts/meeting.test.mjs for offline checks.
