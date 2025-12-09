# 🚀 Guia de Deploy - VetCare SaaS

Este guia explica como fazer o deploy do sistema VetCare SaaS em uma VPS usando Docker.

## 📋 Pré-requisitos

- VPS com Ubuntu 20.04+ ou Debian 11+
- Docker e Docker Compose instalados
- Domínio configurado (opcional, mas recomendado)
- Mínimo 2GB RAM e 20GB disco

## 🔧 Instalação do Docker

Se você ainda não tem o Docker instalado na sua VPS:

```bash
# Atualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Instalar Docker Compose
sudo apt install docker-compose -y

# Adicionar usuário ao grupo docker
sudo usermod -aG docker $USER

# Recarregar grupos (ou fazer logout/login)
newgrp docker
```

## 📦 Deploy do Sistema

### 1. Clonar ou Enviar o Projeto

```bash
# Opção 1: Via Git
git clone https://seu-repositorio.git vetcare-saas
cd vetcare-saas

# Opção 2: Via SCP (do seu computador local)
scp -r vetcare-saas-demo usuario@seu-servidor:/home/usuario/vetcare-saas
ssh usuario@seu-servidor
cd vetcare-saas
```

### 2. Configurar Variáveis de Ambiente

As variáveis de ambiente já estão configuradas no sistema Manus. Para deploy em VPS, você precisará configurar:

```bash
# Criar arquivo .env
nano .env
```

Adicione as seguintes variáveis (obtenha os valores do painel Manus):

```env
# Banco de Dados
DATABASE_URL=mysql://vetcare_user:sua_senha@db:3306/vetcare
MYSQL_ROOT_PASSWORD=senha_root_segura
MYSQL_DATABASE=vetcare
MYSQL_USER=vetcare_user
MYSQL_PASSWORD=senha_segura

# Autenticação (copie do painel Manus)
JWT_SECRET=seu_jwt_secret
VITE_APP_ID=seu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
OWNER_OPEN_ID=seu_open_id
OWNER_NAME=Seu Nome

# APIs Manus (copie do painel)
BUILT_IN_FORGE_API_URL=https://forge-api.manus.im
BUILT_IN_FORGE_API_KEY=sua_api_key
VITE_FRONTEND_FORGE_API_KEY=sua_frontend_api_key
VITE_FRONTEND_FORGE_API_URL=https://forge-api.manus.im

# Aplicação
VITE_APP_TITLE=VetCare SaaS
VITE_APP_LOGO=/logo.svg
NODE_ENV=production
PORT=3000
```

### 3. Build e Iniciar os Containers

```bash
# Build da imagem
docker-compose build

# Iniciar os serviços
docker-compose up -d

# Verificar logs
docker-compose logs -f app
```

### 4. Aplicar Migrações do Banco de Dados

```bash
# Entrar no container da aplicação
docker exec -it vetcare-saas sh

# Aplicar migrações
pnpm db:push

# Sair do container
exit
```

### 5. Verificar Status

```bash
# Verificar containers rodando
docker ps

# Verificar logs
docker-compose logs -f

# Testar aplicação
curl http://localhost:3000
```

## 🌐 Configurar Domínio e SSL

### Opção 1: Usando Nginx (Recomendado)

```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx -y

# Criar configuração Nginx
sudo nano /etc/nginx/sites-available/vetcare
```

Adicione:

```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Ativar site
sudo ln -s /etc/nginx/sites-available/vetcare /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Recarregar Nginx
sudo systemctl reload nginx

# Obter certificado SSL
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com
```

### Opção 2: Usando Traefik (Docker)

Edite o `docker-compose.yml` e adicione Traefik (exemplo disponível na documentação oficial).

## 🔄 Atualizações

Para atualizar o sistema:

```bash
# Parar containers
docker-compose down

# Atualizar código (via git ou scp)
git pull origin main

# Rebuild e reiniciar
docker-compose build
docker-compose up -d

# Aplicar novas migrações se houver
docker exec -it vetcare-saas pnpm db:push
```

## 🗄️ Backup

### Backup do Banco de Dados

```bash
# Criar backup
docker exec vetcare-db mysqldump -u root -p${MYSQL_ROOT_PASSWORD} vetcare > backup_$(date +%Y%m%d).sql

# Restaurar backup
docker exec -i vetcare-db mysql -u root -p${MYSQL_ROOT_PASSWORD} vetcare < backup_20241112.sql
```

### Backup dos Uploads

```bash
# Backup de arquivos
tar -czf uploads_backup_$(date +%Y%m%d).tar.gz ./uploads
```

## 📊 Monitoramento

### Logs

```bash
# Ver logs em tempo real
docker-compose logs -f

# Ver logs de um serviço específico
docker-compose logs -f app
docker-compose logs -f db

# Ver últimas 100 linhas
docker-compose logs --tail=100
```

### Recursos

```bash
# Ver uso de recursos
docker stats

# Ver containers rodando
docker ps
```

## 🛠️ Troubleshooting

### Container não inicia

```bash
# Ver logs de erro
docker-compose logs app

# Verificar variáveis de ambiente
docker exec vetcare-saas env

# Reiniciar container
docker-compose restart app
```

### Erro de conexão com banco de dados

```bash
# Verificar se o banco está rodando
docker ps | grep vetcare-db

# Testar conexão
docker exec -it vetcare-db mysql -u root -p

# Verificar logs do banco
docker-compose logs db
```

### Porta 3000 já em uso

```bash
# Verificar o que está usando a porta
sudo lsof -i :3000

# Matar processo
sudo kill -9 <PID>

# Ou alterar a porta no docker-compose.yml
```

## 🔒 Segurança

### Recomendações

1. **Firewall**: Configure UFW para permitir apenas portas necessárias
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

2. **Senhas Fortes**: Use senhas complexas para banco de dados e JWT_SECRET

3. **SSL**: Sempre use HTTPS em produção

4. **Backups**: Configure backups automáticos diários

5. **Atualizações**: Mantenha o sistema e Docker atualizados

## 📞 Suporte

Para suporte adicional:
- Documentação Manus: https://docs.manus.im
- Issues: https://github.com/seu-repo/issues
- Email: suporte@vetcare.com

---

**Desenvolvido com ❤️ para veterinárias modernas**
