# ===== Build stage =====
FROM node:18 as builder
WORKDIR /app

# Copier package.json seulement
COPY package.json ./

# Installer les dépendances mais ignorer les scripts (comme patch-package)
RUN npm install --ignore-scripts

# Copier le reste du code
COPY . .

# Build Vite
RUN npm run build

# ===== Production stage =====
FROM node:18
WORKDIR /app

# Copier uniquement le build
COPY --from=builder /app/dist ./dist

# Installer un serveur statique léger
RUN npm install -g serve

EXPOSE 5173
CMD ["serve", "-s", "dist", "-l", "5173"]

