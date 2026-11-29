FROM node:22-alpine

WORKDIR /frontend

COPY package*.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

RUN npm run build

ENV NODE_ENV=production
CMD ["node", "server.js"]
