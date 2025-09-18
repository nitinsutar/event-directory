import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { vendorCreateSchema } from '@/lib/validation'
import { getCurrentUser } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const city = searchParams.get('city')
    const service = searchParams.get('service')
    const occasion = searchParams.get('occasion')
    const capacityMin = searchParams.get('capacity_min')
    const q = searchParams.get('q')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    const where: any = {
      isActive: true,
    }

    if (city) {
      where.city = {
        contains: city,
        mode: 'insensitive'
      }
    }

    if (q) {
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        { city: { contains: q, mode: 'insensitive' } }
      ]
    }

    if (service) {
      where.services = {
        some: {
          name: {
            contains: service,
            mode: 'insensitive'
          }
        }
      }
    }

    if (occasion) {
      where.services = {
        some: {
          occasion: {
            has: occasion
          }
        }
      }
    }

    if (capacityMin) {
      where.OR = [
        { ballrooms: { some: { capacity: { gte: parseInt(capacityMin) } } } },
        { services: { some: { capacityMax: { gte: parseInt(capacityMin) } } } }
      ]
    }

    const [vendors, total] = await Promise.all([
      db.vendor.findMany({
        where,
        include: {
          services: true,
          ballrooms: true,
          media: {
            where: { type: 'IMAGE' },
            take: 3
          },
          _count: {
            select: {
              reviews: true
            }
          }
        },
        orderBy: [
          { isVerified: 'desc' },
          { createdAt: 'desc' }
        ],
        skip: (page - 1) * limit,
        take: limit,
      }),
      db.vendor.count({ where })
    ])

    return NextResponse.json({
      vendors,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Vendors fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
      { status: 500 }
    )
  }
}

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
    const data = vendorCreateSchema.parse(body)

    // Check if vendor already exists for this user
    const existingVendor = await db.vendor.findUnique({
      where: { userId: user.userId as string }
    })

    if (existingVendor) {
      return NextResponse.json(
        { error: 'Vendor profile already exists' },
        { status: 400 }
      )
    }

    const vendor = await db.vendor.create({
      data: {
        ...data,
        slug: data.name.toLowerCase().replace(/\s+/g, '-'),
        userId: user.userId as string,
      },
      include: {
        services: true,
        ballrooms: true,
        media: true
      }
    })

    return NextResponse.json(vendor)

  } catch (error) {
    console.error('Vendor creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create vendor' },
      { status: 400 }
    )
  }
}
