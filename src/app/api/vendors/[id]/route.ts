import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { vendorUpdateSchema } from '@/lib/validation'
import { getCurrentUser } from '@/lib/auth'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const data = vendorUpdateSchema.parse(body)

    // Check if vendor belongs to user
    const vendor = await db.vendor.findFirst({
      where: {
        id: params.id,
        userId: user.userId as string
      }
    })

    if (!vendor) {
      return NextResponse.json(
        { error: 'Vendor not found or unauthorized' },
        { status: 404 }
      )
    }

    const updatedVendor = await db.vendor.update({
      where: { id: params.id },
      data: {
        ...data,
        ...(data.name && { slug: data.name.toLowerCase().replace(/\s+/g, '-') })
      },
      include: {
        services: true,
        ballrooms: true,
        media: true
      }
    })

    return NextResponse.json(updatedVendor)

  } catch (error) {
    console.error('Vendor update error:', error)
    return NextResponse.json(
      { error: 'Failed to update vendor' },
      { status: 400 }
    )
  }
}
