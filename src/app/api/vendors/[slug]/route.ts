import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const vendor = await db.vendor.findUnique({
      where: { slug: params.slug },
      include: {
        services: true,
        ballrooms: {
          include: {
            media: true
          }
        },
        media: true,
        reviews: {
          include: {
            user: {
              select: {
                email: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        },
        _count: {
          select: {
            reviews: true,
            leads: true
          }
        }
      }
    })

    if (!vendor) {
      return NextResponse.json(
        { error: 'Vendor not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(vendor)

  } catch (error) {
    console.error('Vendor fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vendor' },
      { status: 500 }
    )
  }
}
