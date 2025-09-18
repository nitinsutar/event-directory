import { NextRequest, NextResponse } from 'next/server'
import { hash } from 'argon2'
import { db } from '@/lib/db'
import { signupSchema } from '@/lib/validation'
import { createToken, setAuthCookie } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, name, phone } = signupSchema.parse(body)

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hash(password)

    // Create user
    const user = await db.user.create({
      data: {
        email,
        password: hashedPassword,
        role: 'VENDOR',
        vendor: {
          create: {
            name,
            slug: name.toLowerCase().replace(/\s+/g, '-'),
            phone,
            city: 'Mumbai', // Default city, can be updated later
            country: 'India',
          }
        }
      },
      include: {
        vendor: true
      }
    })

    // Create JWT token
    const token = await createToken({
      userId: user.id,
      email: user.email,
      role: user.role
    })

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        vendor: user.vendor
      }
    })

    setAuthCookie(response, token)
    return response

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Invalid request data' },
      { status: 400 }
    )
  }
}
