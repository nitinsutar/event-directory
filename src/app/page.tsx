import Link from 'next/link'

const cities = [
  { name: 'Mumbai', slug: 'mumbai', state: 'Maharashtra' },
  { name: 'Delhi', slug: 'delhi', state: 'Delhi' },
  { name: 'Bangalore', slug: 'bangalore', state: 'Karnataka' },
  { name: 'Chennai', slug: 'chennai', state: 'Tamil Nadu' },
  { name: 'Pune', slug: 'pune', state: 'Maharashtra' },
]

const services = [
  { name: 'Wedding Venues', slug: 'wedding-venues' },
  { name: 'Corporate Events', slug: 'corporate-events' },
  { name: 'Catering', slug: 'catering' },
  { name: 'Photography', slug: 'photography' },
  { name: 'Entertainment', slug: 'entertainment' },
]

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Find the Perfect Vendors for Your Event
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover verified event vendors across India. From wedding venues to corporate event planners.
        </p>
        
        {/* Search Form */}
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <select className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Select City</option>
              {cities.map(city => (
                <option key={city.slug} value={city.slug}>{city.name}</option>
              ))}
            </select>
            <select className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>Select Service</option>
              {services.map(service => (
                <option key={service.slug} value={service.slug}>{service.name}</option>
              ))}
            </select>
            <button className="btn-primary px-8">
              Search Vendors
            </button>
          </div>
        </div>
      </div>

      {/* Cities Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Cities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map(city => (
            <Link
              key={city.slug}
              href={`/cities/${city.slug}`}
              className="card hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900">{city.name}</h3>
              <p className="text-gray-600">{city.state}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Services Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="card hover:shadow-lg transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-50 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Are you a vendor?
        </h2>
        <p className="text-gray-600 mb-6">
          Join our directory and reach thousands of event managers looking for your services.
        </p>
        <Link href="/vendors/register" className="btn-primary">
          Register as Vendor
        </Link>
      </div>
    </div>
  )
}
