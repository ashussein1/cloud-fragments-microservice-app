# STAGE 1: Dependencies (Build Stage)
FROM node:20.11.0 AS dependencies
WORKDIR /app
COPY package*.json ./
RUN npm install

# STAGE 2: Production (Final Stage)
FROM node:20.11.0-alpine AS production
LABEL maintainer="Abbas <ashussein1@myseneca.ca>"
LABEL description="Fragments node.js microservice"

ENV PORT=8080
ENV NODE_ENV=production
ENV NPM_CONFIG_LOGLEVEL=warn
ENV NPM_CONFIG_COLOR=false

WORKDIR /app

# Copy the downloaded dependencies from Stage 1
COPY --from=dependencies /app/node_modules ./node_modules
COPY package*.json ./
COPY ./src ./src
COPY ./tests/.htpasswd ./tests/.htpasswd
COPY tests ./tests

# Switch to a non-root user for security
USER node

CMD ["npm", "start"]
EXPOSE 8080
