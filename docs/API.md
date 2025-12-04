# 天平抽签助手 API 文档

## 基础信息

- API版本: v1
- 基础URL: `/api`
- 请求格式: JSON
- 响应格式: JSON

## 认证

所有需要认证的API都需要在请求头中包含有效的JWT Token:

```
Authorization: Bearer <token>
```

### 获取微信登录URL

获取用于微信登录的二维码URL。

**URL**: `GET /auth/wechat`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": {
    "authorizeUrl": "https://open.weixin.qq.com/connect/qrconnect?appid=...&redirect_uri=...&response_type=code&scope=snsapi_login&state=...#wechat_redirect",
    "state": "random_state_string"
  }
}
```

### 微信登录

使用微信授权码进行登录。

**URL**: `POST /auth/wechat/web-login`

**请求参数**:
```json
{
  "code": "微信授权码"
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "用户ID",
      "openid": "微信openid",
      "nickname": "用户昵称",
      "avatar": "头像URL",
      "gender": 1,
      "city": "城市",
      "province": "省份",
      "country": "国家"
    }
  }
}
```

### 刷新Token

刷新JWT Token。

**URL**: `POST /auth/refresh`

**请求参数**:
```json
{
  "token": "当前JWT Token"
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "token": "新的JWT Token"
  }
}
```

## 用户相关

### 获取用户信息

获取当前登录用户的信息。

**URL**: `GET /user/profile`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": {
    "_id": "用户ID",
    "openid": "微信openid",
    "nickname": "用户昵称",
    "avatar": "头像URL",
    "gender": 1,
    "city": "城市",
    "province": "省份",
    "country": "国家",
    "language": "语言",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z",
    "lastLoginAt": "2025-01-01T00:00:00.000Z",
    "isActive": true
  }
}
```

### 更新用户信息

更新用户信息。

**URL**: `PUT /user/profile`

**请求参数**:
```json
{
  "nickname": "新昵称",
  "avatar": "新头像URL"
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "_id": "用户ID",
    "openid": "微信openid",
    "nickname": "新昵称",
    "avatar": "新头像URL",
    "gender": 1,
    "city": "城市",
    "province": "省份",
    "country": "国家",
    "language": "语言",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z",
    "lastLoginAt": "2025-01-01T00:00:00.000Z",
    "isActive": true
  }
}
```

### 获取用户统计信息

获取用户的使用统计信息。

**URL**: `GET /user/stats`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": {
    "totalUses": 42,
    "todayUses": 1,
    "favoriteFunction": "随机抽签",
    "functionStats": [
      {
        "_id": "random-draw",
        "count": 15
      },
      {
        "_id": "smart-group",
        "count": 12
      }
    ]
  }
}
```

## 结果相关

### 创建结果

保存抽签结果。

**URL**: `POST /results`

**请求参数**:
```json
{
  "functionType": "random-draw",
  "projectName": "项目名称",
  "parameters": {
    // 功能参数
  },
  "result": {
    // 抽签结果
  }
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "id": "结果ID",
    "hash": "结果哈希值"
  }
}
```

### 获取历史记录

获取用户的历史记录。

**URL**: `GET /results/history`

**请求参数**:
- `page` (可选): 页码，默认为1
- `limit` (可选): 每页数量，默认为10
- `functionType` (可选): 功能类型

**响应示例**:
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "_id": "结果ID",
        "projectName": "项目名称",
        "functionType": "random-draw",
        "createdAt": "2025-01-01T00:00:00.000Z",
        "deviceFingerprint": "设备指纹"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 42
    }
  }
}
```

### 获取单个结果

获取单个抽签结果的详细信息。

**URL**: `GET /results/:id`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": {
    "_id": "结果ID",
    "userId": "用户ID",
    "functionType": "random-draw",
    "projectName": "项目名称",
    "parameters": {
      // 功能参数
    },
    "result": {
      // 抽签结果
    },
    "hash": "结果哈希值",
    "deviceFingerprint": "设备指纹",
    "isPublic": false,
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### 删除结果

删除指定的抽签结果。

**URL**: `DELETE /results/:id`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "message": "结果删除成功"
}
```

### 验证结果

验证抽签结果的真实性。

**URL**: `POST /results/verify`

**请求参数**:
```json
{
  "id": "结果ID",
  "hash": "结果哈希值"
}
```

**响应示例**:
```json
{
  "success": true,
  "data": {
    "isValid": true,
    "resultHash": "结果哈希值",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

## 错误响应格式

所有错误响应都遵循以下格式:

```json
{
  "success": false,
  "error": "错误信息"
}
```

常见的HTTP状态码:
- 200: 请求成功
- 400: 请求参数错误
- 401: 未认证或认证失败
- 404: 资源不存在
- 500: 服务器内部错误