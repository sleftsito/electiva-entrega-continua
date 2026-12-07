# Práctica 1 — Hola Mundo con Docker

Aplicación HTTP en Node.js sin dependencias externas.

## Ejecutar localmente

```sh
node app.js
```

## Construir y probar con Docker

```sh
docker build -t devops-hola-mundo:1.0.0 .
docker run --rm -d --name devops-hola-mundo -p 3000:3000 devops-hola-mundo:1.0.0
curl -f http://localhost:3000
docker stop devops-hola-mundo
```

## Publicación en Docker Hub

Crear el repositorio devops-hola-mundo en Docker Hub y configurar los secretos de GitHub Actions DOCKERHUB_USERNAME y DOCKERHUB_TOKEN (token de lectura y escritura).

El workflow construye y prueba la imagen y publica las etiquetas 1.0.0 y latest.

También se puede publicar manualmente:

```sh
docker login
docker tag devops-hola-mundo:1.0.0 TU_USUARIO/devops-hola-mundo:1.0.0
docker push TU_USUARIO/devops-hola-mundo:1.0.0
```

Para comprobar la imagen publicada:

```sh
docker pull TU_USUARIO/devops-hola-mundo:1.0.0
docker run --rm -p 3000:3000 TU_USUARIO/devops-hola-mundo:1.0.0
```

Abrir http://localhost:3000. La aplicación admite la variable PORT y escucha en todas las interfaces.
