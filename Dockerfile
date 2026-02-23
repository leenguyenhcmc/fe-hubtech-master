FROM node:16-alpine AS builder

WORKDIR .
COPY package.json .
COPY yarn.lock .

RUN yarn install

COPY . ./

ENV NODE_OPTIONS=--max_old_space_size=32000

RUN yarn run build

EXPOSE 3000

CMD ["yarn", "run", "start"]

