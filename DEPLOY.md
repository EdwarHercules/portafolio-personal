# DEPLOYMENT — Portafolio Edwar Hercules

**Stack:** Next.js 15 (fullstack — no backend separado)
**Servidor:** `root@157.245.10.52` — mismo servidor que el taller
**Base de datos:** MySQL externo en DigitalOcean (ya existe, no se dockeriza)
**Dominio:** `edwarhercules.site`

---

## Rutas locales del proyecto

```
Raiz/App: D:\ED-Hercules\Proyectos\Personales\Portafolio\portafolio
```

---

## PRE-REQUISITO UNICO (solo la primera vez)

### 1. Estructura en el servidor

```bash
ssh root@157.245.10.52

mkdir -p /root/portafolio
```

### 2. Crear `.env` en el servidor

```bash
nano /root/portafolio/.env
```

Pegar el contenido con los valores reales de produccion:

```env
# Base de datos MySQL (DigitalOcean)
DB_HOST=tu-host.db.ondigitalocean.com
DB_PORT=25060
DB_USER=tu-usuario
DB_PASSWORD=tu-password
DB_NAME=nombre-de-la-db

# Admin auth
ADMIN_PASSWORD_HASH=hash-bcrypt-del-password-admin
JWT_SECRET=secreto-jwt-largo-y-aleatorio

# URL publica
NEXT_PUBLIC_URL=https://edwarhercules.site
```

### 3. Crear `docker-compose.yml` en el servidor

```bash
nano /root/portafolio/docker-compose.yml
```

```yaml
version: "3.9"

services:
  portafolio:
    image: edwar_portafolio
    container_name: edwar_portafolio
    restart: always
    env_file:
      - ./.env
    ports:
      - "3006:3000"
```

### 4. Configurar Nginx (solo primera vez)

```bash
nano /etc/nginx/sites-available/edwarhercules.site
```

```nginx
server {
    listen 80;
    server_name edwarhercules.site www.edwarhercules.site;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name edwarhercules.site www.edwarhercules.site;

    ssl_certificate /etc/letsencrypt/live/edwarhercules.site/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/edwarhercules.site/privkey.pem;

    location / {
        proxy_pass http://localhost:3006;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Activar el sitio
ln -s /etc/nginx/sites-available/edwarhercules.site /etc/nginx/sites-enabled/

# Certificado SSL (si no existe)
certbot certonly --nginx -d edwarhercules.site -d www.edwarhercules.site

# Recargar nginx
nginx -t && systemctl reload nginx
```

---

## FLUJO DE DEPLOYMENT (cada vez que hay cambios)

### PASO 1 — Build de la imagen (local — PowerShell)

```powershell
cd D:\ED-Hercules\Proyectos\Personales\Portafolio\portafolio

docker build -t edwar_portafolio .
```

### PASO 2 — Exportar imagen a .tar (local)

```powershell
docker save -o edwar_portafolio.tar edwar_portafolio
```

El `.tar` se guarda en `D:\ED-Hercules\Proyectos\Personales\Portafolio\portafolio`

### PASO 3 — Enviar al servidor (local -> server)

```powershell
scp -C edwar_portafolio.tar root@157.245.10.52:/root/portafolio/
```

Con llave SSH:

```powershell
scp -C -i ~/.ssh/mycomputer edwar_portafolio.tar root@157.245.10.52:/root/portafolio/
```

### PASO 4 — En el servidor: cargar imagen y reiniciar

```bash
ssh root@157.245.10.52

docker load -i /root/portafolio/edwar_portafolio.tar

cd /root/portafolio
docker compose down
docker compose up -d
```

### PASO 5 — Verificar

```bash
# Ver contenedor activo
docker ps

# Ver logs en tiempo real
docker logs -f edwar_portafolio

# Salir de logs
Ctrl + C
```

---

## CHEATSHEET — Deploy completo (copiar y ejecutar)

**LOCAL (PowerShell):**
```powershell
cd D:\ED-Hercules\Proyectos\Personales\Portafolio\portafolio
docker build -t edwar_portafolio .
docker save -o edwar_portafolio.tar edwar_portafolio
scp -C edwar_portafolio.tar root@157.245.10.52:/root/portafolio/
```

**SERVIDOR:**
```bash
docker load -i /root/portafolio/edwar_portafolio.tar
cd /root/portafolio
docker compose down
docker compose up -d
docker logs -f edwar_portafolio
```

---

## LIMPIEZA (liberar espacio en el servidor)

```bash
# Eliminar .tar despues de cargar
rm /root/portafolio/edwar_portafolio.tar

# Eliminar imagenes huerfanas
docker image prune -f
```

---

## ESTRUCTURA FINAL EN EL SERVIDOR

```
/root/portafolio/
├── docker-compose.yml
├── .env                       <- credenciales DB + JWT (nunca en la imagen)
└── edwar_portafolio.tar       <- se sube y se puede eliminar despues
```

---

## NOTAS IMPORTANTES

| Situacion | Accion |
|---|---|
| Solo cambiaste codigo | Build -> export -> scp -> load -> compose up |
| Cambiaste variables de entorno | Editar `.env` en el servidor directamente, luego `docker compose restart portafolio` |
| El contenedor no levanta | `docker logs -f edwar_portafolio` antes de cualquier otra cosa |
| Puerto 3006 ocupado | `lsof -i :3006` para ver que lo usa |
| Ver RAM disponible | `free -h` y `docker stats --no-stream` |
| Verificar que responde internamente | `curl -I http://localhost:3006` |

La base de datos MySQL esta en DigitalOcean — no se toca con el deploy.
Solo asegurate de que el `.env` en el servidor tenga las credenciales correctas.
