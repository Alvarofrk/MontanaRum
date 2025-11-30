# Montana Rum - Landing Page

Landing page desarrollada con Next.js para Montana Rum.

## 🚀 Requisitos Previos

- **Node.js** 18.x o superior
- **npm**, **yarn**, **pnpm** o **bun**

### Verificar instalación

```bash
node --version
npm --version
```

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd MontanaRum
```

2. Instala las dependencias:
```bash
npm install
```

## 🛠️ Desarrollo

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

La página se actualiza automáticamente cuando editas los archivos.

## 📜 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción (requiere build previo)
- `npm run lint` - Ejecuta el linter de código

## 🏗️ Construcción para Producción

Para crear una versión optimizada de producción:

```bash
npm run build
npm run start
```

Esto generará una carpeta `.next` con la aplicación optimizada.

## 🚢 Despliegue

### Opción 1: Vercel (Recomendado)

Vercel es la plataforma creada por el equipo de Next.js y ofrece la forma más sencilla de desplegar.

1. **Instala Vercel CLI** (opcional):
```bash
npm i -g vercel
```

2. **Despliega desde la terminal**:
```bash
vercel
```

3. **O conecta tu repositorio**:
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu repositorio de GitHub/GitLab/Bitbucket
   - Vercel detectará automáticamente Next.js y configurará el despliegue
   - Cada push a la rama principal desplegará automáticamente

### Opción 2: Netlify

1. **Instala Netlify CLI**:
```bash
npm i -g netlify-cli
```

2. **Despliega**:
```bash
npm run build
netlify deploy --prod
```

3. **O conecta tu repositorio** en [netlify.com](https://netlify.com)

### Opción 3: Servidor propio (Node.js)

1. **Construye la aplicación**:
```bash
npm run build
```

2. **Inicia el servidor de producción**:
```bash
npm run start
```

3. **Configura variables de entorno** si es necesario:
   - Crea un archivo `.env.production` con tus variables

4. **Usa un proceso manager** como PM2:
```bash
npm install -g pm2
pm2 start npm --name "montana-rum" -- start
pm2 save
pm2 startup
```

### Opción 4: Docker

Crea un `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Instalar dependencias solo cuando sea necesario
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# Reconstruir el código fuente solo cuando sea necesario
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Imagen de producción, copiar todos los archivos y ejecutar next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Construir y ejecutar:
```bash
docker build -t montana-rum .
docker run -p 3000:3000 montana-rum
```

## 🔧 Configuración

### Variables de Entorno

Crea un archivo `.env.local` para variables de entorno locales:

```env
# Ejemplo de variables de entorno
NEXT_PUBLIC_API_URL=https://api.example.com
```

**Importante**: Las variables que comienzan con `NEXT_PUBLIC_` son expuestas al cliente.

## 📁 Estructura del Proyecto

```
MontanaRum/
├── public/          # Archivos estáticos (imágenes, videos, etc.)
├── src/
│   └── app/        # Páginas y layouts de Next.js App Router
├── next.config.ts  # Configuración de Next.js
├── package.json    # Dependencias y scripts
└── tsconfig.json   # Configuración de TypeScript
```

## 🛠️ Tecnologías Utilizadas

- **Next.js 16.0.5** - Framework de React
- **React 19.2.0** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework de CSS

## 📝 Notas Adicionales

- El proyecto usa el **App Router** de Next.js
- Las imágenes se optimizan automáticamente con `next/image`
- Los estilos se manejan con Tailwind CSS
- El código está tipado con TypeScript

## 🤝 Contribución

1. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
2. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
3. Push a la rama (`git push origin feature/AmazingFeature`)
4. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado.

---

Desarrollado con ❤️ usando Next.js
