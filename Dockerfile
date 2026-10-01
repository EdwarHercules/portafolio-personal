# Etapa 1: Construcción
FROM node:22-alpine AS builder

WORKDIR /app

# Copia solo los archivos necesarios para instalar dependencias
COPY package.json package-lock.json ./

# Instala dependencias exactamente como están en el lockfile
RUN npm ci

# Copia el resto del código fuente
COPY . .

# Construye la aplicación
RUN npm run build

# Etapa 2: Producción
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

# Solo dependencias de producción, con el lockfile
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Los archivos de la app quedan de root y de solo lectura para el proceso:
# el contenedor corre como "node" (sin privilegios), así que una ejecución
# remota no puede reescribir el código ni dejar binarios en /app.
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Next escribe su caché de imágenes/ISR en .next/cache: es lo único escribible.
RUN mkdir -p .next/cache && chown -R node:node .next/cache

USER node

EXPOSE 3000

# Arranca Next directo (sin npm de por medio: un proceso menos y las señales
# de parada llegan a Node).
CMD ["node_modules/.bin/next", "start"]
