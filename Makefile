.PHONY: dev build start lint migrate seed test clean docker-up docker-down

# Development
dev:
	@echo "Starting development server..."
	npm run dev

build:
	@echo "Building application..."
	npm run build

start:
	@echo "Starting production server..."
	npm run start

lint:
	@echo "Running linter..."
	npm run lint

# Database
migrate:
	@echo "Running database migrations..."
	npx prisma migrate dev

seed:
	@echo "Seeding database..."
	npm run seed

# Testing
test:
	@echo "Running tests..."
	npm run test

# Docker
docker-up:
	@echo "Starting Docker services..."
	docker-compose up -d
	@echo "Waiting for services to be ready..."
	@sleep 10
	@echo "Services are ready!"

docker-down:
	@echo "Stopping Docker services..."
	docker-compose down

# Setup
setup: docker-up migrate seed
	@echo "Setup complete! Run 'make dev' to start development server."

# Cleanup
clean:
	@echo "Cleaning up..."
	docker-compose down -v
	rm -rf node_modules
	rm -rf .next

# Help
help:
	@echo "Available commands:"
	@echo "  dev         - Start development server"
	@echo "  build       - Build application"
	@echo "  start       - Start production server"
	@echo "  lint        - Run linter"
	@echo "  migrate     - Run database migrations"
	@echo "  seed        - Seed database with sample data"
	@echo "  test        - Run tests"
	@echo "  docker-up   - Start Docker services (Postgres + MinIO)"
	@echo "  docker-down - Stop Docker services"
	@echo "  setup       - Full setup (Docker + migrate + seed)"
	@echo "  clean       - Clean up everything"
	@echo "  help        - Show this help"
