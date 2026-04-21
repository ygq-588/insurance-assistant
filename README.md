# 保险从业者智能助手

## 项目简介
保险从业者智能助手是一个专为保险行业从业者设计的全栈Web应用，帮助保险代理人高效管理客户、保单和产品信息。

## 功能特性
- 👤 **客户管理**：客户信息管理、标签分类、快速搜索
- 📋 **保单管理**：保单CRUD、到期提醒、状态跟踪
- 📚 **产品库**：保险产品查询、筛选、详情查看
- 📊 **仪表盘**：实时数据统计、业务分析、到期提醒
- 🔐 **用户认证**：注册、登录、权限管理

## 技术栈
- **前端**: React 18 + TypeScript + Ant Design + Vite
- **后端**: Node.js + Express + MongoDB + Mongoose
- **部署**: Vercel + MongoDB Atlas
- **工具**: Day.js（日期处理）、Axios（HTTP请求）

## 快速开始

### 1. 环境准备
```bash
# 安装Node.js（>=18.0.0）
# 安装MongoDB（或使用MongoDB Atlas）
```

### 2. 本地开发
```bash
# 克隆项目
git clone https://github.com/your-username/insurance-assistant.git
cd insurance-assistant

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑.env文件，设置MONGODB_URI和JWT_SECRET

# 启动开发服务器
npm run dev
```

### 3. 生产部署
```bash
# 构建项目
npm run build

# 部署到Vercel
npm run deploy
```

## 项目结构
```
insurance-assistant/
├── client/                 # 前端代码
│   ├── src/               # 源代码
│   ├── public/            # 静态资源
│   └── package.json       # 前端依赖
├── api/                   # 后端API
│   ├── _lib/             # 公共库
│   ├── auth/             # 认证相关
│   ├── customers/        # 客户API
│   ├── policies/         # 保单API
│   ├── products/         # 产品API
│   └── users/            # 用户API
├── database/             # 数据库相关
│   ├── models/          # 数据模型
│   └── indexes/         # 索引脚本
├── docs/                 # 文档
└── scripts/             # 脚本文件
```

## API文档

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息

### 客户管理
- `GET /api/customers` - 获取客户列表
- `POST /api/customers` - 创建客户
- `GET /api/customers/:id` - 获取客户详情
- `PUT /api/customers/:id` - 更新客户
- `DELETE /api/customers/:id` - 删除客户

### 保单管理
- `GET /api/policies` - 获取保单列表
- `POST /api/policies` - 创建保单
- `GET /api/policies/:id` - 获取保单详情
- `PUT /api/policies/:id` - 更新保单
- `DELETE /api/policies/:id` - 删除保单

### 仪表盘
- `GET /api/dashboard/stats` - 获取统计数据

## 环境变量
| 变量名 | 说明 | 示例 |
|--------|------|------|
| MONGODB_URI | MongoDB连接字符串 | mongodb+srv://user:pass@cluster.mongodb.net/db |
| JWT_SECRET | JWT加密密钥 | your-secret-key-here |
| VITE_API_BASE_URL | 前端API基础URL | http://localhost:3000/api |
| NODE_ENV | 环境标识 | development/production |

## 部署指南

### Vercel部署
1. 将代码推送到GitHub仓库
2. 在Vercel中导入仓库
3. 配置环境变量
4. 点击部署

### MongoDB Atlas设置
1. 创建免费M0集群
2. 设置数据库用户
3. 配置网络访问（IP白名单）
4. 获取连接字符串

## 开发指南

### 代码规范
- 使用TypeScript严格模式
- 遵循ESLint规则
- 提交前运行测试
- 编写清晰的注释

### 测试
```bash
# 运行测试
npm test

# 测试覆盖率
npm run test:coverage
```

## 贡献指南
1. Fork项目
2. 创建功能分支
3. 提交更改
4. 创建Pull Request

## 许可证
MIT License

## 联系方式
- 项目维护：王子殿下
- 技术支持：小虾米（OpenClaw助手）

## 更新日志
### v1.0.0 (2026-04-20)
- 初始版本发布
- 核心功能实现
- 生产级优化完成
- 部署就绪