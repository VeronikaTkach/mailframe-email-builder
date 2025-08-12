FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY bun.lock ./
RUN npm install --include=dev

COPY . .

ARG VITE_API_BASE_URL
ARG VITE_COOKIE_DOMAIN
ARG VITE_DEFAULT_TOKEN
RUN echo "VITE_API_BASE_URL=${VITE_API_BASE_URL}" > .env \
 && echo "VITE_COOKIE_DOMAIN=${VITE_COOKIE_DOMAIN}" >> .env \
 && echo "VITE_DEFAULT_TOKEN=${VITE_DEFAULT_TOKEN}" >> .env 

RUN npm run build -- --base=/templates/

FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]