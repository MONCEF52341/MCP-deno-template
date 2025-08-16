# Étape 1: Builder pour compiler l'application
FROM denoland/deno:2.4.3 AS builder

WORKDIR /app

# 1. Copie des fichiers de configuration et de verrouillage
COPY deno.json deno.lock ./

# 2. Copie du code source
COPY src ./src
COPY main.ts ./
COPY .env ./

# 3. Compilation de l'application
RUN deno compile \
  --allow-net \
  --allow-read \
  --allow-env \
  --output app \
  main.ts

# Étape 2: Image d'exécution finale
FROM gcr.io/distroless/cc-debian12


# 1. Définition du port
EXPOSE 3000

# 2. Copie de l'application compilée et du .env
COPY --from=builder /app/app /app/
COPY --from=builder /app/.env /app/

# 3. Configuration utilisateur non-root pour sécurité
USER nonroot:nonroot

# 4. Point d'entrée avec lecture du port depuis .env
CMD ["/app/app"]
