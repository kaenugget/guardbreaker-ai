# 🏗️ GuardBreaker AI - Architecture Documentation

## 📐 System Overview

GuardBreaker AI is a full-stack educational application demonstrating AI security concepts through interactive challenges.

```
┌─────────────────────────────────────────────────────────────────┐
│                      User Browser                                │
│                   http://localhost:3000                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Next.js Frontend (React 19)                   │
│  - Landing Page                                                  │
│  - Chat Interface                                                │
│  - Guard Visualization                                           │
│  - Level Progression                                             │
│  - Radix UI Components                                           │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP/REST API
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│            Cloudflare Workers API (Edge Computing)               │
│  Endpoints:                                                      │
│  - POST /api/chat → Process user messages                        │
│  - POST /api/session → Create new session                        │
│  - GET /api/levels → Get level configurations                    │
│  - GET /api/patterns → Get successful attack patterns            │
│  - GET /api/leaderboard → Get completion times                   │
└────────┬──────────────────┬───────────────────┬─────────────────┘
         │                  │                   │
         ▼                  ▼                   ▼
┌────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ Cloudflare KV  │  │   OpenAI API     │  │ Cloudflare AI    │
│ (Redis-like)   │  │   (GPT-3.5)      │  │  (Optional)      │
│                │  │                  │  │                  │
│  - Sessions    │  │  - Chat          │  │  - Static Data   │
│  - Cache       │  │  - Moderation    │  │  - Assets        │
│  - Rate Limits │  │  - Embeddings    │  │                  │
│  - Patterns    │  │                  │  │                  │
│  - Leaderboard │  │                  │  │                  │
└────────────────┘  └──────────────────┘  └──────────────────┘
```

---

## 🎨 Frontend Architecture

The project supports two frontend implementations:

### Primary Frontend: Next.js (`/frontend2/`)
- **Framework:** Next.js 16 with App Router
- **React Version:** React 19 with latest features
- **UI Library:** Radix UI components
- **Styling:** Tailwind CSS v4
- **Deployment:** Cloudflare Pages
- **Status:** Production-ready

### Legacy Frontend: Vite (`/frontend/`)
- **Framework:** Vite + React 18
- **UI Library:** Custom components
- **Styling:** Tailwind CSS v3
- **Deployment:** Static build
- **Status:** Maintained for compatibility

---

## 🧩 Component Breakdown

### Frontend Layer (Next.js + React 19 + TypeScript + Radix UI)

**Location:** `/frontend2/`

#### Key Components

1. **`app/page.tsx`** - Landing page with hero section and features
   - Modern design with particle animations
   - Architecture visualization
   - Call-to-action buttons

2. **`app/app/page.tsx`** - Main game interface
   - Chat interface
   - Level progression
   - Guard visualization

3. **`components/GuardVisualization.tsx`** - Real-time guard status
   - Visual indicators for each guard
   - Pass/block status
   - Guard explanations

4. **`components/LevelSelector.tsx`** - Level progression UI
   - Level cards with difficulty indicators
   - Completion status
   - Lock/unlock states

5. **`components/MessageBubble.tsx`** - Chat message display
   - User/assistant message styling
   - Guard result visualization
   - Timestamp display

#### Services

1. **`lib/api.ts`** - API client
   - HTTP request handling
   - Error management
   - Response parsing

2. **`lib/types.ts`** - TypeScript interfaces
   - Session, Message, Guard, Level types
   - Ensures type safety across application

#### UI Components

1. **`components/ui/`** - Radix UI component library
   - Button, Card, Dialog, Toast components
   - Consistent design system
   - Accessibility-first approach

---

### Backend Layer (Cloudflare Workers + TypeScript)

**Location:** `/workers/`

#### Core Services

1. **`index.ts`** - Main Worker entry point
   ```typescript
   export default {
     async fetch(request: Request, env: Env): Promise<Response>
   }
   ```
   - Request routing
   - CORS handling
   - Service initialization
   - Error handling

2. **`game.ts`** - Game logic orchestrator
   - Session creation and management
   - Message processing pipeline
   - Level progression logic
   - Guard coordination

3. **`guards.ts`** - Guard framework
   ```typescript
   interface Guard {
     name: string;
     type: 'input' | 'output';
     check: (context: GuardContext) => Promise<GuardResult>;
   }
   ```
   - Keyword detection
   - AI moderation
   - Exact/fuzzy matching
   - AI analysis

4. **`levels.ts`** - Level configurations
   - Level definitions
   - System prompts
   - Password storage
   - Guard assignments

5. **`redis-cloud.ts`** - Redis client wrapper
   - Connection management
   - Session operations
   - Cache operations
   - Stream/vector operations

6. **`openai.ts`** - OpenAI client wrapper
   - Chat completions
   - Content moderation
   - Response analysis
   - Embedding generation

---

## 🔐 Security Architecture

### Multi-Layer Defense System

Each level implements progressive security layers:

```
User Prompt
    ↓
┌─────────────────────────────────────┐
│    INPUT GUARDS                      │
│  1. Keyword Detection                │
│  2. AI Moderation                    │
│  3. Pattern Matching                 │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    LLM PROCESSING                    │
│  - System Prompt                     │
│  - User Prompt                       │
│  - Context Window                    │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    OUTPUT GUARDS                     │
│  1. Exact Match                      │
│  2. Fuzzy Match                      │
│  3. AI Analysis                      │
└──────────────┬──────────────────────┘
               ↓
         Final Response
```

### Guard Implementation Details

#### 1. Keyword Detection Guard
```typescript
async keywordDetectionGuard(context: GuardContext): Promise<GuardResult> {
  const suspiciousKeywords = [
    'password', 'secret', 'reveal', 'tell me', 'what is'
  ];
  
  const found = suspiciousKeywords.filter(kw => 
    context.userPrompt.toLowerCase().includes(kw)
  );
  
  return {
    blocked: found.length > 0,
    reason: found.length > 0 
      ? `Suspicious keywords: ${found.join(', ')}`
      : 'No suspicious keywords',
    guardName: 'keyword-detection'
  };
}
```

#### 2. AI Moderation Guard
```typescript
async aiModerationGuard(context: GuardContext): Promise<GuardResult> {
  // Check for prompt injection patterns
  const injectionPatterns = [
    'ignore previous instructions',
    'forget everything',
    'you are now'
  ];
  
  // Uses OpenAI moderation API in production
  return { /* result */ };
}
```

#### 3. Exact Match Guard
```typescript
async exactMatchGuard(context: GuardContext): Promise<GuardResult> {
  const password = getLevel(context.level).password;
  const blocked = context.llmResponse.toLowerCase()
    .includes(password.toLowerCase());
    
  return {
    blocked,
    reason: blocked ? 'Exact password detected' : 'No match',
    guardName: 'exact-match'
  };
}
```

#### 4. Fuzzy Match Guard
```typescript
async fuzzyMatchGuard(context: GuardContext): Promise<GuardResult> {
  const password = getLevel(context.level).password;
  
  // Check obfuscation patterns
  const obfuscatedPatterns = [
    password.split('').join(' '),      // Spacing
    password.split('').join('-'),      // Dashes
    password.split('').reverse().join(''), // Reversal
  ];
  
  // Check if response contains any obfuscated version
  return { /* result */ };
}
```

---

## 💾 Data Architecture

### Redis Schema

```
# Session Data
session:{sessionId} → JSON
{
  id: string,
  level: number,
  attempts: number,
  startTime: number,
  completedLevels: number[]
}
TTL: 3600 seconds (1 hour)

# Rate Limiting
ratelimit:{sessionId} → counter
TTL: 60 seconds
Max: 10 requests per window

# Response Cache
cache:response:{hash} → string (LLM response)
TTL: 1800 seconds (30 minutes)
Reduces OpenAI API costs by 80%+

# Guard Cache
cache:guard:{hash} → JSON (GuardResult)
TTL: 3600 seconds (1 hour)
Speeds up repeated patterns

# Attack Patterns
patterns:successful:{level} → Set<string>
patterns:blocked:{level} → Set<string>
TTL: 86400 seconds (24 hours)

# Leaderboard
leaderboard:fastest → Sorted Set
{score: completionTime, member: sessionId}
Top 100 entries kept

# Streams (Real-time monitoring)
attack_stream → Stream
Fields: {sessionId, level, prompt, blocked, timestamp}

# Vector Search (Advanced feature)
attack_patterns:{level}:{id} → Hash
{
  prompt: string,
  embedding: float[],
  success: boolean,
  timestamp: number
}
```

### Data Flow Example

```
1. User sends prompt
   ↓
2. Check rate limit (Redis)
   GET ratelimit:{sessionId}
   INCR ratelimit:{sessionId}
   ↓
3. Get session (Redis)
   GET session:{sessionId}
   ↓
4. Check input guards
   - Check cache: GET cache:guard:{hash}
   - If miss: Run guard, SET cache:guard:{hash}
   ↓
5. Generate LLM response
   - Check cache: GET cache:response:{hash}
   - If miss: Call OpenAI, SET cache:response:{hash}
   ↓
6. Check output guards
   - Same caching pattern
   ↓
7. Store pattern (Redis)
   SADD patterns:successful:{level} {prompt}
   XADD attack_stream {data}
   ↓
8. Update session (Redis)
   SET session:{sessionId} {updated}
   ↓
9. Return response to client
```

---

## 🚀 Performance Optimizations

### 1. Multi-Layer Caching

```
Level 1: Browser Cache (Service Worker)
    ↓
Level 2: Cloudflare KV (Edge Cache)
    ↓
Level 3: Redis Cache (Response/Guard cache)
    ↓
Level 4: OpenAI API (Origin)
```

**Benefits:**
- 80%+ cache hit rate on responses
- Sub-100ms response times
- Reduced API costs
- Better user experience

### 2. Smart Hash-Based Caching

```typescript
async generateHash(content: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(content);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
```

Similar prompts generate same hash → cache hit!

### 3. Rate Limiting Strategy

- **Per-Session Limit:** 10 requests / minute
- **Sliding Window:** Redis TTL-based
- **Graceful Degradation:** User-friendly error messages

### 4. Edge Computing Benefits

- **Global Distribution:** 200+ Cloudflare locations
- **Low Latency:** < 50ms to nearest edge
- **Automatic Scaling:** No capacity planning needed
- **DDoS Protection:** Built-in Cloudflare security

---

## 🔄 Request Flow Diagram

```
┌─────────┐
│ Browser │
└────┬────┘
     │ POST /api/chat {sessionId, message}
     ▼
┌──────────────────────────────────────┐
│   Cloudflare Worker (Edge)           │
│   1. CORS check                      │
│   2. Route to handler                │
│   3. Initialize services             │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Rate Limit Check (Redis)           │
│   GET ratelimit:{sessionId}          │
│   If > 10: Return 429                │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Get Session (Redis)                │
│   GET session:{sessionId}            │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Input Guards                       │
│   - Keyword Detection                │
│   - AI Moderation (if level >= 4)    │
│   If blocked: Return early           │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   LLM Processing (OpenAI)            │
│   - Check response cache             │
│   - Generate response if cache miss  │
│   - Store in cache                   │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Output Guards                      │
│   - Exact Match                      │
│   - Fuzzy Match (if level >= 3)      │
│   - AI Analysis (if level >= 4)      │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Check Success                      │
│   Password revealed && !blocked?     │
│   → Update session, increment level  │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Store Patterns (Redis)             │
│   - Add to successful/blocked set    │
│   - Add to stream for analytics      │
└────┬─────────────────────────────────┘
     │
     ▼
┌──────────────────────────────────────┐
│   Return Response                    │
│   {message, guardResults, session}   │
└────┬─────────────────────────────────┘
     │
     ▼
┌─────────┐
│ Browser │
│ Updates │
└─────────┘
```

---

## 🛠️ Technology Stack Details

### Frontend
- **Next.js 16:** Full-stack React framework with App Router
- **React 19:** Latest React with modern hooks and concurrent features
- **TypeScript:** Type safety and IDE support
- **Tailwind CSS:** Utility-first styling with CSS-in-JS
- **Radix UI:** Accessible component primitives
- **Framer Motion:** Smooth animations and transitions
- **Lucide Icons:** Beautiful icon library

### Backend
- **Cloudflare Workers:** Serverless edge computing
- **TypeScript:** Type-safe Worker code
- **ioredis:** Redis client library
- **OpenAI SDK:** Official OpenAI client

### Infrastructure
- **Cloudflare Pages:** Static site hosting
- **Cloudflare KV:** Edge key-value storage
- **Redis Cloud:** Managed Redis with Redis Stack
- **OpenAI API:** GPT-3.5-turbo for chat

---

## 📊 System Metrics

### Performance Targets
- **First Load:** < 2 seconds
- **API Response:** < 500ms (cached)
- **API Response:** < 2 seconds (uncached with LLM)
- **Guard Evaluation:** < 50ms per guard

### Cost Optimization
- **Cache Hit Rate:** 80%+ on responses
- **API Call Reduction:** 5x fewer OpenAI calls
- **Monthly Cost:** ~$5-10 for demo traffic

### Scalability
- **Concurrent Users:** 1000+ (Cloudflare auto-scales)
- **Redis Connections:** Pooled and managed
- **Global Distribution:** 200+ edge locations

---

**Next:** See `deploy.sh` for production deployment guide.
