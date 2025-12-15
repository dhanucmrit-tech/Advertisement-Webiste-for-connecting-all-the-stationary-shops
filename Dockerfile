# Multi-stage build for BADSHA Shopping

# Stage 1: Build frontend
FROM node:18-alpine AS frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm ci
COPY client/ .
RUN npm run build

# Stage 2: Production runtime
FROM node:18-alpine
WORKDIR /app

# Install PM2 for process management
RUN npm install -g pm2

# Copy backend dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy backend code
COPY server-enhanced.js .
COPY auth.js .
COPY db.json .

# Copy frontend build from stage 1
COPY --from=frontend-build /app/client/dist ./client/dist

# Create .env file from environment variables
RUN echo 'NODE_ENV=production\n\
PORT=3000\n\
JWT_SECRET=${JWT_SECRET}\n\
REFRESH_TOKEN_SECRET=${REFRESH_TOKEN_SECRET}\n\
SMTP_HOST=${SMTP_HOST}\n\
SMTP_PORT=${SMTP_PORT}\n\
SMTP_USER=${SMTP_USER}\n\
SMTP_PASS=${SMTP_PASS}\n\
ENABLE_SMTP=${ENABLE_SMTP}' > .env

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/auth/me', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Expose port
EXPOSE 3000

# Start with PM2
CMD ["pm2-runtime", "start", "server-enhanced.js", "--name", "badsha-api"]
