# Student Feedback Manager - Dockerized

A full-stack web application for collecting and managing student feedback using Node.js, Express.js, MongoDB, and vanilla JavaScript, now fully containerized with Docker.

## 🐳 Docker Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │    MongoDB      │
│   (Nginx)       │◄──►│   (Node.js)     │◄──►│   (Database)    │
│   Port: 80      │    │   Port: 5000    │    │   Port: 27017   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │  Nginx Proxy    │
                    │  Port: 8080     │
                    └─────────────────┘
```

## 🚀 Quick Start with Docker

### Prerequisites
- Docker Engine 20.10+
- Docker Compose 1.28+

### Option 1: Automated Setup (Recommended)
```bash
# Clone/navigate to project directory
cd studentfeedback

# Run the setup script
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Docker Commands
```bash
# Build and start all containers
docker-compose up --build -d

# Check container status
docker-compose ps

# View logs
docker-compose logs -f
```

## 📁 Project Structure (Dockerized)

```
studentfeedback/
├── docker-compose.yml           # Main orchestration file
├── nginx-proxy.conf            # Reverse proxy configuration
├── setup.sh                   # Automated setup script
├── README.md                   # This file
├── backend/
│   ├── Dockerfile             # Backend container definition
│   ├── .dockerignore          # Docker build exclusions
│   ├── healthcheck.js         # Container health monitoring
│   ├── server.js              # Express server
│   ├── package.json           # Dependencies
│   └── models/
│       └── Feedback.js        # Mongoose model
├── frontend/
│   ├── Dockerfile             # Frontend container definition
│   ├── nginx.conf             # Nginx web server config
│   ├── index.html             # Feedback form
│   └── feedback.html          # Feedback display
└── mongodb-init/
    └── 01-init.js             # Database initialization
```

## 🌐 Access Points

After running `./setup.sh` or `docker-compose up -d`:

- **Main Application**: http://localhost
- **Backend API**: http://localhost:5000
- **Reverse Proxy**: http://localhost:8080
- **MongoDB**: localhost:27017

## 🔧 Docker Services

### 📦 MongoDB Container
- **Image**: mongo:7.0
- **Port**: 27017
- **Credentials**: 
  - Root: admin/password123
  - App User: feedbackapp/feedbackpass123
- **Features**:
  - Data persistence with named volumes
  - Health checks
  - Database initialization with sample data
  - Collection validation rules

### 🔙 Backend Container  
- **Base**: node:18-alpine
- **Port**: 5000
- **Features**:
  - Production-optimized build
  - Health monitoring
  - Auto-restart policies
  - Non-root user execution
  - Environment-based configuration

### 🎨 Frontend Container
- **Base**: nginx:alpine
- **Port**: 80
- **Features**:
  - Optimized static file serving
  - Gzip compression
  - Security headers
  - Health check endpoint
  - Cache control for assets

### 🔄 Nginx Proxy Container
- **Base**: nginx:alpine
- **Port**: 8080
- **Purpose**: Production-like reverse proxy setup
- **Routes**:
  - `/` → Frontend
  - `/api/*` → Backend
  - `/feedback` → Backend

## 📋 Docker Commands Reference

### Basic Operations
```bash
# Start all services
docker-compose up -d

# Start with rebuild
docker-compose up --build -d

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Restart specific service
docker-compose restart backend

# View logs (all services)
docker-compose logs -f

# View logs (specific service)
docker-compose logs -f backend
```

### Development Commands
```bash
# Build specific service
docker-compose build backend

# Run command in container
docker-compose exec backend npm install

# Access container shell
docker-compose exec backend sh
docker-compose exec mongodb mongosh

# Scale services (if needed)
docker-compose up -d --scale backend=2
```

### Monitoring & Debugging
```bash
# Check container status
docker-compose ps

# View resource usage
docker stats

# Inspect container
docker inspect studentfeedback-backend

# View container processes
docker-compose top

# Check health status
docker-compose ps --format "table {{.Name}}\t{{.Status}}\t{{.Ports}}"
```

## 🏥 Health Checks

All containers include comprehensive health monitoring:

- **MongoDB**: Database ping test
- **Backend**: HTTP endpoint verification
- **Frontend**: Nginx status check
- **Intervals**: 30s with proper timeout/retry logic

## 💾 Data Persistence

- **MongoDB Data**: Stored in named Docker volume `mongodb_data`
- **Automatic Backup**: Data persists across container restarts
- **Sample Data**: Automatically loaded on first startup

## 🔒 Security Features

### Container Security
- Non-root user execution
- Minimal base images (Alpine Linux)
- Security headers in Nginx
- Network isolation
- Health monitoring

### Application Security
- Input validation (client & server)
- XSS protection
- CORS configuration
- MongoDB authentication
- Environment variable management

## 🌍 Environment Configuration

### Production Deployment
```bash
# Set production environment
export NODE_ENV=production

# Use custom MongoDB URI
export MONGODB_URI=mongodb://your-mongo-host:27017/studentfeedback

# Start with production config
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### Development Mode
```bash
# Enable development features
export NODE_ENV=development

# Mount source code for live reloading
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

## 📊 Monitoring & Logs

### Log Management
```bash
# Tail all logs
docker-compose logs -f

# Specific service logs
docker-compose logs -f backend mongodb

# Export logs
docker-compose logs > app-logs.txt

# Log rotation (prevent disk full)
docker-compose logs --tail=100 -f
```

### Performance Monitoring
```bash
# Container resource usage
docker stats --format "table {{.Container}}\t{{.CPUPerc}}\t{{.MemUsage}}"

# Network traffic
docker network ls
docker network inspect studentfeedback_feedback-network
```

## 🔧 Troubleshooting

### Common Issues

**1. Port Already in Use**
```bash
# Check what's using the port
sudo lsof -i :80
sudo lsof -i :5000

# Use different ports
PORT=3000 docker-compose up -d
```

**2. MongoDB Connection Issues**
```bash
# Check MongoDB logs
docker-compose logs mongodb

# Verify network connectivity
docker-compose exec backend ping mongodb

# Reset MongoDB data
docker-compose down -v
docker-compose up -d
```

**3. Build Failures**
```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check Docker space
docker system df
```

**4. Container Won't Start**
```bash
# Check container logs
docker-compose logs [service-name]

# Check health status
docker-compose ps

# Restart specific service
docker-compose restart [service-name]
```

### Debug Mode
```bash
# Run containers in foreground
docker-compose up

# Access container shell
docker-compose exec backend sh

# Check service connectivity
docker-compose exec frontend wget -qO- http://backend:5000/
```

## 🚀 Production Deployment

### Docker Swarm
```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml feedback-app
```

### Kubernetes
```bash
# Convert to Kubernetes manifests
kompose convert

# Apply to cluster
kubectl apply -f .
```

## 📈 Scaling

### Horizontal Scaling
```bash
# Scale backend instances
docker-compose up -d --scale backend=3

# Load balance with nginx
# (nginx-proxy.conf already configured for multiple backends)
```

### Resource Limits
Add to docker-compose.yml:
```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

## 📚 API Documentation

### Docker Health Endpoints
- `GET /health` - Frontend health check
- `GET /` - Backend health check
- MongoDB ping via internal health check

### Application Endpoints
- `POST /feedback` - Submit feedback
- `GET /feedback` - Retrieve all feedback

## 🔄 Updates & Maintenance

### Updating the Application
```bash
# Pull latest changes
git pull

# Rebuild and restart
docker-compose down
docker-compose up --build -d
```

### Database Backup
```bash
# Backup MongoDB
docker-compose exec mongodb mongodump --out /data/backup

# Restore MongoDB
docker-compose exec mongodb mongorestore /data/backup
```

## 🎯 Performance Tips

1. **Use multi-stage builds** for smaller images
2. **Enable Docker BuildKit** for faster builds
3. **Use .dockerignore** to exclude unnecessary files
4. **Implement proper health checks** for reliability
5. **Use Alpine images** for minimal footprint

## 📝 License

This project is open source and available under the MIT License.