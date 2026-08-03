# Stage 1: build the static site
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG MATOMO_URL=
ARG MATOMO_SITE_ID=
ARG GOOGLE_ANALYTICS_ID=
ARG POSTHOG_KEY=
ARG POSTHOG_HOST=
ENV MATOMO_URL=$MATOMO_URL
ENV MATOMO_SITE_ID=$MATOMO_SITE_ID
ENV GOOGLE_ANALYTICS_ID=$GOOGLE_ANALYTICS_ID
ENV POSTHOG_KEY=$POSTHOG_KEY
ENV POSTHOG_HOST=$POSTHOG_HOST
RUN npm run build

# Stage 2: serve dist/ with nginx
FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget -q --spider http://127.0.0.1/ || exit 1
