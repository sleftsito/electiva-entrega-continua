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

Configurar el secreto de GitHub Actions DOCKERHUB_TOKEN (token de slefsito con permisos de lectura y escritura). Docker Hub crea automáticamente el repositorio devops-hola-mundo en el primer push si no existe, con la visibilidad predeterminada de la cuenta. Para una entrega pública, comprobar que la visibilidad sea pública.

El workflow construye y prueba la imagen y publica las etiquetas 1.0.0, latest y el SHA del commit.

También se puede publicar manualmente:

```sh
docker login
docker tag devops-hola-mundo:1.0.0 slefsito/devops-hola-mundo:1.0.0
docker push slefsito/devops-hola-mundo:1.0.0
```

Para comprobar la imagen publicada:

```sh
docker pull slefsito/devops-hola-mundo:1.0.0
docker run --rm -p 3000:3000 slefsito/devops-hola-mundo:1.0.0
```

Abrir http://localhost:3000. La aplicación admite la variable PORT y escucha en todas las interfaces.

## Práctica 2: entrega continua a Render

El workflow [docker-publish.yml](.github/workflows/docker-publish.yml) ejecuta CI/CD al actualizar main o manualmente.

1. Construye la imagen para linux/amd64 y comprueba la respuesta HTTP del contenedor.
2. Publica en Docker Hub: https://hub.docker.com/r/slefsito/devops-hola-mundo.
3. Obtiene el digest de la imagen publicada.
4. Crea el servicio electiva-entrega-continua en Render si no existe (plan free, Virginia), o despliega la nueva imagen al servicio existente.
5. Espera al estado live y comprueba la página pública.

### Configuración inicial

En Settings > Secrets and variables > Actions del repositorio:

- Secrets: DOCKERHUB_TOKEN (lectura/escritura de Docker Hub) y RENDER_API_KEY (acceso a servicios y despliegues del workspace elegido).
- Variables: RENDER_OWNER_ID (ID del workspace de Render elegido por el propietario).

El usuario de Docker Hub es slefsito y no necesita almacenarse como secreto. La imagen debe ser pública para que Render pueda descargarla sin credenciales de registro. El pipeline no utiliza planes de pago para crear servicios. Si Render solicita verificación de cuenta, completar ese paso en el dashboard antes de reintentar.

La URL pública aparece en el resumen de GitHub Actions cuando la verificación termina correctamente. El plan gratuito puede suspender temporalmente la aplicación cuando no recibe tráfico.

Para ejecutar otra vez: Actions > CI/CD - Docker Hub and Render > Run workflow.
