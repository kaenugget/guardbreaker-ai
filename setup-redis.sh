#!/bin/bash

echo "🚀 GuardBreaker AI - Redis Setup Script"
echo "======================================"
echo ""

# Check if Redis is already installed
if command -v redis-server &> /dev/null; then
    echo "✅ Redis is already installed"
    redis-server --version
else
    echo "📦 Installing Redis..."
    
    # Detect OS and install Redis
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        if command -v brew &> /dev/null; then
            brew install redis
        else
            echo "❌ Homebrew not found. Please install Redis manually:"
            echo "   Visit: https://redis.io/download"
            exit 1
        fi
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        if command -v apt-get &> /dev/null; then
            sudo apt-get update
            sudo apt-get install -y redis-server
        elif command -v yum &> /dev/null; then
            sudo yum install -y redis
        else
            echo "❌ Package manager not found. Please install Redis manually:"
            echo "   Visit: https://redis.io/download"
            exit 1
        fi
    else
        echo "❌ Unsupported OS. Please install Redis manually:"
        echo "   Visit: https://redis.io/download"
        exit 1
    fi
fi

echo ""
echo "🔧 Starting Redis server..."

# Start Redis server in background
redis-server --daemonize yes --port 6379

# Wait a moment for Redis to start
sleep 2

# Test Redis connection
if redis-cli ping | grep -q "PONG"; then
    echo "✅ Redis is running successfully!"
    echo ""
    echo "📋 Redis Connection Details:"
    echo "   Host: localhost"
    echo "   Port: 6379"
    echo "   Password: (none)"
    echo ""
    echo "🔑 Environment Variables for .env:"
    echo "   REDIS_HOST=localhost"
    echo "   REDIS_PORT=6379"
    echo "   REDIS_PASSWORD="
    echo ""
    echo "🎯 Next Steps:"
    echo "   1. Create a .env file with the Redis connection details above"
    echo "   2. Add your OPENAI_API_KEY to the .env file"
    echo "   3. Run: npm install && cd workers && npm install"
    echo "   4. Run: npm run dev"
else
    echo "❌ Failed to start Redis. Please check the error messages above."
    exit 1
fi
