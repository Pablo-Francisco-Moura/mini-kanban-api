# Dockerfile para aplicação NestJS
FROM node:20-alpine

ENV PRISMA_CLI_QUERY_ENGINE_TYPE=binary

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .

RUN rm -rf node_modules/.prisma && npx prisma generate

EXPOSE 3000
CMD ["npm", "run", "start:dev"]
