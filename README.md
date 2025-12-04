# 天平抽签助手 Web 版

天平抽签助手是一个从微信小程序迁移至 Web 平台的应用，提供公平、透明的抽签、分组、分工等随机决策功能。

## 目录

- [项目结构](#项目结构)
- [技术栈](#技术栈)
- [核心功能](#核心功能)
- [安装与运行](#安装与运行)
- [测试](#测试)
- [微信登录集成](#微信登录集成)
- [腾讯云服务集成](#腾讯云服务集成)
- [安全机制](#安全机制)
- [部署](#部署)
- [开发规范](#开发规范)
- [注意事项](#注意事项)
- [文档](#文档)

## 项目结构

```
tianping-draw-web/
├── frontend/           # 前端项目 (Vue 3 + Vite)
│   ├── src/
│   │   ├── views/      # 页面组件
│   │   ├── components/ # 可复用组件
│   │   ├── stores/     # Pinia 状态管理
│   │   ├── services/   # API 服务
│   │   ├── utils/      # 工具函数
│   │   ├── router/     # 路由配置
│   │   └── assets/     # 静态资源
│   ├── public/         # 静态公共资源
│   └── package.json    # 前端依赖配置
│
├── backend/            # 后端项目 (Node.js + Express)
│   ├── controllers/    # 控制器
│   ├── models/         # 数据模型
│   ├── routes/         # 路由
│   ├── middleware/     # 中间件
│   ├── utils/          # 工具函数
│   ├── config/         # 配置文件
│   └── package.json    # 后端依赖配置
│
├── deploy/             # 部署配置
│   ├── docker-compose.yml # Docker编排配置
│   └── nginx.conf      # Nginx配置
│
├── docs/               # 文档
│   ├── API.md          # API文档
│   └── USER_GUIDE.md   # 用户手册
│
└── README.md           # 项目说明文档
```

## 技术栈

- 前端：Vue 3 + Vite + Element Plus
- 后端：Node.js + Express
- 数据库：腾讯云开发数据库 / 本地JSON文件（开发模式）
- 状态管理：Pinia
- 路由：Vue Router
- 部署：Docker + Nginx

## 核心功能

1. 公平抽签：基于密码学安全的随机数生成算法
2. 多种抽签模式：支持抽签、分组、分工等不同场景
3. 安全保障：水印防伪技术和数据加密存储
4. 微信登录集成：支持微信一键登录
5. 历史记录：云端保存抽签历史，方便追溯
6. 数据同步：Web端与微信小程序数据实时同步

## 安装与运行

### 环境要求

- Node.js >= 14.x
- npm >= 6.x

### 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd frontend
npm install
```

### 配置环境变量

在 `backend/.env` 文件中配置相关环境变量：

```env
# 服务器端口
PORT=3001

# JWT配置
JWT_SECRET=your_strong_jwt_secret
JWT_EXPIRES_IN=24h

# 微信登录配置（可选）
WECHAT_APP_ID=your_wechat_app_id
WECHAT_APP_SECRET=your_wechat_app_secret

# 腾讯云开发配置（可选，使用本地数据库时不需要）
TENCENT_CLOUD_SECRET_ID=your_secret_id
TENCENT_CLOUD_SECRET_KEY=your_secret_key
TENCENT_CLOUD_ENV_ID=your_env_id

# 是否使用本地数据库
USE_LOCAL_DB=true
```


## 微信登录集成

项目使用微信 OAuth 2.0 作为唯一的用户认证方式。在实际部署时，需要：

1. 在微信公众平台注册网站应用
2. 获取 AppID 和 AppSecret
3. 配置授权回调域名
4. 在 `.env` 文件中配置相关参数


## 安全机制

- JWT Token 认证
- 数据加密传输
- 水印防伪技术
- 输入验证和过滤

## 部署

### Docker部署（推荐）

```bash
cd deploy
docker-compose up -d
```

### 手动部署

1. 构建前端项目：
   ```bash
   cd frontend
   npm run build
   ```

2. 配置Nginx反向代理

3. 启动后端服务：
   ```bash
   cd backend
   npm start
   ```

4. 配置SSL证书（生产环境）

### 环境变量配置

在生产环境中，需要配置以下环境变量：

- `JWT_SECRET` - JWT密钥
- `MONGODB_URI` - MongoDB连接字符串
- `WECHAT_WEB_APP_ID` - 微信网页应用ID
- `WECHAT_WEB_APP_SECRET` - 微信网页应用密钥
- `TENCENT_CLOUD_SECRET_ID` - 腾讯云密钥ID
- `TENCENT_CLOUD_SECRET_KEY` - 腾讯云密钥KEY

## 开发规范

- 遵循 RESTful API 设计规范
- 使用 ESLint 进行代码检查
- 编写单元测试保证代码质量

## 注意事项

1. 项目需要与原微信小程序共享腾讯云后端服务
2. 微信登录需要在微信公众平台配置相关信息
3. 生产环境需要配置HTTPS证书
4. 数据库需要定期备份

## 文档

- [API文档](docs/API.md) - 详细的API接口说明
- [用户手册](docs/USER_GUIDE.md) - 用户使用指南