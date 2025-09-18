# Event Vendors Directory MVP

A production-ready MVP for an Event Vendors Directory focused on event managers in India, with plans to scale globally.

## Features

- **Searchable vendor listings** by city, service, and occasion
- **Venue ballroom pages** with accurate numeric dimensions
- **Interactive floorplan viewer** with measurement tools and draggable elements
- **Vendor onboarding** and verification system
- **Lead management** with PDF export capabilities
- **Admin dashboard** for content moderation

## Tech Stack

- **Frontend**: Next.js 14 with React, TypeScript, and Tailwind CSS
- **Backend**: Next.js API routes with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **File Storage**: MinIO (local) / AWS S3 (production)
- **Interactive Floorplans**: Konva.js for canvas manipulation
- **Search**: PostgreSQL full-text search
- **Authentication**: JWT-based auth
- **Containerization**: Docker + docker-compose

## Quick Start

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- Make (optional, for convenience commands)

### Setup

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd event-vendors-directory-mvp
   npm install
   ```

2. **Start services:**
   ```bash
   make setup
   # or manually:
   # docker-compose up -d
   # npm run migrate
   # npm run seed
   ```

3. **Start development server:**
   ```bash
   make dev
   # or: npm run dev
   ```

4. **Access the application:**
   - App: http://localhost:3000
   - MinIO Console: http://localhost:9001 (admin/admin)
   - PostgreSQL: localhost:5432

### Available Commands

```bash
make dev          # Start development server
make build        # Build application
make start        # Start production server
make lint         # Run linter
make migrate      # Run database migrations
make seed         # Seed database with sample data
make test         # Run tests
make docker-up    # Start Docker services
make docker-down  # Stop Docker services
make setup        # Full setup (Docker + migrate + seed)
make clean        # Clean up everything
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Vendors
- `GET /api/vendors` - List vendors (with filters)
- `GET /api/vendors/[slug]` - Get vendor details
- `POST /api/vendors` - Create vendor
- `PUT /api/vendors/[id]` - Update vendor

### Ballrooms
- `POST /api/ballrooms` - Create ballroom
- `GET /api/ballrooms/[id]/floorplan.svg` - Get floorplan SVG

### Leads
- `POST /api/leads` - Create lead

### Admin
- `POST /api/admin/verify/[vendorId]` - Verify vendor

## Database Schema

The application uses the following main entities:

- **Users**: Authentication and user management
- **Vendors**: Vendor profiles and business information
- **VendorServices**: Services offered by vendors
- **Ballrooms**: Venue spaces with dimensions and amenities
- **Media**: File attachments (images, floorplans)
- **Leads**: Customer inquiries and bookings
- **Reviews**: Customer feedback and ratings

## Interactive Floorplan Features

- **SVG/PDF Upload**: Vendors can upload floorplan files
- **Measurement Tool**: Click two points to measure distances
- **Draggable Elements**: Add and position tables, stages, etc.
- **Grid Snapping**: Align elements to grid
- **Pillar/Door Markers**: Visual indicators for obstacles
- **Export to PDF**: Generate layout specifications

## Deployment

### Production Setup

1. **Environment Variables:**
   ```env
   DATABASE_URL="postgresql://user:pass@host:5432/db"
   JWT_SECRET="your-production-secret"
   S3_ENDPOINT="https://s3.amazonaws.com"
   S3_ACCESS_KEY="your-access-key"
   S3_SECRET_KEY="your-secret-key"
   S3_BUCKET="your-bucket-name"
   ```

2. **Deploy to Vercel:**
   ```bash
   npm run build
   vercel --prod
   ```

3. **Database Migration:**
   ```bash
   npx prisma migrate deploy
   ```

### Architecture Diagram

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js App   │    │   PostgreSQL    │    │   MinIO/S3     │
│                 │    │                 │    │                 │
│ • SSR Pages     │◄──►│ • Vendors       │    │ • Images       │
│ • API Routes    │    │ • Ballrooms     │    │ • Floorplans   │
│ • Auth          │    │ • Leads         │    │ • Media        │
│ • Floorplan UI  │    │ • Reviews       │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Development Roadmap

### Sprint 1: Foundation ✅
- [x] Database schema and migrations
- [x] Basic API endpoints
- [x] Authentication system
- [x] Simple frontend pages
- [x] Docker setup

### Sprint 2: Ballroom Management
- [ ] Ballroom upload and management
- [ ] Static floorplan display
- [ ] Vendor dashboard
- [ ] Enhanced seed data

### Sprint 3: Interactive Floorplans
- [ ] Konva.js integration
- [ ] Measurement tools
- [ ] Draggable elements
- [ ] PDF export functionality

### Sprint 4: Admin & Verification
- [ ] Admin dashboard
- [ ] Vendor verification flow
- [ ] Content moderation
- [ ] Testing suite

### Sprint 5: Polish & Performance
- [ ] SEO optimization
- [ ] Performance tuning
- [ ] CI/CD pipeline
- [ ] Production deployment

## Data Privacy & GDPR

### Data Collection
- User registration requires email and basic contact information
- Vendor profiles include business details and service offerings
- Lead data includes event details and customer preferences

### User Rights
- **Access**: Users can view their profile data via dashboard
- **Correction**: Users can update their information
- **Deletion**: Users can request account deletion
- **Portability**: Data export available in JSON format

### Compliance
- Data is stored securely with encryption
- Regular backups with retention policies
- Audit logs for data access and modifications
- Clear privacy policy and terms of service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please contact the development team or create an issue in the repository.
