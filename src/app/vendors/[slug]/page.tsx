import { notFound } from 'next/navigation'

// Mock vendor data - in real app, this would come from API
const mockVendor = {
  id: '1',
  name: 'Taj Palace Hotel',
  slug: 'taj-palace-hotel',
  description: 'Luxury 5-star hotel with multiple ballrooms for weddings and corporate events.',
  website: 'https://tajhotels.com',
  phone: '+91-22-6665-3366',
  email: 'events@tajpalace.com',
  address: 'Cuffe Parade, Mumbai',
  city: 'Mumbai',
  state: 'Maharashtra',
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
      id: '1',
      name: 'Grand Ballroom',
      description: 'Spacious ballroom with chandeliers',
      length: 30,
      width: 20,
      height: 4.5,
      capacity: 300,
      priceMin: 300000,
      priceMax: 800000,
      amenities: ['Air Conditioning', 'Sound System', 'Lighting', 'Stage']
    }
  ],
  reviews: [
    {
      id: '1',
      rating: 5,
      title: 'Excellent venue',
      comment: 'Beautiful ballroom, great service',
      user: { email: 'john@example.com' },
      createdAt: '2024-01-15'
    }
  ]
}

export default function VendorPage({ params }: { params: { slug: string } }) {
  // In real app, fetch vendor data from API
  const vendor = mockVendor

  if (!vendor) {
    notFound()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{vendor.name}</h1>
          {vendor.isVerified && (
            <span className="bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded">
              Verified
            </span>
          )}
        </div>
        <p className="text-gray-600 mb-4">{vendor.description}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <span>📍 {vendor.address}, {vendor.city}</span>
          {vendor.phone && <span>📞 {vendor.phone}</span>}
          {vendor.website && <span>🌐 <a href={vendor.website} className="text-primary-600 hover:underline">{vendor.website}</a></span>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Services */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Services</h2>
            <div className="space-y-4">
              {vendor.services.map((service, index) => (
                <div key={index} className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-gray-500">
                      Capacity: {service.capacityMin}-{service.capacityMax} guests
                    </span>
                    <span className="text-gray-500">
                      Price: ₹{service.priceMin?.toLocaleString()}-{service.priceMax?.toLocaleString()}
                    </span>
                    <span className="text-gray-500">
                      Occasions: {service.occasion.join(', ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ballrooms */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ballrooms</h2>
            <div className="space-y-4">
              {vendor.ballrooms.map((ballroom) => (
                <div key={ballroom.id} className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {ballroom.name}
                  </h3>
                  <p className="text-gray-600 mb-3">{ballroom.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Dimensions:</span>
                      <p className="font-medium">{ballroom.length}m × {ballroom.width}m</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Capacity:</span>
                      <p className="font-medium">{ballroom.capacity} guests</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Price:</span>
                      <p className="font-medium">₹{ballroom.priceMin?.toLocaleString()}-{ballroom.priceMax?.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Amenities:</span>
                      <p className="font-medium">{ballroom.amenities.join(', ')}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <a 
                      href={`/ballrooms/${ballroom.id}`}
                      className="btn-primary"
                    >
                      View Floorplan
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Reviews</h2>
            <div className="space-y-4">
              {vendor.reviews.map((review) => (
                <div key={review.id} className="card">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.user.email}</span>
                    <span className="text-sm text-gray-500">{review.createdAt}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{review.title}</h4>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Vendor</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter your phone"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Date
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Guest Count
                </label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Number of guests"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Tell us about your event..."
                />
              </div>
              <button type="submit" className="w-full btn-primary">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
