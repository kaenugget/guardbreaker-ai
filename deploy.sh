#!/bin/bash

# GuardBreaker AI Deployment Script

echo "🚀 Deploying GuardBreaker AI..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create it from .env.example"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install
cd workers && npm install
cd ../frontend2 && npm install
cd ..

# Build frontend
echo "🏗️ Building frontend..."
cd frontend2
npm run build
cd ..

# Deploy workers
echo "☁️ Deploying Cloudflare Workers..."
npm run deploy

# Deploy frontend to Cloudflare Pages
echo "📄 Deploying to Cloudflare Pages..."
cd frontend2
npm run build
cd ..
npx wrangler pages deploy frontend2/out --project-name=guardbreaker-ai-frontend

echo "✅ Deployment complete!"
echo "🌐 Your app should be available at your Cloudflare Pages URL"
