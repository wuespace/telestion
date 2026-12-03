FROM denoland/deno:alpine-2.9.8
LABEL maintainer="WüSpace e. V. <telestion@wuespace.de>"

# Add files
COPY ./mod.ts /app/mod.ts
COPY ./deno.json /app/deno.json
COPY ./deno.lock /app/deno.lock
COPY ./samples /app/samples

# Cache dependencies in container layer
WORKDIR /app
RUN deno cache /app/samples/**/*.ts

# Run
WORKDIR /app/samples
ENTRYPOINT [ "deno", "run", "--allow-all" ]
