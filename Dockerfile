# Full-stack image: Node 24 server + SQLite + PK/WebRTC signaling + static frontend.
# Build: docker build -t midnight-melody-night-run .
# Run:   docker run -p 3000:3000 -v midnight-melody-data:/data midnight-melody-night-run
FROM node:24-bookworm-slim AS build
WORKDIR /build

COPY package.json ./
COPY index.html server.mjs ./
COPY assets ./assets
COPY mod ./mod
COPY build/secure-manifest.json ./build/secure-manifest.json
COPY scripts/package-public.mjs ./scripts/package-public.mjs

# The repository already contains the verified secure bundle; package-public
# only checks freshness and assembles the public runtime surface.
RUN node scripts/package-public.mjs \
 && mkdir -p /out \
 && cp -r dist/. /out/

FROM node:24-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    MM_DATA_DIR=/data

COPY --from=build /out /app
RUN mkdir -p /data
VOLUME ["/data"]
EXPOSE 3000

CMD ["node", "server.mjs"]
