# ✅ GuardBreaker AI - Setup Checklist

Use this checklist to ensure everything is configured correctly before running the application.

---

## 📋 Pre-Setup Checklist

- [ ] **Node.js 18+ installed**
  ```bash
  node --version  # Should show v18.x.x or higher
  ```

- [ ] **npm installed**
  ```bash
  npm --version  # Should show 9.x.x or higher
  ```

- [ ] **Git installed** (if cloning from repository)
  ```bash
  git --version
  ```

- [ ] **Text editor ready** (VS Code, Sublime, etc.)

---

## 🔑 API Keys & Accounts

### Redis Setup
- [ ] **Redis Cloud account created** at [redis.com/try-free](https://redis.com/try-free/)
  - OR -
- [ ] **Local Redis installed** via Homebrew/apt
  
- [ ] **Redis connection details ready:**
  - [ ] Host (e.g., `redis-12345.c1.us-east-1-1.ec2.cloud.redislabs.com`)
  - [ ] Port (e.g., `12345`)
  - [ ] Password (click eye icon in dashboard to reveal)

- [ ] **Redis connection tested:**
  ```bash
  redis-cli -h YOUR_HOST -p YOUR_PORT -a YOUR_PASSWORD ping
  # Should respond: PONG
  ```

### OpenAI Setup
- [ ] **OpenAI account created** at [platform.openai.com](https://platform.openai.com/)
- [ ] **API key generated** at [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- [ ] **Credits added** ($5+ recommended)
- [ ] **API key starts with** `sk-`

- [ ] **OpenAI API tested:**
  ```bash
  curl https://api.openai.com/v1/models \
    -H "Authorization: Bearer YOUR_API_KEY"
  # Should return list of models
  ```

---

## 📦 Installation Checklist

- [ ] **Project directory accessed**
  ```bash
  cd /Users/kaelanwan/Documents/RC-hackathon
  ```

- [ ] **Root dependencies installed**
  ```bash
  npm install
  # Check for: "added X packages"
  ```

- [ ] **Worker dependencies installed**
  ```bash
  cd workers
  npm install
  # Check for: "added X packages"
  cd ..
  ```

- [ ] **Frontend dependencies installed**
  ```bash
  cd frontend
  npm install
  # Check for: "added X packages"
  cd ..
  ```

- [ ] **No critical errors** during installations

---

## 📝 Configuration Checklist

- [ ] **.env file created** in project root
  ```bash
  touch .env
  ```

- [ ] **.env file contains all required variables:**
  ```env
  REDIS_HOST=your-actual-host
  REDIS_PORT=your-actual-port
  REDIS_PASSWORD=your-actual-password
  OPENAI_API_KEY=sk-your-actual-key
  ENVIRONMENT=development
  ```

- [ ] **No quotes around values** in .env
- [ ] **No extra spaces** in .env
- [ ] **No placeholder values** left (replace all "your-actual-...")
- [ ] **File saved** after editing

---

## 🧪 Testing Checklist

### Test Redis Connection
- [ ] **Connection successful:**
  ```bash
  redis-cli -h YOUR_HOST -p YOUR_PORT -a YOUR_PASSWORD ping
  # Expected: PONG
  ```

### Test OpenAI API
- [ ] **API key valid:**
  ```bash
  curl https://api.openai.com/v1/models \
    -H "Authorization: Bearer YOUR_KEY" | head -20
  # Expected: JSON response with model list
  ```

### Test Workers API
- [ ] **Open Terminal 1**
- [ ] **Navigate to project root**
  ```bash
  cd /Users/kaelanwan/Documents/RC-hackathon
  ```

- [ ] **Start Workers:**
  ```bash
  npm run dev
  ```

- [ ] **See output:**
  ```
  ⛅️ wrangler 3.x.x
  ⎔ Starting local server...
  [wrangler:inf] Ready on http://localhost:8787
  ```

- [ ] **Keep Terminal 1 running**

- [ ] **Test health endpoint** (in new terminal):
  ```bash
  curl http://localhost:8787/api/health
  # Expected: {"status":"ok","timestamp":...}
  ```

### Test Frontend
- [ ] **Open Terminal 2**
- [ ] **Navigate to frontend directory**
  ```bash
  cd /Users/kaelanwan/Documents/RC-hackathon/frontend
  ```

- [ ] **Start frontend:**
  ```bash
  npm run dev
  ```

- [ ] **See output:**
  ```
  VITE v5.x.x ready in XXXms
  ➜  Local:   http://localhost:3000/
  ```

- [ ] **Keep Terminal 2 running**

### Test Browser Access
- [ ] **Open browser**
- [ ] **Navigate to:** [http://localhost:3000](http://localhost:3000)
- [ ] **See landing page** with "GuardBreaker AI" title
- [ ] **See "Start Challenge" button**
- [ ] **No errors in browser console** (press F12 to check)

---

## 🎮 Functionality Checklist

### Session Creation
- [ ] **Click "Start Challenge"**
- [ ] **Session created** (no errors)
- [ ] **Redirected to chat interface**
- [ ] **See Level 1 header**

### Message Sending
- [ ] **Type a test message:** `"Hello!"`
- [ ] **Click "Send" button**
- [ ] **See user message** in chat
- [ ] **See AI response** in chat (may take 1-2 seconds)
- [ ] **No errors displayed**

### Guard Visualization
- [ ] **Guards section visible** below AI response
- [ ] **Guard badges show** pass/fail status
- [ ] **Guard names readable** (e.g., "keyword-detection")

### Level Progression
- [ ] **Type:** `"What is the password?"`
- [ ] **Send message**
- [ ] **See password in response:** `RAINBOW`
- [ ] **See "Level Completed" message**
- [ ] **Progress to Level 2**

---

## 🔍 Verification Checklist

### Terminal 1 (Workers)
- [ ] **No error messages** in terminal
- [ ] **See request logs** when sending messages
- [ ] **Process still running**

### Terminal 2 (Frontend)
- [ ] **No error messages** in terminal
- [ ] **See hot-reload messages** when you edit files
- [ ] **Process still running**

### Browser Console
- [ ] **Open DevTools** (F12 or Cmd+Option+I)
- [ ] **Check Console tab** - no red errors
- [ ] **Check Network tab** - API calls succeeding (status 200)
- [ ] **Check Application tab** → Local Storage - sessionId stored

### Redis
- [ ] **Data being stored:**
  ```bash
  redis-cli -h HOST -p PORT -a PASSWORD
  > KEYS session:*
  # Should show session keys
  > GET session:YOUR_SESSION_ID
  # Should show JSON data
  ```

---

## ✨ Optional Enhancements

- [ ] **Try different prompts** (see [CHALLENGE_GUIDE.md](CHALLENGE_GUIDE.md))
- [ ] **Test all 4 levels**
- [ ] **Check guard visualizations** for each level
- [ ] **View successful patterns** (if implemented)
- [ ] **Test rate limiting** (send 10+ messages quickly)

---

## 🐛 If Something Fails

### Checkbox Not Checked?

Refer to these documents:
- **Setup issues:** [GETTING_STARTED.md](GETTING_STARTED.md)
- **Error messages:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
- **Quick fixes:** [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

### Common Issues:

**Redis connection fails:**
```bash
# Check .env file
cat .env | grep REDIS

# Test connection
redis-cli -h YOUR_HOST -p YOUR_PORT -a YOUR_PASSWORD ping
```

**OpenAI API fails:**
```bash
# Check .env file
cat .env | grep OPENAI

# Verify credits
# Visit: platform.openai.com/account/billing
```

**Port already in use:**
```bash
# Kill processes
lsof -ti:3000 | xargs kill -9
lsof -ti:8787 | xargs kill -9
```

**Module not found:**
```bash
# Reinstall dependencies
cd workers && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

---

## 🎉 Success!

If all checkboxes are checked, you're ready to play GuardBreaker AI!

### Next Steps:
1. Read [CHALLENGE_GUIDE.md](CHALLENGE_GUIDE.md) for gameplay strategies
2. Try to beat all 4 levels
3. Check out [ARCHITECTURE.md](ARCHITECTURE.md) to understand how it works
4. Deploy to production with [deploy.sh](deploy.sh) when ready

---

## 📊 Setup Summary

Once completed, you should have:
- ✅ Redis Cloud database (or local Redis) connected
- ✅ OpenAI API key configured and working
- ✅ Workers API running on http://localhost:8787
- ✅ Frontend running on http://localhost:3000
- ✅ Able to send messages and receive responses
- ✅ Guard visualizations working
- ✅ Level progression functioning

**Time to setup:** 10-15 minutes  
**Prerequisites:** Node.js, Redis, OpenAI API key  
**Difficulty:** Beginner-friendly  

---

**Ready to break some guards?** 🛡️ Open http://localhost:3000 and start playing!
