FROM node:20-alpine AS builder
WORKDIR /app
COPY api/package*.json ./
RUN npm ci --omit=dev
#stage 3
FROM node:20-alpine
WORKDIR /app
USER node 
COPY --chown=node:node --from=builder /app/node_modules ./node_modules
COPY --chown=node:node --from=builder /app/api/package*.json ./api/
EXPOSE 8081
CMD [ "node", "api/server.js" ]