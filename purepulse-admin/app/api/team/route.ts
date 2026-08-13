import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function adminSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SERVICE_ROLE!
  )
}

async function sendInviteEmail(name: string, email: string, role: string) {
  if (!process.env.RESEND_API_KEY) return
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://login.purepulse.one'
  const firstName = name.split(' ')[0]
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'PurePulse <matty@purepulse.one>',
      to: email,
      subject: `You're in — welcome to the PurePulse team`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
          <div style="background:#07070D;padding:20px 32px;border-radius:12px 12px 0 0;text-align:center">
            <span style="font-size:18px;font-weight:800;color:#F4F4FF">Pure<span style="color:#A066FF">Pulse</span></span>
          </div>
          <div style="padding:32px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px">
            <p style="margin:0 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#999">Team Invitation</p>
            <h2 style="margin:0 0 16px;color:#07070D;font-size:22px;font-weight:800">Hey ${firstName}, you're on the team 👋</h2>
            <p style="margin:0 0 12px;color:#444;font-size:15px;line-height:1.6">
              Matty has added you to PurePulse IT as a <strong>${role}</strong>. You now have access to the team portal where you can manage your time, view projects, and collaborate.
            </p>
            <div style="background:#f8f8ff;border:1px solid #e8e0ff;border-radius:10px;padding:16px 20px;margin:20px 0">
              <p style="margin:0 0 4px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#7B2FFF">Your Perk</p>
              <p style="margin:0;font-size:15px;color:#333;font-weight:600">Free Business Plan — $49/mo value, on us</p>
              <p style="margin:4px 0 0;font-size:13px;color:#666">Access unlocks automatically when you sign in.</p>
            </div>
            <a href="${appUrl}/login" style="display:inline-block;background:#7B2FFF;color:#fff;padding:12px 28px;border-radius:100px;font-weight:700;text-decoration:none;font-size:15px;margin-bottom:20px">
              Set up your account →
            </a>
            <p style="margin:0;font-size:13px;color:#888">
              Sign in or create an account using <strong>${email}</strong> — that's the address your invite was sent to.
            </p>
          </div>
          <p style="text-align:center;font-size:12px;color:#aaa;margin-top:16px">PurePulse IT · <a href="${appUrl}" style="color:#aaa">${appUrl}</a></p>
        </div>
      `,
    }),
  })
}

export async function POST(req: NextRequest) {
  const { name, email, role, title, phone, hourly_rate, notes } = await req.json()
  const supabase = adminSupabase()

  const { data: member, error } = await supabase
    .from('team_members')
    .insert({ name, email, role: role ?? 'member', title, phone, hourly_rate: hourly_rate ?? 0, notes, status: 'invited' })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  await sendInviteEmail(name, email, role ?? 'member')

  return NextResponse.json({ ok: true, member })
}
