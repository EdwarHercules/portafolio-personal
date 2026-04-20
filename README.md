# Edwar Hércules — Portafolio Personal

Portafolio profesional de **Edwar Hércules**, Ingeniero Eléctrico y Full Stack Developer de Honduras.

🌐 **Live:** [edwarhercules.site](https://edwarhercules.site)

---

## ¿Qué es este proyecto?

Sitio web de portafolio construido con **Next.js 15** que combina una landing page pública con un panel de administración privado. Todo el contenido (proyectos, habilidades, certificados, perfil) se gestiona desde el admin sin tocar código — los datos se almacenan en MySQL y se sirven a través de API Routes del propio Next.js.

---

## Funcionalidades

### 🌐 Portafolio Público (`/`)

- **Hero** con animaciones Framer Motion, nombre, título y CTA
- **Sobre mí** — bio editable desde el admin con soporte de imagen
- **Proyectos** — cards con imagen, descripción, tecnologías y enlace; ordenados por posición
- **Habilidades** — agrupadas por categoría (Frontend, Backend, DevOps, etc.) con nivel de dominio
- **Certificados** — galería de certificaciones y diplomados con imagen y fecha
- **Formulario de contacto** — envía email al dueño via [Resend](https://resend.com) sin exponer credenciales al cliente
- **Dark mode** — toggle con persistencia via `next-themes`
- **SEO completo** — Open Graph, Schema.org (`Person` + `WebSite`), `sitemap.xml`, `robots.txt`, OG image generada dinámicamente

### 🔐 Panel de Administración (`/admin`)

Acceso protegido con JWT almacenado en cookie `httpOnly`. El hash de la contraseña se configura como variable de entorno (bcrypt en base64 para evitar conflictos con dotenv).

| Sección | Qué se puede hacer |
|---|---|
| **Dashboard** | Resumen rápido de proyectos, habilidades y certificados registrados |
| **Proyectos** | CRUD completo — crear, editar, reordenar y eliminar proyectos con imagen |
| **Habilidades** | CRUD de categorías y de ítems dentro de cada categoría |
| **Certificados** | CRUD con subida de imagen del certificado |
| **Sobre mí** | Editor de la bio y foto de perfil |
| **Perfil** | Datos personales: nombre, título, descripción corta, email, teléfono |
| **Redes sociales** | Links a GitHub, LinkedIn, etc. |
| **Configuración** | Ajustes generales del sitio (título, descripción) |
| **Subida de archivos** | Endpoint `POST /api/admin/upload` — guarda en `public/uploads/` |

---

## Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | Next.js 15 (App Router + Turbopack) |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS 3 |
| Animaciones | Framer Motion |
| Base de Datos | MySQL (DigitalOcean Managed DB) |
| ORM / Queries | `mysql2/promise` (queries directas, sin ORM) |
| Auth | JWT (`jose`) + bcrypt (`bcryptjs`) en cookie httpOnly |
| Email | Resend API |
| Temas | `next-themes` (light / dark) |
| Deploy | Docker · Nginx · DigitalOcean Droplet |

---

## Estructura del Proyecto

```
portafolio/
├── public/
│   ├── pdf/                     # CVs y certificados descargables
│   └── uploads/                 # Imágenes subidas desde el admin (gitignoreado)
├── src/
│   ├── app/
│   │   ├── page.tsx             # Landing page pública
│   │   ├── layout.tsx           # Root layout con ThemeProvider y metadatos
│   │   ├── opengraph-image.tsx  # OG image generada dinámicamente
│   │   ├── sitemap.ts           # sitemap.xml automático
│   │   ├── robots.ts            # robots.txt
│   │   ├── admin/               # Panel admin (rutas protegidas por middleware)
│   │   │   ├── login/
│   │   │   ├── page.tsx         # Dashboard admin
│   │   │   ├── projects/
│   │   │   ├── skills/
│   │   │   ├── certificates/
│   │   │   ├── about/
│   │   │   ├── profile/
│   │   │   └── social/
│   │   └── api/
│   │       ├── about/           # GET (público)
│   │       ├── projects/        # GET (público)
│   │       ├── skills/          # GET (público)
│   │       ├── certificates/    # GET (público)
│   │       ├── education/       # GET (público)
│   │       ├── settings/        # GET (público)
│   │       └── admin/           # Todos requieren JWT
│   │           ├── auth/login   # POST — login
│   │           ├── auth/logout  # POST — logout
│   │           ├── projects/    # CRUD
│   │           ├── skills/      # CRUD categorías + items
│   │           ├── certificates/# CRUD
│   │           ├── about/       # CRUD
│   │           ├── education/   # CRUD
│   │           ├── settings/    # GET + PUT
│   │           └── upload/      # POST — subida de imágenes
│   ├── components/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── CertificatesSection.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ThemeProvider.tsx
│   │   └── admin/               # Componentes del panel admin
│   │       ├── AdminSidebar.tsx
│   │       ├── AdminHeader.tsx
│   │       ├── ProjectForm.tsx
│   │       ├── SkillForm.tsx
│   │       ├── CertificateForm.tsx
│   │       ├── AboutEditor.tsx
│   │       ├── DataTable.tsx
│   │       └── ConfirmDialog.tsx
│   ├── lib/
│   │   ├── db.ts                # Pool MySQL con SSL (DigitalOcean)
│   │   ├── auth.ts              # signAdminToken / verifyAdminToken (jose)
│   │   ├── email.ts             # Resend — envío de formulario de contacto
│   │   ├── migrate.ts           # Runner de migraciones SQL
│   │   └── migrations.sql       # Schema inicial de la base de datos
│   ├── hooks/
│   │   └── useSettings.ts       # Hook para leer configuración global del sitio
│   ├── middleware.ts             # Protege /admin/* — verifica JWT antes de renderizar
│   ├── pages/api/
│   │   └── contact.ts           # API de contacto (legacy Pages Router)
│   ├── scripts/
│   │   └── setup-admin.ts       # Script único para crear el hash bcrypt del admin
│   ├── styles/
│   │   └── aboutMe.css
│   └── types/
│       └── index.ts             # Interfaces TypeScript del dominio
├── Dockerfile
├── .dockerignore
├── DEPLOY.md                    # Guía de deployment en producción
├── next.config.ts
└── tailwind.config.ts
```

---

## Variables de Entorno

### `.env.local` (desarrollo) / `.env` (producción)

```dotenv
# Base de datos MySQL
DB_HOST=tu-host.db.ondigitalocean.com
DB_PORT=25060
DB_USER=tu-usuario
DB_PASSWORD=tu-password
DB_NAME=portafolio

# Admin auth
# Genera el hash con: npm run setup:admin
ADMIN_PASSWORD_HASH=<hash-bcrypt-en-base64>
JWT_SECRET=cadena-aleatoria-larga

# URL del sitio (para OG tags, sitemap, etc.)
NEXT_PUBLIC_URL=https://edwarhercules.site

# Email — formulario de contacto (resend.com)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
```

> El hash de la contraseña se guarda en **base64** para que dotenv no interprete los `$` del hash bcrypt como variables de entorno.

---

## Instalación Local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env.local
# Editar .env.local con tus valores reales
```

### 3. Crear la base de datos

```bash
# Ejecuta el schema en tu MySQL
npm run migrate
```

### 4. Crear el usuario admin

```bash
# Te pedirá una contraseña y genera el ADMIN_PASSWORD_HASH para el .env
npm run setup:admin
```

### 5. Correr en desarrollo

```bash
npm run dev   # Turbopack — http://localhost:3000
```

---

## Deployment (Producción)

> Ver [DEPLOY.md](./DEPLOY.md) para la guía completa paso a paso.

El servidor tiene RAM limitada (1 GB), por lo que la imagen Docker se construye localmente y se transfiere al servidor via SCP.

```bash
# Build local
docker build -t edwar_portafolio .

# Exportar
docker save edwar_portafolio -o edwar_portafolio.tar

# Subir al servidor
scp edwar_portafolio.tar root@<IP>:/opt/portafolio/

# En el servidor
docker load < edwar_portafolio.tar
docker compose up -d
```

---

## Infraestructura

| Componente | Detalle |
|---|---|
| Servidor | DigitalOcean Droplet · Ubuntu 22.04 · 1 GB RAM |
| Base de Datos | DigitalOcean Managed MySQL · SSL requerido |
| Dominio | edwarhercules.site |
| SSL | Let's Encrypt via Certbot |
| Proxy | Nginx reverse proxy |
| Contenedor | Docker (imagen construida localmente) |
| Email | Resend (plan gratuito — 3,000 emails/mes) |

---

## Scripts Disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Desarrollo con Turbopack en :3000 |
| `npm run build` | Build de producción |
| `npm start` | Servidor de producción |
| `npm run lint` | ESLint |
| `npm run migrate` | Ejecuta las migraciones SQL |
| `npm run setup:admin` | Genera y muestra el hash bcrypt del admin |
