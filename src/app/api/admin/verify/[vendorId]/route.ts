import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: { vendorId: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const vendor = await db.vendor.update({
      where: { id: params.vendorId },
      data: { isVerified: true },
      include: {
        user: true,
        services: true,
        ballrooms: true
      }
    })

    return NextResponse.json(vendor)

  } catch (error) {
    console.error('Vendor verification error:', error)
    return NextResponse.json(
      { error: 'Failed to verify vendor' },
      { status: 400 }
    )
  }
}
