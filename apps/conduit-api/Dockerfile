FROM node:22-alpine
WORKDIR /app
COPY package.json ./package.json
RUN npm install --omit=dev
COPY apps/conduit-api ./apps/conduit-api
EXPOSE 3001
CMD ["node", "apps/conduit-api/server.js"]
