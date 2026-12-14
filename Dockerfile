FROM node:26-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
RUN echo 'server { listen 8043; root /usr/share/nginx/html; error_page 404 /404.html; }' > /etc/nginx/conf.d/default.conf
