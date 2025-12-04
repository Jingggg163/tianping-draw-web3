# 天平抽签助手 Web 版使用说明

## 项目简介

天平抽签助手 Web 版是一个公平、透明的在线抽签工具，提供多种随机决策功能。该应用从微信小程序迁移至 Web 平台，为用户提供跨平台、一致性的抽签体验。

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装步骤

1. 解压项目压缩包
2. 打开终端或命令提示符，进入项目根目录

### 启动后端服务

```bash
# 进入后端目录
cd backend

# 安装依赖
npm install

# 启动后端服务
npm run dev
```

后端服务默认运行在 `http://localhost:3002` 端口。

### 启动前端服务

打开新的终端窗口，执行以下命令：

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动前端服务
npm run dev
```

前端服务默认运行在 `http://localhost:3000` 端口。

### 访问应用

在浏览器中访问 `http://localhost:3000` 即可使用天平抽签助手。

## 功能说明

### 1. 随机抽签 (Random Draw)
支持两种抽签模式：
- 数字抽签：在指定数字范围内进行随机抽取
- 名单抽签：从参与者名单中随机抽取指定数量的人员

### 2. 智能分组 (Smart Group)
根据参与人员名单，提供两种分组方式：
- 指定组数：指定分组数量，系统自动分配人员
- 指定每组人数：指定每组人数，系统自动计算分组数量

### 3. 公平分工 (Fair Divide)
将任务清单公平地分配给参与者：
- 支持自定义参与者名单和任务清单
- 通过抽签算法实现任务的公平分配

### 4. 随机排序 (Random Sort)
对人员名单进行随机排序：
- 适用于需要随机确定顺序的场景
- 如比赛出场顺序、发言顺序等

### 5. 趣味决策 (Fun Decision)
提供娱乐性质的随机决策功能：
- 用户可自定义问题和选项
- 通过抽签算法给出决策建议

## 安全特性

### 三重验证机制
1. 设备指纹识别
2. 时间戳验证
3. 数据哈希验证

### 动态水印防伪
在结果页面添加全屏水印，防止截图伪造。

### 历史记录管理
自动保存用户的抽签历史记录，支持按功能类型和时间范围筛选。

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

### 前端技术栈
- Vue 3 + Vite + Element Plus
- Pinia 状态管理
- Vue Router 路由管理

### 后端技术栈
- Node.js + Express
- MongoDB 数据库
- JWT Token 认证

## 部署说明

### Docker 部署（推荐）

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

2. 将构建产物部署到 Web 服务器

## 常见问题

### 1. 端口冲突
如果默认端口被占用，可以修改配置文件：
- 后端端口：修改 `backend/.env` 文件中的 `PORT` 变量
- 前端API地址：修改 `frontend/.env` 文件中的 `VITE_API_BASE_URL` 变量

### 2. 依赖安装失败
如果依赖安装过程中出现问题，请尝试：
```bash
# 清理缓存
npm cache clean --force

# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json

# 重新安装依赖
npm install
```

### 3. 服务无法启动
确保按照正确的顺序启动服务：
1. 先启动后端服务
2. 再启动前端服务

## 联系方式

如有任何问题，请联系项目维护者。

感谢您对天平抽签助手项目的关注！