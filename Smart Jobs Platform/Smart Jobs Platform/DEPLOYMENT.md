# Hexinone Backend Deployment Guide

## 🚀 Deployment Options

### 1. Local Development

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Start MongoDB
mongod

# Seed database (optional)
node scripts/seed.js

# Start server
npm run dev
```

### 2. Docker Deployment

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down

# Rebuild after changes
docker-compose up -d --build
```

### 3. AWS Deployment

#### Prerequisites
- AWS Account
- AWS CLI configured
- EC2 instance or Elastic Beanstalk

#### EC2 Deployment

```bash
# SSH into EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Clone repository
git clone https://github.com/your-repo/hexinone-backend.git
cd hexinone-backend

# Install dependencies
npm ci --only=production

# Setup environment
nano .env
# Add your production environment variables

# Install PM2
sudo npm install -g pm2

# Start application
pm2 start server.js --name hexinone-api

# Setup PM2 startup
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/hexinone

# Add Nginx configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/hexinone /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Setup SSL with Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 4. Heroku Deployment

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create hexinone-api

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret
# ... set all other env variables

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### 5. DigitalOcean Deployment

```bash
# Create Droplet (Ubuntu 22.04)
# SSH into droplet

# Install Node.js and MongoDB (same as EC2)

# Setup firewall
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# Follow same steps as EC2 deployment
```

### 6. Kubernetes Deployment

```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hexinone-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: hexinone-api
  template:
    metadata:
      labels:
        app: hexinone-api
    spec:
      containers:
      - name: api
        image: your-registry/hexinone-api:latest
        ports:
        - containerPort: 5000
        env:
        - name: NODE_ENV
          value: "production"
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: hexinone-secrets
              key: mongodb-uri
---
apiVersion: v1
kind: Service
metadata:
  name: hexinone-api-service
spec:
  selector:
    app: hexinone-api
  ports:
  - protocol: TCP
    port: 80
    targetPort: 5000
  type: LoadBalancer
```

```bash
# Apply configuration
kubectl apply -f deployment.yaml

# Check status
kubectl get pods
kubectl get services
```

## 🔒 Production Checklist

### Security
- [ ] Change all default passwords
- [ ] Use strong JWT secrets
- [ ] Enable HTTPS/SSL
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable Helmet security headers
- [ ] Encrypt sensitive data
- [ ] Regular security audits

### Database
- [ ] Set up MongoDB Atlas or managed database
- [ ] Configure database backups
- [ ] Set up replication
- [ ] Create database indexes
- [ ] Monitor database performance

### Monitoring
- [ ] Set up error logging (Sentry, LogRocket)
- [ ] Configure application monitoring (New Relic, DataDog)
- [ ] Set up uptime monitoring
- [ ] Configure alerts
- [ ] Set up log aggregation

### Performance
- [ ] Enable compression
- [ ] Set up caching (Redis)
- [ ] Configure CDN for static assets
- [ ] Optimize database queries
- [ ] Enable gzip compression

### Backup & Recovery
- [ ] Automated database backups
- [ ] File storage backups
- [ ] Disaster recovery plan
- [ ] Regular backup testing

## 📊 Monitoring & Logging

### PM2 Monitoring

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs hexinone-api

# Restart on file changes
pm2 restart hexinone-api --watch

# Memory usage
pm2 show hexinone-api
```

### Application Logs

```javascript
// Add to server.js
const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [
        new winston.transports.File({ filename: 'error.log', level: 'error' }),
        new winston.transports.File({ filename: 'combined.log' })
    ]
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Deploy to server
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.USERNAME }}
        key: ${{ secrets.SSH_KEY }}
        script: |
          cd /var/www/hexinone-backend
          git pull origin main
          npm ci --only=production
          pm2 restart hexinone-api
```

## 🌐 Domain & SSL

### Setup Domain

1. Point domain to server IP
2. Configure DNS records
3. Set up SSL certificate

```bash
# Using Certbot
sudo certbot --nginx -d api.hexinone.com
```

## 📈 Scaling

### Horizontal Scaling

```bash
# PM2 Cluster Mode
pm2 start server.js -i max --name hexinone-api

# Or specify number of instances
pm2 start server.js -i 4 --name hexinone-api
```

### Load Balancing

```nginx
# Nginx load balancer
upstream hexinone_backend {
    server localhost:5000;
    server localhost:5001;
    server localhost:5002;
    server localhost:5003;
}

server {
    listen 80;
    server_name api.hexinone.com;

    location / {
        proxy_pass http://hexinone_backend;
    }
}
```

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   ```bash
   # Check MongoDB status
   sudo systemctl status mongod
   
   # Restart MongoDB
   sudo systemctl restart mongod
   ```

2. **Port Already in Use**
   ```bash
   # Find process using port
   lsof -i :5000
   
   # Kill process
   kill -9 <PID>
   ```

3. **Out of Memory**
   ```bash
   # Increase Node.js memory
   node --max-old-space-size=4096 server.js
   ```

## 📞 Support

For deployment issues:
- Email: devops@hexinone.com
- Documentation: https://docs.hexinone.com
