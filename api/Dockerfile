# --- dev: build image with ALL deps installed ---
FROM node:20-alpine AS dev
WORKDIR /app
COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm sh -c '\
  if [ -f package-lock.json ]; then npm ci; else npm install; fi'
COPY tsconfig.json ./
COPY src ./src
ENV NODE_ENV=development
# health endpoint works even in dev (server listens on 4000)
# no CMD here; compose will run `npm run dev`


# --- deps: install ALL deps incl. dev for building ---
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
# Use npm cache for speed (optional)
RUN --mount=type=cache,target=/root/.npm npm ci

# --- build: compile TS -> JS ---
FROM node:20-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY tsconfig.json ./
COPY src ./src
RUN npx tsc

# --- runtime: only production deps + compiled output ---
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

# Install ONLY prod deps
COPY package.json package-lock.json* ./
RUN --mount=type=cache,target=/root/.npm npm ci --omit=dev

# Copy compiled JS from build stage
COPY --from=build /app/dist ./dist

EXPOSE 4000
CMD ["node", "dist/src/index.js"]
