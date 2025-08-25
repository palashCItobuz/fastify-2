# Use the latest Node 20 slim image
FROM node:24-alpine3.21

# Set working directory
WORKDIR /app

# Copy package files first for better layer caching
COPY package*.json ./

# Install dependencies (only production deps if NODE_ENV=production)
ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV
RUN npm ci --omit=dev

# Copy source code
COPY . .

# Expose port (Fastify default: 3000)
EXPOSE 3000

# Start the server
CMD ["node", "dist/index.js"]