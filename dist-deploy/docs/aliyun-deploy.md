# Aliyun deployment checklist

## Required inputs

- ECS public IP
- SSH username and authentication method
- Operating system version
- Whether PostgreSQL runs on ECS or Aliyun RDS
- Domain DNS control access for `yesallinai.com`

## Server packages

```bash
sudo apt update
sudo apt install -y nginx postgresql postgresql-contrib git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

## Database

```bash
sudo -u postgres psql
CREATE DATABASE yesallinai;
CREATE USER yesallinai_user WITH ENCRYPTED PASSWORD 'replace-strong-password';
GRANT ALL PRIVILEGES ON DATABASE yesallinai TO yesallinai_user;
\q
```

Production `.env`:

```bash
DATABASE_URL="postgresql://yesallinai_user:replace-strong-password@127.0.0.1:5432/yesallinai"
NEXTAUTH_SECRET="replace-with-long-random-secret"
NEXTAUTH_URL="https://yesallinai.com"
NODE_ENV="production"
```

## App deploy

```bash
git clone <repo-url> /var/www/yesallinai.com
cd /var/www/yesallinai.com
npm ci
npm run db:generate
npm run db:push
npm run db:seed
npm run build
pm2 start npm --name yesallinai -- run start
pm2 save
pm2 startup
```

## Nginx

Create `/etc/nginx/sites-available/yesallinai.com`:

```nginx
server {
    listen 80;
    server_name yesallinai.com www.yesallinai.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable:

```bash
sudo ln -s /etc/nginx/sites-available/yesallinai.com /etc/nginx/sites-enabled/yesallinai.com
sudo nginx -t
sudo systemctl reload nginx
```

## DNS

In Aliyun DNS:

- `A` record: `@` -> ECS public IP
- `A` record: `www` -> ECS public IP

## SSL

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yesallinai.com -d www.yesallinai.com
```

## Verification

```bash
curl -I https://yesallinai.com
pm2 logs yesallinai
```
