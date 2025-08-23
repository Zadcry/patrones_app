# frontend/Dockerfile

# Stage 1: Construir la aplicación de React
FROM node:18 AS build
WORKDIR /app
COPY package.json ./
COPY package-lock.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Servir los archivos estáticos con NGINX
FROM nginx:stable-alpine
# Copiar los archivos construidos desde el stage anterior
COPY --from=build /app/build /usr/share/nginx/html
# AÑADIR ESTA LÍNEA: Copia nuestra configuración personalizada de NGINX
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]