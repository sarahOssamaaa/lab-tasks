ARG NODE_VERSION=26.13.1

FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

USER node

COPY . .

EXPOSE 5000

CMD ["npm", "start"]