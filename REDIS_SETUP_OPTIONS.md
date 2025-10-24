# 🚀 Redis Setup Options for GuardBreaker AI

## Option 1: Redis Cloud (Recommended for Hackathon)

### Quick Setup (5 minutes):
1. Go to [Redis Cloud](https://redis.com/try-free/)
2. Sign up → Create free database (30MB)
3. Copy connection details:
   - Host: `redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com`
   - Port: `12345`
   - Password: `your-password`

### Environment Variables:
```env
REDIS_HOST=redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com
REDIS_PORT=12345
REDIS_PASSWORD=your-password
OPENAI_API_KEY=sk-your-openai-api-key-here
ENVIRONMENT=development
```

## Option 2: Local Redis (For Development)

### Quick Setup:
```bash
# Run the setup script
./setup-local-redis.sh

# Or manually:
brew install redis          # macOS
sudo apt-get install redis-server  # Ubuntu
redis-server --daemonize yes
```

### Environment Variables:
```env
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
OPENAI_API_KEY=sk-your-openai-api-key-here
ENVIRONMENT=development
```

## 🎯 Why Redis Cloud for Hackathon?

✅ **Free Tier**: 30MB Redis Stack database  
✅ **Redis Stack**: Vector search, streams, timeseries built-in  
✅ **Global Edge**: Multiple regions for performance  
✅ **Official Support**: Backed by Redis team  
✅ **No Setup**: Managed service, ready in 5 minutes  
✅ **Hackathon Ready**: Perfect for demos and presentations  

## 🚀 Next Steps:

1. **Choose your Redis option** (Cloud recommended)
2. **Update .env file** with connection details
3. **Install dependencies**: `cd workers && npm install`
4. **Test locally**: `npm run dev`
5. **Deploy**: `./deploy.sh`

## 🔧 Troubleshooting:

- **Connection issues**: Check host, port, password
- **Redis Stack features**: Make sure you're using Redis Cloud (includes Stack)
- **Local Redis**: Run `redis-cli ping` to test connection
- **Cloudflare Workers**: Redis Cloud works better than local Redis for production
