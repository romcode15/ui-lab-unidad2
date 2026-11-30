# DOCKER MULTI-STAGE (Unidad 2.3.4)
# OBJETIVO: crear los archivos de producción con Node y servirlos con Nginx.
# Separar build/runtime evita incluir node_modules y herramientas de compilación
# en la imagen que responde a las peticiones HTTP.

# ETAPA 1: compilar la SPA. La versión de Node corresponde a la del workflow CI.
FROM node:22-alpine AS build
WORKDIR /app

# Copiar primero manifiestos ayuda a reutilizar caché de capas de Docker.
COPY package*.json ./
# npm ci ofrece instalaciones reproducibles cuando existe package-lock.json.
# El proyecto base sin lockfile usa npm install como alternativa.
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
COPY . .

# Esta variable es PÚBLICA: Vite la incorpora al bundle generado.
# No entregar credenciales a través de ARG, ENV o VITE_* del frontend.
ARG VITE_PUBLIC_COURSE_NAME="Laboratorio Unidad 2"
ENV VITE_PUBLIC_COURSE_NAME=$VITE_PUBLIC_COURSE_NAME
RUN npm run build

# ETAPA 2: servidor HTTP ligero; no se necesita Node para servir la SPA.
FROM nginx:stable-alpine AS runtime
# Nginx reescribe rutas de cliente hacia index.html (ver nginx.conf).
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Solo copiamos el resultado de Vite: dist/.
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
