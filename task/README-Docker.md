# Docker Setup Guide

This guide explains how to run the Automation Demo application using Docker.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

## Quick Start

### Production Mode

1. **Build and start all services:**
   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - API: http://localhost:3000
   - Swagger Documentation: http://localhost:3000/api

3. **Seed the database with sample data:**
   ```bash
   curl -X POST http://localhost:3000/demo/seed
   ```

4. **Stop the services:**
   ```bash
   docker-compose down
   ```

### Development Mode

1. **Start development environment:**
   ```bash
   docker-compose -f docker-compose.dev.yml up --build
   ```

2. **Features in development mode:**
   - Hot reload enabled
   - Source code mounted as volume
   - Debug port exposed (9229)

## Services

### SQL Server Database
- **Image:** Microsoft SQL Server 2019 Express
- **Port:** 1433
- **Username:** sa
- **Password:** YourPassword123!
- **Database:** automation_demo

### NestJS Application
- **Port:** 3000
- **Debug Port:** 9229 (dev mode only)

## Available Commands

```bash
# Start in production mode
docker-compose up

# Start in development mode
docker-compose -f docker-compose.dev.yml up

# Build and start
docker-compose up --build

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View logs
docker-compose logs -f app
docker-compose logs -f sqlserver

# Execute commands in running container
docker-compose exec app npm run test
docker-compose exec sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P YourPassword123!
```

## Environment Variables

The application uses these environment variables (configured in docker-compose.yml):

- `DB_HOST=sqlserver`
- `DB_PORT=1433`
- `DB_USERNAME=sa`
- `DB_PASSWORD=YourPassword123!`
- `DB_DATABASE=automation_demo`

## Data Persistence

Database data is persisted in Docker volumes:
- Production: `sqlserver_data`
- Development: `sqlserver_dev_data`

## API Endpoints

Once running, you can access these CRUD endpoints:

### Customers
- `GET /customers` - List all customers
- `POST /customers` - Create customer
- `GET /customers/:id` - Get customer details
- `PATCH /customers/:id` - Update customer
- `DELETE /customers/:id` - Delete customer

### Orders
- `GET /orders` - List all orders
- `POST /orders` - Create order
- `GET /orders/:id` - Get order details
- `PATCH /orders/:id` - Update order
- `DELETE /orders/:id` - Delete order

### Tasks
- `GET /tasks` - List all tasks
- `POST /tasks` - Create task
- `GET /tasks/:id` - Get task details
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

### Task Types
- `GET /task-types` - List all task types
- `POST /task-types` - Create task type
- `GET /task-types/:id` - Get task type details
- `PATCH /task-types/:id` - Update task type
- `DELETE /task-types/:id` - Delete task type
- `GET /task-types/:id/stats` - Get task type statistics

### Demo & Seed Data
- `POST /demo/seed` - Populate database with sample data
- `GET /demo/stats` - Get database statistics
- `GET /demo/customers` - List demo customers
- `GET /demo/orders` - List demo orders
- `GET /demo/tasks` - List demo tasks
- `GET /demo/task-types` - List demo task types

## Troubleshooting

### Database Connection Issues
If the app can't connect to the database:
1. Check if SQL Server container is healthy: `docker-compose ps`
2. Wait for SQL Server to fully start (can take 30-60 seconds)
3. Check logs: `docker-compose logs sqlserver`

### Port Conflicts
If port 3000 or 1433 is already in use:
1. Stop services using those ports
2. Or modify ports in docker-compose.yml

### Container Build Issues
If build fails:
1. Clear Docker cache: `docker system prune -a`
2. Remove existing images: `docker-compose down --rmi all`
3. Rebuild: `docker-compose up --build`

## Development

For development with code changes:
1. Use development mode: `docker-compose -f docker-compose.dev.yml up`
2. Code changes will automatically reload the application
3. Database schema changes will be applied automatically (synchronize: true)

## Sample Data

The application includes a comprehensive seed system that creates realistic sample data:

### Seed Database
```bash
# Populate with sample data
curl -X POST http://localhost:3000/demo/seed

# Check what was created
curl http://localhost:3000/demo/stats
```

### Sample Data Includes:
- **10 Task Types**: Welcome Task, Follow-up Call, Email Campaign, Order Processing, etc.
- **15 Customers**: Realistic names and email addresses
- **25 Orders**: Random amounts ($50-$2050) with various statuses
- **40 Tasks**: Different priorities, statuses, and realistic descriptions

### Quick Data Examples:
```bash
# View all customers
curl http://localhost:3000/customers | jq

# View all task types
curl http://localhost:3000/task-types | jq

# View tasks with relationships
curl http://localhost:3000/tasks | jq

# Get statistics
curl http://localhost:3000/demo/stats
```

The seed data demonstrates real-world relationships between customers, orders, tasks, and task types.