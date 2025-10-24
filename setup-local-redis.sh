#!/bin/bash

# Local Redis Setup Script

echo "🔧 Setting up Local Redis for Development"

# Check if Redis is installed
if ! command -v redis-server &> /dev/null; then
    echo "📦 Installing Redis..."
    
    # macOS
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install redis
    # Ubuntu/Debian
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        sudo apt-get update
        sudo apt-get install redis-server
    # Windows (WSL)
    else
        echo "Please install Redis manually for Windows"
        exit 1
    fi
fi

# Start Redis server
echo "🚀 Starting Redis server..."
redis-server --daemonize yes --port 6379

# Test connection
echo "🧪 Testing Redis connection..."
redis-cli ping

if [ $? -eq 0 ]; then
    echo "✅ Redis is running on localhost:6379"
    echo ""
    echo "📝 Update your .env file with:"
    echo "REDIS_HOST=localhost"
    echo "REDIS_PORT=6379"
    echo "REDIS_PASSWORD="
else
    echo "❌ Redis connection failed"
    exit 1
fi

echo ""
echo "🎮 Ready to run GuardBreaker AI with local Redis!"
