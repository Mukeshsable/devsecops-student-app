
FROM node:22.24.0-alpine

WORKDIR /app

# Update Alpine packages
RUN apk upgrade --no-cache

# Install application dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source with node user ownership
COPY --chown=node:node src ./src

# Remove npm and npx from runtime image
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/lib/node_modules/tar \
    /usr/local/bin/npm \
    /usr/local/bin/npx \
    && chown -R node:node /app

# Run application as non-root user
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]

