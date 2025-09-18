import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ballroomCreateSchema } from '@/lib/validation'
import { getCurrentUser } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const data = ballroomCreateSchema.parse(body)

    // Get vendor for user
    const vendor = await db.vendor.findFirst({
      where: { userId: user.userId as string }
    })

    if (!vendor) {
      return NextResponse.json(
        { error: 'Vendor profile not found' },
        { status: 404 }
      )
    }

    const ballroom = await db.ballroom.create({
      data: {
        ...data,
        vendorId: vendor.id,
      },
      include: {
        vendor: true,
        media: true
      }
    })

    return NextResponse.json(ballroom)

  } catch (error) {
    console.error('Ballroom creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create ballroom' },
      { status: 400 }
    )
  }
}
