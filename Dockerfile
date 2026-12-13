FROM node:24-alpine AS build
WORKDIR /workspace
ENV DATABASE_URL=postgresql://build:build@localhost:5432/marriguda
COPY package.json package-lock.json ./
COPY server/package.json server/package.json
RUN npm ci
COPY . .
RUN npm run api:build
RUN npm prune --omit=dev

FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /workspace/package.json ./package.json
COPY --from=build /workspace/node_modules ./node_modules
COPY --from=build /workspace/server/package.json ./server/package.json
COPY --from=build /workspace/server/dist ./server/dist
EXPOSE 4000
USER node
CMD ["node", "server/dist/index.js"]
