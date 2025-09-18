import Link from 'next/link'
import { notFound } from 'next/navigation'

const cities = {
  mumbai: { name: 'Mumbai', state: 'Maharashtra' },
  delhi: { name: 'Delhi', state: 'Delhi' },
  bangalore: { name: 'Bangalore', state: 'Karnataka' },
  chennai: { name: 'Chennai', state: 'Tamil Nadu' },
  pune: { name: 'Pune', state: 'Maharashtra' },
}

const services = [
  { name: 'Wedding Venues', slug: 'wedding-venues', count: 15 },
  { name: 'Corporate Events', slug: 'corporate-events', count: 8 },
  { name: 'Catering', slug: 'catering', count: 25 },
  { name: 'Photography', slug: 'photography', count: 12 },
  { name: 'Entertainment', slug: 'entertainment', count: 18 },
]

export default function CityPage({ params }: { params: { slug: string } }) {
  const city = cities[params.slug as keyof typeof cities]
  
  if (!city) {
    notFound()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Event Vendors in {city.name}
        </h1>
        <p className="text-gray-600">
          Discover the best event vendors in {city.name}, {city.state}
        </p>
      </div>

      {/* Services Grid */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Popular Services in {city.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <Link
              key={service.slug}
              href={`/cities/${params.slug}/${service.slug}`}
              className="card hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {service.name}
              </h3>
              <p className="text-gray-600">
                {service.count} vendors available
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Vendors */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Featured Vendors in {city.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder vendor cards */}
          {[1, 2, 3].map(i => (
            <div key={i} className="card">
              <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sample Vendor {i}
              </h3>
              <p className="text-gray-600 mb-4">
                Premium event venue in {city.name}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Verified</span>
                <Link href="/vendors/sample-vendor" className="btn-primary text-sm">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
