import { after, NextResponse } from 'next/server'
import { findActiveRunByBot, resumeRun } from '@/lib/agent/runs'

export const maxDuration = 300

export async function POST(request: Request) {
    const { event, data } = (await request.json().catch(() => null)) ?? {}
    const id = data?.bot?.id ?? data?.bot_id
    const code = event === 'bot.status_change' ? data?.status?.code : String(event).replace(/^bot\./, '')
    if (typeof id === 'string' && /^[a-f0-9-]{36}$/i.test(id) && ['done', 'fatal'].includes(code)) {
        const run = await findActiveRunByBot(id)
        if (run?.status === 'waiting_for_recording') after(() => resumeRun(run.id))
    }
    return NextResponse.json({ received: true })
}
