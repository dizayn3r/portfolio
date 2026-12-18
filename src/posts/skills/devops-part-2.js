const post = {
    blocks: [
        { type: "p", text: "Docker makes your app run the same everywhere. Swarm, which is built into Docker, runs it on several machines and replaces containers without downtime. For a small team it can be all the orchestration you need." },

        { type: "h2", text: "A good Dockerfile" },
        { type: "code", lang: "dockerfile", code: `FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \\
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node", "dist/server.js"]` },
        { type: "ul", items: [
            ["Two stages", "build tools stay out of the final image."],
            ["Copy the lock file first", "dependencies are reinstalled only when they change."],
            ["Not root", "USER node limits what an attacker can do."],
            ["Start node directly", "npm may not pass on the stop signal, and the container is then killed after ten seconds."],
        ] },
        { type: "p", text: "Add a .dockerignore with node_modules, .git and .env. Anything copied into a layer stays in the image's history, even if a later step deletes it." },

        { type: "h2", text: "A Swarm stack" },
        { type: "code", lang: "yaml", code: `services:
  api:
    image: registry.example.com/tasks-api:1.4.2
    ports:
      - "3000:3000"
    secrets:
      - db_password
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
        order: start-first
        failure_action: rollback
      resources:
        limits:
          memory: 512M
      restart_policy:
        condition: on-failure

secrets:
  db_password:
    external: true` },
        { type: "code", lang: "bash", code: `docker swarm init
printf '%s' "$DB_PASSWORD" | docker secret create db_password -
docker stack deploy --compose-file stack.yml --with-registry-auth tasks
docker service ps tasks_api        # watch the update
docker service rollback tasks_api  # go back by hand` },
        { type: "flow", caption: "With start-first and a health check, users don't notice a deploy.", steps: [
            ["New container starts", "next to the old one"],
            ["Health check passes"],
            ["Traffic moves over"],
            ["Old container stops"],
        ] },
        { type: "p", text: "The secret appears as a file at /run/secrets/db_password. Your app should read the file rather than an environment variable." },

        { type: "h2", text: "What to know before relying on Swarm" },
        { type: "ul", items: [
            ["Use three managers", "they vote, so one can fail. With two managers, losing either one stops management."],
            ["Never use the latest tag", "you can't tell what is running, and you can't roll back to it."],
            ["Keep databases out", "volumes are local to one machine. If a database container moves, its data doesn't."],
            ["Two versions run at once during an update", "database changes must work with both."],
        ] },

        { type: "h2", text: "Swarm or Kubernetes?" },
        { type: "table", head: ["", "Swarm", "Kubernetes"], rows: [
            ["Setup", "Minutes", "Hours, or a managed service"],
            ["Automatic scaling", "No", "Yes"],
            ["Ecosystem", "Small", "Very large"],
            ["Fits", "A few servers, a small team", "Many services, a platform team"],
        ] },
    ],
};

export default post;
