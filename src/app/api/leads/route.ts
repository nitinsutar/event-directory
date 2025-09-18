import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { leadCreateSchema } from '@/lib/validation'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = leadCreateSchema.parse(body)

    const lead = await db.lead.create({
      data: {
        ...data,
        eventDate: data.eventDate ? new Date(data.eventDate) : undefined,
      },
      include: {
        vendor: true,
        ballroom: true
      }
    })

    return NextResponse.json(lead)

  } catch (error) {
    console.error('Lead creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 400 }
    )
  }
}
