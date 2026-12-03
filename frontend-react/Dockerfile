FROM node:26-alpine

# creates an "invisible" docker volume during container startup
# by retaining the node_modules from the image build
# to support different cpu architectures
VOLUME /app/node_modules

# Corepack is no longer bundled with Node.js 25+.
# It provides the pnpm version pinned in the `packageManager` field of `package.json`.
RUN npm install --global corepack@latest && corepack enable pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml /app/
RUN CI=true pnpm install --frozen-lockfile

ENTRYPOINT ["pnpm", "run"]
CMD ["dev", "--host=0.0.0.0"]
