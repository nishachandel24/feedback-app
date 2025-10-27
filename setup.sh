#!/bin/bash

echo "Student Feedback Manager - Docker Setup Script"
echo "=============================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

echo "✅ Docker is installed"

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

echo "✅ Docker Compose is installed"

# Check if Docker daemon is running
if ! docker info &> /dev/null; then
    echo "❌ Docker daemon is not running. Please start Docker."
    exit 1
fi

echo "✅ Docker daemon is running"

echo ""
echo "🚀 Building and starting containers..."
echo "This may take a few minutes on first run..."

# Build and start all containers
if docker-compose up --build -d; then
    echo ""
    echo "✅ All containers started successfully!"
    echo ""
    echo "🌐 Access your application:"
    echo "  • Frontend: http://localhost"
    echo "  • Backend API: http://localhost:5000"
    echo "  • Reverse Proxy: http://localhost:8080"
    echo "  • MongoDB: localhost:27017"
    echo ""
    echo "📊 Container Status:"
    docker-compose ps
    echo ""
    echo "📋 Useful Commands:"
    echo "  • View logs: docker-compose logs -f [service]"
    echo "  • Stop containers: docker-compose down"
    echo "  • Restart: docker-compose restart"
    echo "  • Remove all: docker-compose down -v"
    echo ""
    echo "🔍 Health checks will run automatically."
    echo "Wait a moment for all services to be fully ready."
else
    echo "❌ Failed to start containers. Check the logs:"
    echo "docker-compose logs"
    exit 1
fi