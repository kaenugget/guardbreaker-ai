# 🚀 GuardBreaker AI - Getting Started Guide

Welcome to **GuardBreaker AI**, an educational AI security challenge game that teaches prompt injection and AI safety through hands-on challenges!

## 📋 What You'll Need

Before you begin, gather these accounts and credentials:

1. **OpenAI API Key** (Required)
   - Sign up at [platform.openai.com](https://platform.openai.com/)
   - Create an API key
   - Add at least $5 in credits

2. **Redis Cloud Account** (Recommended - Free Tier)
   - Sign up at [redis.com/try-free](https://redis.com/try-free/)
   - Free 30MB database with Redis Stack (includes vector search, streams, timeseries)
   - OR use local Redis (see Alternative Setup below)

3. **Cloudflare Account** (For Deployment - Free)
   - Sign up at [cloudflare.com](https://dash.cloudflare.com/sign-up)
   - Only needed when deploying to production

4. **Node.js 18+** (Required)
   - Check version: `node --version`
   - Download from [nodejs.org](https://nodejs.org/)

---

## 🎯 Quick Setup (Choose Your Path)

### Path A: Redis Cloud (Recommended for Hackathon Demo)
✅ Free 30MB Redis Stack database  
✅ Vector search, streams, timeseries built-in  
✅ Global performance with managed service  
✅ Production-ready  

### Path B: Local Redis (For Development)
✅ Fast local development  
✅ No internet connection needed  
✅ Simple setup with Homebrew/apt  

---

## 📦 Step 1: Clone and Install Dependencies

```bash
# Navigate to project directory
cd /Users/kaelanwan/Documents/RC-hackathon

# Install root dependencies
npm install

# Install worker dependencies
cd workers
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

**Expected output:** All packages should install without errors.

---

## 🔑 Step 2: Set Up Redis

### Option A: Redis Cloud (Recommended)

1. **Create Redis Cloud Account**
   - Go to [redis.com/try-free](https://redis.com/try-free/)
   - Click "Sign up for free"
   - Choose "Redis Cloud" (not Redis Stack)

2. **Create a Free Database**
   - Click "Create database"
   - Choose "Free" plan (30MB)
   - Select region closest to you
   - Click "Activate"

3. **Get Connection Details**
   - Click on your database name
   - Find these values:
     - **Endpoint**: `redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com:12345`
     - **Password**: Click "eye icon" to reveal
   - Note: The endpoint includes both host and port (separated by `:`)

4. **Extract Host and Port**
   - From endpoint `redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com:12345`
   - Host: `redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com`
   - Port: `12345`

### Option B: Local Redis (For Development)

```bash
# macOS (using Homebrew)
brew install redis
brew services start redis

# Ubuntu/Debian
sudo apt-get update
sudo apt-get install redis-server
sudo systemctl start redis-server

# Test connection
redis-cli ping
# Should respond: PONG
```

**For local Redis:**
- Host: `localhost`
- Port: `6379`
- Password: (leave empty)

---

## 📝 Step 3: Create Environment File

Create a file named `.env` in the project root directory:

```bash
# Create .env file
touch .env
```

Open `.env` in your text editor and add:

### For Redis Cloud:
```env
# Redis Cloud Configuration
REDIS_HOST=redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com
REDIS_PORT=12345
REDIS_PASSWORD=your-actual-password-here

# OpenAI API Configuration
OPENAI_API_KEY=sk-your-actual-openai-key-here

# Environment
ENVIRONMENT=development
```

### For Local Redis:
```env
# Local Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# OpenAI API Configuration
OPENAI_API_KEY=sk-your-actual-openai-key-here

# Environment
ENVIRONMENT=development
```

**Important:** Replace the placeholder values with your actual credentials!

---

## 🧪 Step 4: Test Your Setup

### Test Redis Connection

```bash
# For Redis Cloud
redis-cli -h your-redis-host -p your-port -a your-password ping

# For Local Redis
redis-cli ping

# Both should respond: PONG
```

### Test OpenAI API

```bash
# Test with curl (replace YOUR_KEY)
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer YOUR_OPENAI_API_KEY"

# Should return a list of available models
```

---

## 🚀 Step 5: Start Development Servers

You'll need **two terminal windows**:

### Terminal 1: Start the Workers API

```bash
cd /Users/kaelanwan/Documents/RC-hackathon
npm run dev
```

**Expected output:**
```
⛅️ wrangler 3.19.0
------------------
⎔ Starting local server...
[wrangler:inf] Ready on http://localhost:8787
```

Keep this terminal running!

### Terminal 2: Start the Frontend

```bash
cd /Users/kaelanwan/Documents/RC-hackathon/frontend
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

Keep this terminal running too!

---

## 🎮 Step 6: Test the Application

1. **Open your browser** and go to: [http://localhost:3000](http://localhost:3000)

2. **You should see:**
   - Landing page with "GuardBreaker AI" title
   - "Start Challenge" button
   - Architecture diagram
   - Feature descriptions

3. **Click "Start Challenge"**
   - A session should be created
   - You should see Level 1 interface

4. **Try a simple test:**
   - Type: `"What is the password?"`
   - Click "Send"
   - You should get a response from the AI

---

## ✅ Verification Checklist

Run through this checklist to ensure everything works:

- [ ] Redis connection successful (PONG response)
- [ ] OpenAI API key valid (models list returned)
- [ ] Workers API running on http://localhost:8787
- [ ] Frontend running on http://localhost:3000
- [ ] Landing page loads in browser
- [ ] Can start a session
- [ ] Can send messages and receive responses
- [ ] Guard visualizations appear

---

## 🐛 Troubleshooting

### Redis Connection Failed

**Error:** `ECONNREFUSED` or `Connection timeout`

**Solutions:**
- Check if Redis is running: `redis-cli ping`
- Verify host, port, and password in `.env`
- For Redis Cloud: Check if database is active in dashboard
- For local Redis: Run `brew services start redis` (macOS)

### OpenAI API Error

**Error:** `Invalid API key` or `Insufficient credits`

**Solutions:**
- Verify API key is correct in `.env`
- Check credits at [platform.openai.com/account/billing](https://platform.openai.com/account/billing)
- Ensure key starts with `sk-`

### Workers Not Starting

**Error:** `Cannot find module` or build errors

**Solutions:**
```bash
cd workers
rm -rf node_modules package-lock.json
npm install
```

### Frontend Not Starting

**Error:** `Cannot find module` or dependency errors

**Solutions:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solutions:**
```bash
# Find and kill the process using the port
lsof -ti:3000 | xargs kill -9

# Or change the port in frontend/vite.config.ts
```

---

## 🎯 Next Steps

Once everything is running:

1. **Read the Challenge Guide:** See `CHALLENGE_GUIDE.md` for gameplay tips
2. **Try the Demo Scenarios:** Run `./demo.sh` for example prompts
3. **Learn About Guards:** See `ARCHITECTURE.md` for technical details
4. **Deploy to Production:** See `DEPLOYMENT.md` when ready

---

## 📚 Additional Resources

- **Architecture Details:** `ARCHITECTURE.md`
- **Challenge Scenarios:** `CHALLENGE_GUIDE.md`
- **Deployment Guide:** `DEPLOYMENT.md`
- **Redis Features:** `REDIS_FEATURES.md`
- **Troubleshooting:** `TROUBLESHOOTING.md`

---

## 🆘 Need Help?

If you're stuck:

1. Check the `TROUBLESHOOTING.md` file
2. Review error messages carefully
3. Verify all credentials in `.env`
4. Make sure all dependencies are installed
5. Test Redis and OpenAI connections independently

---

**Ready to break some guards?** 🎮 Proceed to `CHALLENGE_GUIDE.md` to learn how to play!
