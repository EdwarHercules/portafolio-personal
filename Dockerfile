# Etapa 1: Construcción
FROM node:18-alpine AS builder

WORKDIR /app

# Copia solo los archivos necesarios para instalar dependencias
COPY package.json package-lock.json ./

# Instala dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Construye la aplicación
RUN npm run build

# Etapa 2: Producción
FROM node:18-alpine

WORKDIR /app

# Copia los archivos necesarios desde la etapa de construcción
COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Instala solo las dependencias de producción
RUN npm install --production

# Exponer el puerto para Next.js
EXPOSE 3000

# Comando de inicio
CMD ["npm", "start"]
