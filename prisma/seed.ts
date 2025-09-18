import { PrismaClient } from '@prisma/client'
import { hash } from 'argon2'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create cities data
  const cities = [
    { name: 'Mumbai', state: 'Maharashtra', country: 'India' },
    { name: 'Delhi', state: 'Delhi', country: 'India' },
    { name: 'Bangalore', state: 'Karnataka', country: 'India' },
    { name: 'Chennai', state: 'Tamil Nadu', country: 'India' },
    { name: 'Pune', state: 'Maharashtra', country: 'India' },
  ]

  // Create admin user
  const adminPassword = await hash('admin123')
  const admin = await prisma.user.upsert({
    where: { email: 'admin@eventvendors.com' },
    update: {},
    create: {
      email: 'admin@eventvendors.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  })

  // Create sample vendors
  const vendorPassword = await hash('vendor123')
  
  const vendors = [
    {
      name: 'Taj Palace Hotel',
      description: 'Luxury 5-star hotel with multiple ballrooms for weddings and corporate events.',
      city: 'Mumbai',
      state: 'Maharashtra',
      phone: '+91-22-6665-3366',
      email: 'events@tajpalace.com',
      address: 'Cuffe Parade, Mumbai',
      isVerified: true,
      services: [
        {
          name: 'Wedding Venue',
          description: 'Grand ballroom for wedding ceremonies',
          priceMin: 500000,
          priceMax: 2000000,
          capacityMin: 100,
          capacityMax: 500,
          occasion: ['Wedding', 'Anniversary']
        },
        {
          name: 'Corporate Events',
          description: 'Conference rooms and banquet halls',
          priceMin: 100000,
          priceMax: 800000,
          capacityMin: 50,
          capacityMax: 300,
          occasion: ['Corporate', 'Conference']
        }
      ],
      ballrooms: [
        {
          name: 'Grand Ballroom',
          description: 'Spacious ballroom with chandeliers',
          length: 30,
          width: 20,
          height: 4.5,
          capacity: 300,
          priceMin: 300000,
          priceMax: 800000,
          amenities: ['Air Conditioning', 'Sound System', 'Lighting', 'Stage'],
          pillars: [
            { x: 0.1, y: 0.1, width: 0.05, height: 0.05 },
            { x: 0.9, y: 0.1, width: 0.05, height: 0.05 }
          ],
          doors: [
            { x: 0.5, y: 0, width: 0.1, height: 0.05 }
          ]
        }
      ]
    },
    {
      name: 'Leela Palace Bangalore',
      description: 'Royal heritage hotel with elegant event spaces.',
      city: 'Bangalore',
      state: 'Karnataka',
      phone: '+91-80-2521-1234',
      email: 'events@theleela.com',
      address: 'Old Airport Road, Bangalore',
      isVerified: true,
      services: [
        {
          name: 'Wedding Venue',
          description: 'Palace-style wedding venues',
          priceMin: 400000,
          priceMax: 1500000,
          capacityMin: 80,
          capacityMax: 400,
          occasion: ['Wedding', 'Anniversary']
        }
      ],
      ballrooms: [
        {
          name: 'Palace Ballroom',
          description: 'Royal ballroom with palace architecture',
          length: 25,
          width: 18,
          height: 4,
          capacity: 250,
          priceMin: 250000,
          priceMax: 600000,
          amenities: ['Air Conditioning', 'Sound System', 'Lighting', 'Stage', 'Dance Floor'],
          pillars: [],
          doors: [
            { x: 0.3, y: 0, width: 0.08, height: 0.04 },
            { x: 0.7, y: 0, width: 0.08, height: 0.04 }
          ]
        }
      ]
    },
    {
      name: 'ITC Maratha Mumbai',
      description: 'Business hotel with modern event facilities.',
      city: 'Mumbai',
      state: 'Maharashtra',
      phone: '+91-22-2410-1010',
      email: 'events@itchotels.in',
      address: 'Sahar, Mumbai',
      isVerified: true,
      services: [
        {
          name: 'Corporate Events',
          description: 'Modern conference and meeting facilities',
          priceMin: 80000,
          priceMax: 500000,
          capacityMin: 30,
          capacityMax: 200,
          occasion: ['Corporate', 'Conference', 'Training']
        }
      ],
      ballrooms: [
        {
          name: 'Conference Hall A',
          description: 'Modern conference hall with AV facilities',
          length: 20,
          width: 15,
          height: 3.5,
          capacity: 150,
          priceMin: 100000,
          priceMax: 300000,
          amenities: ['Air Conditioning', 'AV System', 'Projector', 'WiFi'],
          pillars: [],
          doors: [
            { x: 0.5, y: 0, width: 0.1, height: 0.05 }
          ]
        }
      ]
    },
    {
      name: 'The Oberoi Delhi',
      description: 'Luxury hotel with elegant event spaces in the heart of Delhi.',
      city: 'Delhi',
      state: 'Delhi',
      phone: '+91-11-2389-0606',
      email: 'events@oberoihotels.com',
      address: 'Dr. Zakir Hussain Marg, Delhi',
      isVerified: true,
      services: [
        {
          name: 'Wedding Venue',
          description: 'Luxury wedding venues with garden options',
          priceMin: 600000,
          priceMax: 2500000,
          capacityMin: 100,
          capacityMax: 600,
          occasion: ['Wedding', 'Anniversary', 'Birthday']
        }
      ],
      ballrooms: [
        {
          name: 'Grand Ballroom',
          description: 'Spacious ballroom with garden views',
          length: 35,
          width: 25,
          height: 5,
          capacity: 500,
          priceMin: 400000,
          priceMax: 1000000,
          amenities: ['Air Conditioning', 'Sound System', 'Lighting', 'Stage', 'Garden View'],
          pillars: [
            { x: 0.15, y: 0.15, width: 0.03, height: 0.03 },
            { x: 0.85, y: 0.15, width: 0.03, height: 0.03 },
            { x: 0.15, y: 0.85, width: 0.03, height: 0.03 },
            { x: 0.85, y: 0.85, width: 0.03, height: 0.03 }
          ],
          doors: [
            { x: 0.2, y: 0, width: 0.1, height: 0.05 },
            { x: 0.8, y: 0, width: 0.1, height: 0.05 }
          ]
        }
      ]
    },
    {
      name: 'Chennai Trade Centre',
      description: 'Modern convention center for large-scale events.',
      city: 'Chennai',
      state: 'Tamil Nadu',
      phone: '+91-44-2250-1000',
      email: 'events@chennaitradecentre.com',
      address: 'Nandambakkam, Chennai',
      isVerified: true,
      services: [
        {
          name: 'Exhibition Hall',
          description: 'Large exhibition and trade show facilities',
          priceMin: 200000,
          priceMax: 1000000,
          capacityMin: 500,
          capacityMax: 5000,
          occasion: ['Exhibition', 'Trade Show', 'Conference']
        }
      ],
      ballrooms: [
        {
          name: 'Hall 1',
          description: 'Main exhibition hall',
          length: 50,
          width: 30,
          height: 6,
          capacity: 2000,
          priceMin: 300000,
          priceMax: 800000,
          amenities: ['Air Conditioning', 'Loading Dock', 'Power Points', 'WiFi'],
          pillars: [
            { x: 0.1, y: 0.1, width: 0.02, height: 0.02 },
            { x: 0.5, y: 0.1, width: 0.02, height: 0.02 },
            { x: 0.9, y: 0.1, width: 0.02, height: 0.02 },
            { x: 0.1, y: 0.5, width: 0.02, height: 0.02 },
            { x: 0.5, y: 0.5, width: 0.02, height: 0.02 },
            { x: 0.9, y: 0.5, width: 0.02, height: 0.02 },
            { x: 0.1, y: 0.9, width: 0.02, height: 0.02 },
            { x: 0.5, y: 0.9, width: 0.02, height: 0.02 },
            { x: 0.9, y: 0.9, width: 0.02, height: 0.02 }
          ],
          doors: [
            { x: 0.25, y: 0, width: 0.15, height: 0.08 },
            { x: 0.75, y: 0, width: 0.15, height: 0.08 }
          ]
        }
      ]
    }
  ]

  for (const vendorData of vendors) {
    const { services, ballrooms, ...vendorInfo } = vendorData
    
    // Create user for vendor
    const user = await prisma.user.create({
      data: {
        email: vendorInfo.email!,
        password: vendorPassword,
        role: 'VENDOR',
      },
    })

    // Create vendor
    const vendor = await prisma.vendor.create({
      data: {
        ...vendorInfo,
        slug: vendorInfo.name.toLowerCase().replace(/\s+/g, '-'),
        userId: user.id,
      },
    })

    // Create services
    for (const serviceData of services) {
      await prisma.vendorService.create({
        data: {
          ...serviceData,
          vendorId: vendor.id,
        },
      })
    }

    // Create ballrooms
    for (const ballroomData of ballrooms) {
      await prisma.ballroom.create({
        data: {
          ...ballroomData,
          vendorId: vendor.id,
        },
      })
    }
  }

  console.log('✅ Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
