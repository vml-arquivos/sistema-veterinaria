# Estágio 1: Build do frontend
FROM node:22-alpine AS frontend-builder

WORKDIR /app

# Copiar package.json e instalar dependências
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm@latest && pnpm install --frozen-lockfile

# Copiar código fonte
COPY . .

# Build do frontend
RUN pnpm run build

# Estágio 2: Imagem final de produção
FROM node:22-alpine

WORKDIR /app

# Instalar pnpm
RUN npm install -g pnpm@latest

# Copiar package.json e instalar apenas dependências de produção
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

# Copiar código do servidor e build do frontend
COPY --from=frontend-builder /app/dist ./dist
COPY --from=frontend-builder /app/server ./server
COPY --from=frontend-builder /app/drizzle ./drizzle
COPY --from=frontend-builder /app/shared ./shared
COPY --from=frontend-builder /app/storage ./storage

# Expor porta
EXPOSE 3000

# Variáveis de ambiente (serão sobrescritas pelo docker-compose)
ENV NODE_ENV=production
ENV PORT=3000

# Comando para iniciar o servidor
CMD ["node", "server/_core/index.js"]
