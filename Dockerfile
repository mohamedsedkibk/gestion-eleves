#etape 1 installer les dependances
ARG NODE_VERSION=24
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm i
#etape 2 test 
FROM  deps AS test
COPY . /app
RUN npm test 
# image final elle sera utiliser dans jenkins smoke test 
FROM node:${NODE_VERSION}-alpine AS runtime
ARG APP_VERSION=dev
ENV NODE_ENV=production
ENV APP_VERSION=${APP_VERSION}
WORKDIR /app
COPY --from=test /app ./
USER node 
EXPOSE 3000
CMD ["npm", "start"]
