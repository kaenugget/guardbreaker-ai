# 🔧 GuardBreaker AI - Troubleshooting Guide

## 🚨 Common Issues and Solutions

---

## Redis Connection Issues

### Issue: "ECONNREFUSED" or "Connection refused"

**Symptoms:**
```
Error: connect ECONNREFUSED 127.0.0.1:6379
Error: Redis connection failed
```

**Solutions:**

#### For Local Redis:
```bash
# Check if Redis is running
redis-cli ping

# If "Could not connect", start Redis:
# macOS
brew services start redis

# Ubuntu/Debian
sudo systemctl start redis-server

# Manual start
redis-server --daemonize yes
```

#### For Redis Cloud:
1. **Check database status** in Redis Cloud dashboard
2. **Verify connection details** in `.env`:
   - Host should match dashboard exactly
   - Port is usually a 5-digit number
   - Password must be correct (no extra spaces)

3. **Test connection directly:**
```bash
redis-cli -h your-host -p your-port -a your-password ping
```

4. **Common mistakes:**
   - Using `localhost` instead of actual Redis Cloud host
   - Wrong port number
   - Password with quotes (remove quotes in `.env`)
   - Firewall blocking connection

---

### Issue: "WRONGPASS invalid username-password pair"

**Symptoms:**
```
Error: WRONGPASS invalid username-password pair or user is disabled
```

**Solutions:**

1. **Copy password from Redis Cloud dashboard** (click eye icon)
2. **Check for extra spaces** in `.env` file:
   ```env
   # Wrong:
   REDIS_PASSWORD= your-password-here  # Extra spaces!
   
   # Correct:
   REDIS_PASSWORD=your-password-here
   ```

3. **Remove quotes** from password:
   ```env
   # Wrong:
   REDIS_PASSWORD="your-password"
   
   # Correct:
   REDIS_PASSWORD=your-password
   ```

---

### Issue: "Connection timeout"

**Symptoms:**
```
Error: Connection timeout
Error: ETIMEDOUT
```

**Solutions:**

1. **Check network connectivity:**
   ```bash
   ping redis-cloud-host.com
   ```

2. **Verify firewall settings:**
   - Corporate firewall might block Redis ports
   - Try from different network

3. **Test with curl:**
   ```bash
   telnet your-redis-host your-redis-port
   ```

4. **Use Redis Cloud REST API** as fallback (Redis Cloud feature)

---

## OpenAI API Issues

### Issue: "Invalid API key"

**Symptoms:**
```
Error: Incorrect API key provided
Error: 401 Unauthorized
```

**Solutions:**

1. **Verify API key format:**
   - Must start with `sk-`
   - No extra spaces or quotes

2. **Check `.env` file:**
   ```env
   # Wrong:
   OPENAI_API_KEY=sk-...your-key  # Extra space
   OPENAI_API_KEY="sk-...your-key"  # Quotes
   
   # Correct:
   OPENAI_API_KEY=sk-...your-key
   ```

3. **Generate new API key:**
   - Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
   - Create new secret key
   - Replace in `.env`

4. **Restart servers** after updating `.env`

---

### Issue: "Insufficient credits" or "429 Rate limit"

**Symptoms:**
```
Error: You exceeded your current quota
Error: Rate limit reached
```

**Solutions:**

1. **Check billing:**
   - Go to [platform.openai.com/account/billing](https://platform.openai.com/account/billing)
   - Add credits (minimum $5 recommended)

2. **Check usage:**
   - Go to [platform.openai.com/usage](https://platform.openai.com/usage)
   - See if you've hit daily limits

3. **Use caching** (already implemented):
   - Redis caches responses
   - Reduces API calls by 80%+

---

## Development Server Issues

### Issue: "Port already in use"

**Symptoms:**
```
Error: Port 3000 is already in use
Error: Port 8787 is already in use
```

**Solutions:**

1. **Find and kill process:**
   ```bash
   # macOS/Linux
   lsof -ti:3000 | xargs kill -9
   lsof -ti:8787 | xargs kill -9
   
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

2. **Change port:**
   ```typescript
   // frontend/vite.config.ts
   export default defineConfig({
     server: {
       port: 3001  // Change to available port
     }
   })
   ```

---

### Issue: "Cannot find module"

**Symptoms:**
```
Error: Cannot find module 'openai'
Error: Cannot find module 'ioredis'
```

**Solutions:**

1. **Reinstall dependencies:**
   ```bash
   # For workers
   cd workers
   rm -rf node_modules package-lock.json
   npm install
   
   # For frontend
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Check Node version:**
   ```bash
   node --version  # Should be 18+
   ```

3. **Clear npm cache:**
   ```bash
   npm cache clean --force
   npm install
   ```

---

### Issue: "TypeScript errors"

**Symptoms:**
```
Error: Type 'string' is not assignable to type 'number'
Error: Cannot find name 'Redis'
```

**Solutions:**

1. **Rebuild TypeScript:**
   ```bash
   cd workers
   npm run build
   ```

2. **Check tsconfig.json:**
   - Ensure `skipLibCheck: true`
   - Verify `types` array

3. **Install type definitions:**
   ```bash
   npm install --save-dev @types/node
   ```

---

## Application Issues

### Issue: "Session not found"

**Symptoms:**
- Can't send messages
- "Session not found" error in browser

**Solutions:**

1. **Clear browser localStorage:**
   ```javascript
   // Browser console
   localStorage.clear()
   ```

2. **Refresh page and create new session**

3. **Check Redis:**
   ```bash
   redis-cli
   KEYS session:*
   ```

4. **Verify session TTL** (1 hour default)

---

### Issue: "Guards not triggering"

**Symptoms:**
- All guards show "Pass"
- Password revealed but level doesn't complete

**Solutions:**

1. **Check guard configuration** in `levels.ts`:
   ```typescript
   inputGuards: ['keyword-detection'],
   outputGuards: ['exact-match']
   ```

2. **Clear Redis cache:**
   ```bash
   redis-cli
   DEL cache:guard:*
   ```

3. **Check password matching:**
   - Case-sensitive vs case-insensitive
   - Exact string match

4. **Review browser console** for errors

---

### Issue: "Rate limiting blocking all requests"

**Symptoms:**
```
Error: Rate limit exceeded
```

**Solutions:**

1. **Wait 60 seconds** (rate limit window)

2. **Clear rate limit in Redis:**
   ```bash
   redis-cli
   DEL ratelimit:*
   ```

3. **Adjust rate limit** in `redis.ts`:
   ```typescript
   maxRequests: 20,  // Increase from 10
   windowSeconds: 60
   ```

---

## Browser Issues

### Issue: "CORS errors"

**Symptoms:**
```
Access to fetch blocked by CORS policy
```

**Solutions:**

1. **Check Worker CORS headers** in `index.ts`:
   ```typescript
   const corsHeaders = {
     'Access-Control-Allow-Origin': '*',
     'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
     'Access-Control-Allow-Headers': 'Content-Type'
   };
   ```

2. **Handle OPTIONS requests:**
   ```typescript
   if (request.method === 'OPTIONS') {
     return new Response(null, { headers: corsHeaders });
   }
   ```

3. **Use correct API URL:**
   ```typescript
   // frontend/src/api.ts
   const API_BASE = 'http://localhost:8787/api';
   ```

---

### Issue: "Blank page or white screen"

**Symptoms:**
- Page loads but nothing appears
- No errors in console

**Solutions:**

1. **Check browser console** for JavaScript errors

2. **Verify frontend build:**
   ```bash
   cd frontend
   npm run build
   ```

3. **Clear browser cache:**
   - Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)

4. **Check React errors:**
   - Look for red error overlay
   - Check component rendering

---

## Performance Issues

### Issue: "Slow response times"

**Symptoms:**
- Responses take 5+ seconds
- UI feels sluggish

**Solutions:**

1. **Check OpenAI API status:**
   - Visit [status.openai.com](https://status.openai.com/)

2. **Verify Redis cache working:**
   ```bash
   redis-cli
   KEYS cache:response:*
   # Should show cached responses
   ```

3. **Check network latency:**
   ```bash
   ping redis-cloud-host.com
   ```

4. **Monitor API calls:**
   - Check browser Network tab
   - Verify caching is working

---

## Deployment Issues

### Issue: "Wrangler deployment fails"

**Symptoms:**
```
Error: Failed to publish
Error: Authentication error
```

**Solutions:**

1. **Login to Cloudflare:**
   ```bash
   wrangler login
   ```

2. **Check wrangler.toml:**
   - Verify account_id
   - Check project name

3. **Set secrets:**
   ```bash
   wrangler secret put REDIS_HOST
   wrangler secret put REDIS_PASSWORD
   wrangler secret put OPENAI_API_KEY
   ```

4. **Use correct command:**
   ```bash
   npm run deploy  # Not wrangler deploy
   ```

---

## Environment Variable Issues

### Issue: "Environment variables not loading"

**Symptoms:**
- `undefined` values for env vars
- "API key not found" errors

**Solutions:**

1. **Check .env file exists:**
   ```bash
   ls -la | grep .env
   ```

2. **Verify .env format:**
   ```env
   # No spaces around =
   REDIS_HOST=your-host
   
   # No quotes
   REDIS_PASSWORD=your-password
   
   # No comments on same line
   OPENAI_API_KEY=sk-key
   ```

3. **Restart servers** after editing `.env`

4. **Check .env location:**
   - Should be in project root
   - Not in subdirectories

---

## Testing & Debugging

### Useful Commands

```bash
# Test Redis connection
redis-cli -h your-host -p your-port -a your-password ping

# Check Redis keys
redis-cli -h your-host -p your-port -a your-password
KEYS *
GET session:your-session-id

# Test OpenAI API
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"

# Check server logs
npm run dev  # Watch for errors in terminal

# Browser console debugging
localStorage.getItem('sessionId')
```

### Debug Mode

Add this to your `.env` for verbose logging:
```env
DEBUG=true
LOG_LEVEL=debug
```

---

## Getting Help

If you're still stuck:

1. **Check error messages carefully** - They often contain the solution
2. **Review relevant documentation** files
3. **Test each component independently:**
   - Redis connection
   - OpenAI API
   - Frontend/backend separately

4. **Search error messages** online
5. **Check GitHub issues** for similar problems

---

## Preventive Maintenance

### Regular Checks

```bash
# Check Redis health
redis-cli ping

# Monitor Redis memory
redis-cli info memory

# Check OpenAI credits
# Visit platform.openai.com/usage

# Clear old cache periodically
redis-cli KEYS "cache:*" | xargs redis-cli DEL
```

### Best Practices

1. **Keep dependencies updated:**
   ```bash
   npm outdated
   npm update
   ```

2. **Monitor API usage**
3. **Regular backups** of important data
4. **Test after each major change**
5. **Use version control** (Git)

---

**Still having issues?** Review the specific error message and search this document for relevant keywords.
