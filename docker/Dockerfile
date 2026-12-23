FROM node:22-alpine

WORKDIR /app

# Build context is the repository root; paths below are relative to that context.
COPY package.json server.js ./

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
