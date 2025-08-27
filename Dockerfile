FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm i -g pnpm && pnpm install

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/server /app/server
COPY --from=builder /app/web /app/web
RUN npm i -g pnpm
EXPOSE 4000
CMD ["node","server/dist/index.js"]
