FROM oven/bun:alpine
ENV APP_ROOT /next
RUN apk update && apk add --no-cache \
  git && \
  mkdir -p $APP_ROOT && \
  chown -R 1000:1000 $APP_ROOT

WORKDIR $APP_ROOT

COPY . .