# Event Vendors Directory - Demo Guide

This guide shows how to run the application locally and demonstrates key features.

## Quick Start

### 1. Setup and Run Locally

```bash
# Clone and setup
git clone <repository-url>
cd event-vendors-directory-mvp
npm install

# Start services and seed data
make setup

# Start development server
make dev
```

Access the application at: http://localhost:3000

### 2. Sample Data

The seed script creates:
- **5 Indian cities**: Mumbai, Delhi, Bangalore, Chennai, Pune
- **5 verified vendors**: Taj Palace, Leela Palace, ITC Maratha, Oberoi Delhi, Chennai Trade Centre
- **10 ballrooms** with accurate dimensions and amenities
- **Admin user**: admin@eventvendors.com / admin123
- **Vendor users**: Each vendor has a login (email from seed data / vendor123)

## Key Features Demo

### 1. Homepage and Search

1. **Visit Homepage**: http://localhost:3000
2. **City Navigation**: Click on any city (Mumbai, Delhi, etc.)
3. **Service Filtering**: Browse services by category
4. **Search Functionality**: Use the search bar to find vendors

### 2. Vendor Profiles

1. **View Vendor**: Navigate to any vendor profile
2. **Services**: See available services with pricing and capacity
3. **Ballrooms**: View ballroom details with dimensions
4. **Contact Form**: Test the lead generation form

### 3. Ballroom Floorplans (Sprint 2+)

1. **Upload Floorplan**: Vendor dashboard → Add Ballroom → Upload SVG
2. **View Floorplan**: Click "View Floorplan" on any ballroom
3. **Interactive Tools**: 
   - Measure distances between points
   - Add draggable tables/stages
   - Export layout as PDF

### 4. Admin Features

1. **Admin Login**: admin@eventvendors.com / admin123
2. **Vendor Verification**: Approve pending vendors
3. **Content Moderation**: Review and manage content

## API Testing

### Sample API Calls

#### 1. Search Vendors
```bash
curl "http://localhost:3000/api/vendors?city=mumbai&service=wedding"
```

#### 2. Get Vendor Details
```bash
curl "http://localhost:3000/api/vendors/taj-palace-hotel"
```

#### 3. Create Lead
```bash
curl -X POST "http://localhost:3000/api/leads" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91-9876543210",
    "eventDate": "2024-06-15T00:00:00Z",
    "guestCount": 200,
    "budget": 500000,
    "message": "Looking for wedding venue",
    "vendorId": "vendor-id-here"
  }'
```

#### 4. Vendor Authentication
```bash
# Login
curl -X POST "http://localhost:3000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "events@tajpalace.com",
    "password": "vendor123"
  }'

# Use returned token in subsequent requests
```

## Ballroom Floorplan Demo

### 1. Upload Floorplan SVG

1. **Login as Vendor**: Use any vendor credentials
2. **Navigate to Dashboard**: Add new ballroom
3. **Upload SVG**: Upload a floorplan file
4. **Set Dimensions**: Enter accurate length/width in meters

### 2. Interactive Floorplan Viewer

1. **Open Floorplan**: Click "View Floorplan" on any ballroom
2. **Measurement Tool**: 
   - Click two points to measure distance
   - Shows measurement in meters
3. **Add Elements**:
   - Click "Add Table" to place rectangular tables
   - Drag to position and resize
   - Snap to grid for alignment
4. **Export Layout**:
   - Click "Export PDF" to generate specification
   - Includes measurements and element positions

### 3. Sample Floorplan Data

The seed includes ballrooms with:
- **Accurate dimensions**: Length × Width in meters
- **Pillar positions**: JSON coordinates for obstacles
- **Door locations**: Entry/exit points
- **Amenities**: AC, sound system, lighting, etc.

## Database Queries

### Useful Prisma Queries

```typescript
// Get vendors by city
const vendors = await db.vendor.findMany({
  where: { city: 'Mumbai' },
  include: { services: true, ballrooms: true }
})

// Search vendors with filters
const vendors = await db.vendor.findMany({
  where: {
    city: { contains: 'Mumbai' },
    services: {
      some: {
        occasion: { has: 'Wedding' }
      }
    }
  }
})

// Get ballroom with floorplan
const ballroom = await db.ballroom.findUnique({
  where: { id: 'ballroom-id' },
  include: { media: true }
})
```

## Performance Testing

### Search Performance
- **Target**: < 300ms response time
- **Test**: Search with filters and pagination
- **Indexes**: Ensure proper database indexes

### Floorplan Loading
- **Target**: < 1s for 1-2MB SVG files
- **Test**: Upload and view various floorplan sizes
- **Optimization**: SVG compression and caching

## Troubleshooting

### Common Issues

1. **Database Connection**:
   ```bash
   # Check if PostgreSQL is running
   docker-compose ps
   # Restart if needed
   make docker-down && make docker-up
   ```

2. **MinIO Access**:
   ```bash
   # Check MinIO console at http://localhost:9001
   # Default credentials: minioadmin / minioadmin
   ```

3. **Port Conflicts**:
   ```bash
   # Check if ports are in use
   lsof -i :3000
   lsof -i :5432
   lsof -i :9000
   ```

### Reset Everything

```bash
# Clean slate
make clean
make setup
```

## Next Steps

1. **Sprint 2**: Implement ballroom upload and management
2. **Sprint 3**: Add Konva.js interactive floorplan viewer
3. **Sprint 4**: Build admin dashboard and verification
4. **Sprint 5**: Performance optimization and deployment

## Support

For issues or questions:
- Check the README.md for detailed setup
- Review API documentation
- Create an issue in the repository
