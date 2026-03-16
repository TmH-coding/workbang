# 工邦 (WorkBang) - 产品需求文档 (PRD)

> **版本**: v1.0
> **日期**: 2026-03-15
> **状态**: 初稿

---

## 1. Executive Summary

工邦（WorkBang）是一款面向蓝领劳动力市场的智能用工撮合平台。平台采用 B2C2B 模式，以劳务经纪人为核心枢纽，一端连接有用工需求的工厂/企业，另一端连接有工作能力但缺乏信息渠道的蓝领工人，通过智能匹配算法和全流程跟踪服务，实现高效的人岗撮合，并在成功入职后抽取佣金实现商业化。

当前蓝领招聘市场存在严重的信息不对称：工人被黑中介欺骗、找不到合适工作；企业招工难、人员流动性大。工邦通过实名认证、信用体系、经纪人全程跟踪三大机制，建立双方信任，提高匹配成功率和工人稳定性，从而为经纪人创造持续稳定的佣金收入。

**MVP 目标**：在单个城市（深圳）完成冷启动，签约 5+ 家用工企业，注册 500+ 工人，完成 50+ 次成功入职撮合，验证核心商业模式可行性。

---

## 2. Mission

**产品使命**：让每一个想工作的人都能找到合适的工作。

### 核心原则

1. **简单易用** — 目标用户是蓝领工人，手机操作能力参差不齐，界面必须极简直观，操作步骤最少化
2. **真实可信** — 所有岗位信息经经纪人实地验证，工作环境实拍，薪资透明无暗扣
3. **全程服务** — 不只是信息撮合，从报名到入职到稳定期全流程跟踪服务
4. **数据驱动** — 通过工人画像和岗位画像的智能匹配，提升撮合精准度和效率
5. **经纪人优先** — 经纪人是平台的核心资产，产品设计优先服务经纪人的效率和收入

---

## 3. Target Users

### 3.1 工人（求职者）

| 维度 | 描述 |
|------|------|
| **年龄** | 18-55岁，核心群体 22-40岁 |
| **群体** | 进城务工人员、工厂蓝领、临时工、零工人员 |
| **学历** | 初中至高中为主 |
| **技术水平** | 会用微信、短视频APP，不习惯复杂操作 |
| **核心痛点** | 信息不对称、被黑中介欺骗、找工作效率低、不了解自身适配岗位 |
| **关键需求** | 真实靠谱的岗位、快速入职、薪资透明、有人帮忙对接 |

### 3.2 经纪人（劳务中介人）

| 维度 | 描述 |
|------|------|
| **角色** | 平台运营者、区域代理、独立劳务经纪人 |
| **技术水平** | 熟练使用智能手机，能操作管理后台 |
| **核心痛点** | 线下管理效率低、工人和岗位信息靠Excel/纸质记录、佣金对账困难 |
| **关键需求** | 高效管理工人和岗位、智能匹配减少人力、佣金自动计算、数据分析 |

### 3.3 用工企业（后期直接接入）

| 维度 | 描述 |
|------|------|
| **类型** | 电子厂、物流仓储、建筑工地、餐饮连锁、保安物业 |
| **核心痛点** | 招工难、流动性大、用工旺季缺人 |
| **关键需求** | 快速补充人力、降低招聘成本、工人稳定性保障 |

---

## 4. MVP Scope

### ✅ In Scope（MVP 核心功能）

**Core Functionality**
- ✅ 工人微信小程序：注册建档、浏览岗位、一键报名、进度查看
- ✅ 经纪人APP：岗位管理（CRUD）、工人库管理、手动匹配推荐
- ✅ 佣金记录与统计（手动录入 + 自动计算）
- ✅ 工人-经纪人即时沟通（基础IM）
- ✅ 报名状态流水线（已报名→审核→面试→入职→稳定期）
- ✅ 手机号+验证码注册登录
- ✅ 岗位搜索与筛选（按工种/地区/薪资）

**Technical**
- ✅ RESTful API 后端服务
- ✅ PostgreSQL 数据库设计与实现
- ✅ Redis 缓存 + 会话管理
- ✅ 阿里云 OSS 图片存储
- ✅ 短信验证码服务集成
- ✅ 微信小程序登录授权
- ✅ JWT Token 身份认证

**Deployment**
- ✅ 阿里云 ECS 单机部署（MVP阶段）
- ✅ Nginx 反向代理 + HTTPS
- ✅ Docker 容器化
- ✅ 基础日志和监控

### ❌ Out of Scope（后续迭代）

- ❌ 智能匹配算法（AI/ML）— Phase 2
- ❌ 企业端自助系统 — Phase 3
- ❌ 代理人层级体系 — Phase 3
- ❌ 身份证 OCR 识别 — Phase 2
- ❌ 视频面试功能 — Phase 3
- ❌ 在线签合同 / 电子签章 — Phase 3
- ❌ 增值服务（培训/保险/健康证） — Phase 3
- ❌ 数据 BI 看板 — Phase 2
- ❌ 微信支付 / 佣金在线结算 — Phase 2
- ❌ App Store / Google Play 上架（经纪人端先用 H5 封装）

---

## 5. User Stories

### 工人端用户故事

**US-1**: 作为一名求职工人，我希望用手机号快速注册并填写我的技能和期望，以便经纪人能了解我并推荐合适的工作。
> 示例：张师傅打开微信小程序，输入手机号获取验证码，选择「普工」「叉车」两个技能标签，填入期望月薪6000-8000，点击注册完成。

**US-2**: 作为一名求职工人，我希望浏览附近的招工信息并看到真实的薪资和工作环境照片，以便判断是否适合我。
> 示例：张师傅在首页看到「电子厂普工 6000-8000 包吃住」的岗位卡片，点击进入看到车间实拍照、福利列表、工作内容描述。

**US-3**: 作为一名求职工人，我希望一键报名后能实时看到我的报名进度，以便知道接下来该做什么。
> 示例：张师傅点击「立即报名」→ 收到消息「报名成功，经纪人将在2小时内联系您」→ 在「我的报名」看到状态从「审核中」变为「已匹配」。

**US-4**: 作为一名求职工人，我希望能直接在APP内和经纪人沟通，询问工作细节。
> 示例：张师傅对宿舍条件有疑问，在岗位详情页点击「咨询」，直接发消息问经纪人。

### 经纪人端用户故事

**US-5**: 作为一名经纪人，我希望一打开APP就能看到今天需要处理的待办事项，以便高效工作。
> 示例：王经纪人打开APP，工作台显示「待处理12条」「今日入职5人」「本月佣金¥8520」，待办列表显示3个需要跟进的工人。

**US-6**: 作为一名经纪人，我希望能快速发布岗位信息并上传工作环境照片，以便吸引工人报名。
> 示例：王经纪人点击「发布岗位」，填入岗位名称、薪资范围、人数、福利标签，拍摄车间和宿舍照片上传，点击发布。

**US-7**: 作为一名经纪人，我希望在工人库中按技能、地区筛选空闲工人并推荐给合适的岗位。
> 示例：王经纪人打开工人库，筛选「空闲」+「普工」+「龙华区」，找到5名匹配工人，逐个查看档案后选择推送岗位通知。

**US-8**: 作为一名经纪人，我希望自动统计我的佣金收入，并清晰看到每笔佣金的状态。
> 示例：王经纪人在佣金页面看到本月总收入¥8520，其中¥6200已到账，¥1520待确认（等稳定期），¥800待结算。

---

## 6. Core Architecture & Patterns

### 6.1 系统架构总览

```
┌──────────────────────────────────────────────────────────────┐
│                       Client Layer                           │
│                                                              │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│   │  工人端小程序  │  │  经纪人端APP  │  │  管理后台Web  │      │
│   │  (微信小程序)  │  │  (uni-app)   │  │  (Vue3)      │      │
│   └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│          │                 │                  │               │
└──────────┼─────────────────┼──────────────────┼───────────────┘
           │                 │                  │
           ▼                 ▼                  ▼
┌──────────────────────────────────────────────────────────────┐
│                    API Gateway (Nginx)                        │
│               HTTPS · Rate Limiting · CORS                   │
└──────────────────────────┬───────────────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                   Backend Service Layer                       │
│                                                              │
│   ┌─────────────────────────────────────────────────────┐    │
│   │              NestJS Application                      │    │
│   │                                                      │    │
│   │  ┌──────────┐ ┌──────────┐ ┌──────────┐            │    │
│   │  │   Auth   │ │  Worker  │ │   Job    │            │    │
│   │  │  Module  │ │  Module  │ │  Module  │            │    │
│   │  └──────────┘ └──────────┘ └──────────┘            │    │
│   │  ┌──────────┐ ┌──────────┐ ┌──────────┐            │    │
│   │  │  Match   │ │Commission│ │   IM     │            │    │
│   │  │  Module  │ │  Module  │ │  Module  │            │    │
│   │  └──────────┘ └──────────┘ └──────────┘            │    │
│   │  ┌──────────┐ ┌──────────┐                          │    │
│   │  │  Agent   │ │ Company  │                          │    │
│   │  │  Module  │ │  Module  │                          │    │
│   │  └──────────┘ └──────────┘                          │    │
│   └─────────────────────────────────────────────────────┘    │
│                                                              │
└──────────────────────────┬───────────────────────────────────┘
                           │
                           ▼
┌──────────────────────────────────────────────────────────────┐
│                    Data & Infrastructure                      │
│                                                              │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│   │PostgreSQL│ │  Redis   │ │ Ali OSS  │ │ SMS API  │      │
│   │  主数据库  │ │  缓存/队列 │ │ 文件存储  │ │ 短信服务  │      │
│   └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### 6.2 项目目录结构

```
workbang/
├── docs/                          # 文档
│   └── product-design.md
├── prototype/                     # UI原型
│   ├── index.html
│   ├── worker.html
│   └── agent.html
│
├── server/                        # 后端服务
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .env.example
│   ├── docker-compose.yml         # 本地开发环境
│   ├── Dockerfile
│   │
│   ├── src/
│   │   ├── main.ts                # 应用入口
│   │   ├── app.module.ts          # 根模块
│   │   │
│   │   ├── common/                # 公共模块
│   │   │   ├── guards/            # 认证守卫
│   │   │   │   └── jwt-auth.guard.ts
│   │   │   ├── decorators/        # 自定义装饰器
│   │   │   │   ├── current-user.decorator.ts
│   │   │   │   └── roles.decorator.ts
│   │   │   ├── filters/           # 异常过滤器
│   │   │   │   └── http-exception.filter.ts
│   │   │   ├── interceptors/      # 拦截器
│   │   │   │   └── transform.interceptor.ts
│   │   │   ├── pipes/             # 管道验证
│   │   │   │   └── validation.pipe.ts
│   │   │   ├── dto/               # 公共DTO
│   │   │   │   └── pagination.dto.ts
│   │   │   └── utils/             # 工具函数
│   │   │       ├── sms.util.ts
│   │   │       └── oss.util.ts
│   │   │
│   │   ├── auth/                  # 认证模块
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── strategies/
│   │   │   │   └── jwt.strategy.ts
│   │   │   └── dto/
│   │   │       ├── login.dto.ts
│   │   │       └── register.dto.ts
│   │   │
│   │   ├── worker/                # 工人模块
│   │   │   ├── worker.module.ts
│   │   │   ├── worker.controller.ts
│   │   │   ├── worker.service.ts
│   │   │   ├── entities/
│   │   │   │   └── worker.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-worker.dto.ts
│   │   │       └── update-worker.dto.ts
│   │   │
│   │   ├── job/                   # 岗位模块
│   │   │   ├── job.module.ts
│   │   │   ├── job.controller.ts
│   │   │   ├── job.service.ts
│   │   │   ├── entities/
│   │   │   │   └── job.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-job.dto.ts
│   │   │       └── query-job.dto.ts
│   │   │
│   │   ├── company/               # 企业模块
│   │   │   ├── company.module.ts
│   │   │   ├── company.controller.ts
│   │   │   ├── company.service.ts
│   │   │   └── entities/
│   │   │       └── company.entity.ts
│   │   │
│   │   ├── match/                 # 匹配/订单模块
│   │   │   ├── match.module.ts
│   │   │   ├── match.controller.ts
│   │   │   ├── match.service.ts
│   │   │   ├── entities/
│   │   │   │   └── match.entity.ts
│   │   │   └── dto/
│   │   │       ├── create-match.dto.ts
│   │   │       └── update-match-status.dto.ts
│   │   │
│   │   ├── commission/            # 佣金模块
│   │   │   ├── commission.module.ts
│   │   │   ├── commission.controller.ts
│   │   │   ├── commission.service.ts
│   │   │   └── entities/
│   │   │       └── commission.entity.ts
│   │   │
│   │   ├── agent/                 # 经纪人模块
│   │   │   ├── agent.module.ts
│   │   │   ├── agent.controller.ts
│   │   │   ├── agent.service.ts
│   │   │   └── entities/
│   │   │       └── agent.entity.ts
│   │   │
│   │   ├── message/               # 消息/IM模块
│   │   │   ├── message.module.ts
│   │   │   ├── message.gateway.ts  # WebSocket网关
│   │   │   ├── message.service.ts
│   │   │   └── entities/
│   │   │       └── message.entity.ts
│   │   │
│   │   └── upload/                # 文件上传模块
│   │       ├── upload.module.ts
│   │       ├── upload.controller.ts
│   │       └── upload.service.ts
│   │
│   ├── database/
│   │   ├── migrations/            # 数据库迁移
│   │   └── seeds/                 # 种子数据
│   │
│   └── test/                      # 测试
│       ├── e2e/
│       └── unit/
│
├── miniprogram/                   # 工人端微信小程序
│   ├── project.config.json
│   ├── app.json
│   ├── app.js
│   ├── app.wxss
│   │
│   ├── pages/
│   │   ├── login/                 # 登录注册
│   │   ├── home/                  # 首页（推荐岗位）
│   │   ├── job-detail/            # 岗位详情
│   │   ├── applications/          # 我的报名
│   │   ├── messages/              # 消息列表
│   │   ├── chat/                  # 聊天页
│   │   └── profile/               # 个人中心
│   │
│   ├── components/                # 公共组件
│   │   ├── job-card/              # 岗位卡片
│   │   ├── status-timeline/       # 状态时间线
│   │   └── skill-tags/            # 技能标签选择器
│   │
│   └── utils/
│       ├── request.js             # 网络请求封装
│       ├── auth.js                # 鉴权工具
│       └── constants.js           # 常量
│
├── agent-app/                     # 经纪人端APP (uni-app)
│   ├── package.json
│   ├── manifest.json
│   ├── pages.json
│   │
│   ├── pages/
│   │   ├── dashboard/             # 工作台
│   │   ├── workers/               # 工人库
│   │   ├── worker-detail/         # 工人详情
│   │   ├── jobs/                  # 岗位管理
│   │   ├── job-post/              # 发布岗位
│   │   ├── match/                 # 智能匹配
│   │   ├── commission/            # 佣金管理
│   │   ├── messages/              # 消息
│   │   ├── chat/                  # 聊天
│   │   └── profile/               # 我的
│   │
│   ├── components/                # 公共组件
│   ├── store/                     # Pinia状态管理
│   ├── api/                       # API接口封装
│   └── utils/                     # 工具函数
│
└── admin/                         # 管理后台 (Vue3 + Element Plus)
    ├── package.json
    ├── vite.config.ts
    ├── src/
    │   ├── views/
    │   │   ├── dashboard/         # 数据概览
    │   │   ├── workers/           # 工人管理
    │   │   ├── jobs/              # 岗位管理
    │   │   ├── agents/            # 经纪人管理
    │   │   ├── companies/         # 企业管理
    │   │   ├── matches/           # 匹配/订单管理
    │   │   └── commissions/       # 佣金管理
    │   ├── router/
    │   ├── store/
    │   ├── api/
    │   └── components/
    └── ...
```

### 6.3 关键设计模式

| 模式 | 应用场景 | 说明 |
|------|---------|------|
| **模块化架构** | NestJS 后端 | 每个业务域一个独立Module，低耦合高内聚 |
| **Repository Pattern** | 数据访问层 | TypeORM Entity + Repository，隔离业务逻辑与数据库操作 |
| **DTO + Validation** | API 入参验证 | class-validator 装饰器自动验证，拒绝脏数据 |
| **Guard + Decorator** | 权限控制 | `@Roles('agent')` 角色守卫，控制不同端的访问权限 |
| **状态机模式** | Match 状态流转 | 严格定义状态转换规则，防止非法状态跳转 |
| **观察者模式** | 状态变更通知 | Match状态变更时触发消息推送、佣金计算等副作用 |
| **WebSocket** | 即时通讯 | Socket.IO 实现工人-经纪人实时聊天 |

---

## 7. Tools / Features 详细规格

### 7.1 认证服务 (Auth Module)

**用途**：统一管理工人、经纪人、管理员的注册登录和身份验证。

| 功能 | 说明 |
|------|------|
| 手机号+验证码登录 | 发送SMS验证码 → 校验 → 签发JWT |
| 微信小程序登录 | wx.login获取code → 换取openid → 关联账号 |
| JWT Token管理 | Access Token (2h) + Refresh Token (7d) |
| 角色区分 | worker / agent / admin 三种角色，不同权限 |

### 7.2 工人管理 (Worker Module)

**用途**：工人档案的全生命周期管理。

| 功能 | 操作 | 说明 |
|------|------|------|
| 注册建档 | POST /workers | 手机号注册，填写基本信息+技能标签 |
| 档案查看 | GET /workers/:id | 工人完整档案信息 |
| 档案更新 | PATCH /workers/:id | 更新技能、期望、个人信息 |
| 工人列表 | GET /workers | 支持分页、按技能/地区/状态筛选 |
| 状态管理 | PATCH /workers/:id/status | 空闲/在职/黑名单 状态切换 |
| 信用分 | GET /workers/:id/credit | 查看信用分及明细 |

### 7.3 岗位管理 (Job Module)

**用途**：岗位信息的发布、编辑和状态管理。

| 功能 | 操作 | 说明 |
|------|------|------|
| 发布岗位 | POST /jobs | 经纪人创建岗位（含企业、薪资、要求、福利、照片） |
| 岗位列表 | GET /jobs | 工人端：推荐+搜索；经纪人端：我发布的岗位 |
| 岗位详情 | GET /jobs/:id | 含公司信息、福利、工作内容、环境照片 |
| 编辑岗位 | PATCH /jobs/:id | 更新岗位信息 |
| 关闭岗位 | PATCH /jobs/:id/status | 招聘中→已满→已关闭 |
| 岗位推荐 | GET /jobs/recommend | 基于工人画像推荐（MVP：基于技能+地区的简单匹配） |

### 7.4 匹配/订单 (Match Module)

**用途**：核心业务流程管理，连接工人与岗位。

**状态机定义**：

```
                  ┌─────────┐
           ┌─────│  已报名   │
           │     └────┬────┘
           │          │ 经纪人审核
           │          ▼
           │     ┌─────────┐
           │     │  审核中   │───── 拒绝 ──→ [已拒绝]
           │     └────┬────┘
           │          │ 通过
           │          ▼
      工人取消   ┌─────────┐
           │     │  已匹配   │
           │     └────┬────┘
           │          │ 安排面试/入职
           │          ▼
           │     ┌─────────┐
           │     │  待面试   │───── 未通过 ──→ [未录用]
           │     └────┬────┘
           │          │ 面试通过
           │          ▼
           │     ┌─────────┐
           ├────→│  已入职   │
                 └────┬────┘
                      │ 开始计算稳定天数
                      ▼
                 ┌─────────┐
                 │  稳定期   │───── 提前离职 ──→ [已流失]
                 └────┬────┘
                      │ 达到稳定天数
                      ▼
                 ┌─────────┐
                 │  已完成   │ ← 触发佣金结算
                 └─────────┘
```

| 功能 | 操作 | 说明 |
|------|------|------|
| 工人报名 | POST /matches | 工人报名岗位 → 状态 = 已报名 |
| 审核报名 | PATCH /matches/:id/review | 经纪人审核通过/拒绝 |
| 更新状态 | PATCH /matches/:id/status | 按状态机规则推进 |
| 我的报名 | GET /matches?worker_id=x | 工人查看自己的报名列表 |
| 经纪人视角 | GET /matches?agent_id=x | 经纪人查看所有待处理的匹配 |
| 待办列表 | GET /matches/todos | 经纪人的待办事项（需处理的匹配） |

### 7.5 佣金管理 (Commission Module)

**用途**：佣金的自动计算、状态跟踪和统计报表。

| 功能 | 操作 | 说明 |
|------|------|------|
| 自动生成 | 自动触发 | Match进入「已入职」时自动创建佣金记录 |
| 佣金列表 | GET /commissions | 按状态筛选：待确认/已确认/已到账/已取消 |
| 确认佣金 | PATCH /commissions/:id/confirm | 稳定期通过后确认 |
| 统计报表 | GET /commissions/stats | 本月/本周/累计收入统计 |
| 佣金规则 | GET /commission-rules | 不同企业的佣金计算规则 |

**阶梯佣金计算逻辑**（示例）：

```typescript
// 阶梯佣金规则
interface CommissionRule {
  type: 'one_time' | 'stepped' | 'monthly' | 'hourly_diff';
  steps?: { days: number; amount: number }[];
  amount?: number;
}

// 示例：阶梯佣金
const steppedRule: CommissionRule = {
  type: 'stepped',
  steps: [
    { days: 0, amount: 200 },   // 入职即结
    { days: 7, amount: 200 },   // 稳定7天
    { days: 30, amount: 200 },  // 稳定30天
  ]
};
```

### 7.6 即时消息 (Message Module)

**用途**：工人与经纪人的实时沟通。

| 功能 | 说明 |
|------|------|
| 发送文本消息 | WebSocket 实时推送 |
| 消息列表 | 会话列表 + 未读计数 |
| 历史消息 | 分页加载聊天记录 |
| 消息通知 | 离线消息通过微信模板消息推送 |

### 7.7 文件上传 (Upload Module)

**用途**：工作环境照片、工人头像等文件管理。

| 功能 | 说明 |
|------|------|
| 图片上传 | 压缩后上传至阿里云OSS，返回CDN链接 |
| 多图上传 | 支持一次上传多张（最多9张） |
| 格式限制 | jpg/png/webp，单张不超过5MB |

---

## 8. Technology Stack

### 8.1 后端技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **Node.js** | 20 LTS | 运行环境 |
| **NestJS** | 10.x | 后端框架 |
| **TypeScript** | 5.x | 开发语言 |
| **TypeORM** | 0.3.x | ORM / 数据库迁移 |
| **MySQL** | 8.0 | 主数据库 |
| **Redis** | 7 | 缓存 / 会话 / 消息队列 |
| **Socket.IO** | 4.x | WebSocket (IM通讯) |
| **Passport.js** | 0.7.x | JWT认证策略 |
| **class-validator** | 0.14.x | DTO 参数验证 |
| **class-transformer** | 0.5.x | 对象序列化 |
| **@nestjs/swagger** | 7.x | API 文档自动生成 |
| **Bull** | 4.x | 任务队列（定时任务/异步处理） |

### 8.2 前端技术栈

| 端 | 技术 | 说明 |
|----|------|------|
| **工人端** | 微信小程序原生 (WXML + WXSS + JS) | 用户免安装，获客成本最低 |
| **经纪人端** | uni-app (Vue3 + TypeScript) | 一套代码编译多端（先出H5和微信小程序，后续可编APP） |
| **管理后台** | Vue3 + Vite + Element Plus | 桌面端后台管理 |

### 8.3 基础设施与第三方服务

| 服务 | 选型 | 用途 |
|------|------|------|
| **云服务器** | 阿里云 ECS (2核4G) | 应用部署 |
| **数据库** | 阿里云 RDS MySQL | 托管数据库 |
| **对象存储** | 阿里云 OSS | 图片/文件存储 |
| **CDN** | 阿里云 CDN | 静态资源加速 |
| **短信服务** | 阿里云 SMS | 验证码发送 |
| **域名 + SSL** | 阿里云 DNS + Let's Encrypt | HTTPS |
| **容器** | Docker + Docker Compose | 本地开发 + 部署 |
| **CI/CD** | GitHub Actions | 自动构建和部署 |
| **日志** | Winston + 阿里云 SLS | 日志采集与分析 |
| **监控** | PM2 + 阿里云云监控 | 进程管理与服务监控 |

### 8.4 月度成本预估（MVP阶段）

| 项目 | 预估费用 |
|------|---------|
| ECS 2核4G | ¥150/月 |
| RDS PostgreSQL | ¥200/月 |
| Redis 1G | ¥100/月 |
| OSS + CDN | ¥50/月 |
| SMS 短信 | ¥100/月 (约2000条) |
| 域名 + SSL | ¥10/月 |
| **合计** | **约 ¥610/月** |

---

## 9. Security & Configuration

### 9.1 认证与授权

```
角色权限矩阵
┌─────────────────┬────────┬────────┬────────┐
│     资源/操作     │ worker │ agent  │ admin  │
├─────────────────┼────────┼────────┼────────┤
│ 浏览岗位         │   ✅   │   ✅   │   ✅   │
│ 报名岗位         │   ✅   │   ❌   │   ❌   │
│ 发布岗位         │   ❌   │   ✅   │   ✅   │
│ 管理工人库       │   ❌   │   ✅   │   ✅   │
│ 审核报名         │   ❌   │   ✅   │   ✅   │
│ 佣金管理         │   ❌   │   ✅   │   ✅   │
│ 查看自己档案     │   ✅   │   ✅   │   ✅   │
│ 查看他人档案     │   ❌   │   ✅   │   ✅   │
│ 系统配置         │   ❌   │   ❌   │   ✅   │
│ 经纪人管理       │   ❌   │   ❌   │   ✅   │
└─────────────────┴────────┴────────┴────────┘
```

**认证方案**：
- JWT (JSON Web Token) + Refresh Token
- Access Token 有效期 2 小时，Refresh Token 7 天
- 微信小程序通过 `wx.login()` 获取 code 换取 session_key + openid
- 所有 API 请求通过 `Authorization: Bearer <token>` 头部携带凭证

### 9.2 环境变量配置

```bash
# .env.example

# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=workbang
DB_PASSWORD=your_password
DB_DATABASE=workbang

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=2h
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d

# WeChat Mini Program
WECHAT_APPID=your_appid
WECHAT_SECRET=your_secret

# Aliyun SMS
ALI_SMS_ACCESS_KEY=your_key
ALI_SMS_ACCESS_SECRET=your_secret
ALI_SMS_SIGN_NAME=工邦
ALI_SMS_TEMPLATE_CODE=SMS_xxxxx

# Aliyun OSS
ALI_OSS_REGION=oss-cn-shenzhen
ALI_OSS_BUCKET=workbang-assets
ALI_OSS_ACCESS_KEY=your_key
ALI_OSS_ACCESS_SECRET=your_secret

# Upload
MAX_FILE_SIZE=5242880  # 5MB
ALLOWED_MIME_TYPES=image/jpeg,image/png,image/webp
```

### 9.3 安全措施

| 层面 | 措施 |
|------|------|
| **传输安全** | 全链路 HTTPS，TLS 1.2+ |
| **API 安全** | 请求频率限制 (Rate Limiting: 100次/分钟)，参数校验，SQL注入防护 (TypeORM参数化查询) |
| **数据安全** | 敏感字段加密存储（身份证号AES加密），手机号脱敏展示 |
| **认证安全** | JWT Token + HttpOnly Cookie，Refresh Token 一次性使用 |
| **文件安全** | 文件类型白名单，上传文件大小限制，OSS私有读写权限 |
| **CORS** | 严格限制允许的源 |

### 9.4 MVP安全范围

**✅ In Scope**:
- JWT认证 + RBAC角色控制
- 请求参数验证
- SQL注入防护
- HTTPS + CORS
- 敏感信息脱敏

**❌ Out of Scope (后期迭代)**:
- IP黑白名单
- 请求签名验证
- 高级审计日志
- WAF防火墙
- 安全渗透测试

---

## 10. API Specification

### 10.1 API 规范

- **Base URL**: `https://api.workbang.com/api/v1`
- **格式**: JSON
- **认证**: `Authorization: Bearer <jwt_token>`
- **分页**: `?page=1&pageSize=20`
- **排序**: `?sort=created_at&order=DESC`

**统一响应格式**:

```json
// 成功
{
  "code": 200,
  "message": "success",
  "data": { ... },
  "timestamp": "2026-03-15T09:41:00.000Z"
}

// 分页
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [ ... ],
    "total": 326,
    "page": 1,
    "pageSize": 20,
    "totalPages": 17
  }
}

// 错误
{
  "code": 400,
  "message": "手机号格式不正确",
  "error": "Bad Request",
  "timestamp": "2026-03-15T09:41:00.000Z"
}
```

### 10.2 核心 API 端点

#### Auth 认证

```
POST   /auth/send-code          # 发送短信验证码
POST   /auth/login               # 手机号+验证码登录（自动注册）
POST   /auth/wx-login            # 微信小程序登录
POST   /auth/refresh             # 刷新Access Token
POST   /auth/logout              # 退出登录
```

**POST /auth/send-code**

```json
// Request
{ "phone": "13812345678" }

// Response
{
  "code": 200,
  "message": "验证码已发送",
  "data": { "expire_in": 300 }
}
```

**POST /auth/login**

```json
// Request
{
  "phone": "13812345678",
  "code": "123456",
  "role": "worker"          // worker | agent
}

// Response
{
  "code": 200,
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "refresh_token": "dGhpcyBpcyBhIHJlZnJl...",
    "expires_in": 7200,
    "user": {
      "id": "uuid-xxx",
      "phone": "138****5678",
      "role": "worker",
      "is_new": true           // 是否首次登录（需完善资料）
    }
  }
}
```

#### Worker 工人

```
POST   /workers                  # 完善工人档案
GET    /workers/:id              # 获取工人详情
PATCH  /workers/:id              # 更新工人信息
GET    /workers                  # 工人列表（经纪人端）
PATCH  /workers/:id/status       # 更新工人状态
GET    /workers/:id/credit       # 信用分详情
```

**POST /workers**

```json
// Request
{
  "name": "张建国",
  "gender": "male",
  "age": 32,
  "education": "junior_high",
  "skills": ["general_worker", "forklift", "assembly_line"],
  "expected_salary_min": 6000,
  "expected_salary_max": 8000,
  "expected_location": "深圳市龙华区",
  "available_date": "2026-03-16"
}

// Response 201
{
  "code": 201,
  "data": {
    "id": "worker-uuid-001",
    "name": "张建国",
    "phone": "138****5678",
    "credit_score": 60,
    "status": "free",
    ...
  }
}
```

#### Job 岗位

```
POST   /jobs                     # 发布岗位（经纪人）
GET    /jobs                     # 岗位列表
GET    /jobs/:id                 # 岗位详情
PATCH  /jobs/:id                 # 编辑岗位
PATCH  /jobs/:id/status          # 更新岗位状态
GET    /jobs/recommend           # 推荐岗位（工人端）
```

**POST /jobs**

```json
// Request
{
  "title": "电子厂普工",
  "company_id": "company-uuid-001",
  "job_type": "general_worker",
  "salary_min": 6000,
  "salary_max": 8000,
  "headcount": 30,
  "requirements": {
    "age_min": 18,
    "age_max": 45,
    "gender": "any",
    "education": "any",
    "experience": "none"
  },
  "benefits": ["free_meals", "free_housing", "social_insurance", "ac_workshop"],
  "description": "负责电子产品组装、检测、包装等工作...",
  "work_address": "深圳市龙华区大浪街道XX工业园",
  "photos": ["https://oss.workbang.com/xxx.jpg"]
}
```

#### Match 匹配/报名

```
POST   /matches                  # 工人报名岗位
GET    /matches                  # 匹配列表（按角色过滤）
GET    /matches/:id              # 匹配详情
PATCH  /matches/:id/status       # 更新匹配状态（审核/推进）
GET    /matches/todos            # 经纪人待办列表
GET    /matches/stats            # 匹配统计
```

**POST /matches**

```json
// Request (工人报名)
{ "job_id": "job-uuid-001" }

// Response 201
{
  "code": 201,
  "data": {
    "id": "match-uuid-001",
    "worker_id": "worker-uuid-001",
    "job_id": "job-uuid-001",
    "agent_id": "agent-uuid-001",
    "status": "applied",
    "created_at": "2026-03-15T09:41:00.000Z"
  }
}
```

**PATCH /matches/:id/status**

```json
// Request
{
  "status": "reviewed",         // 合法的下一状态
  "remark": "条件匹配，安排明天面试"
}
```

#### Commission 佣金

```
GET    /commissions              # 佣金列表
GET    /commissions/:id          # 佣金详情
PATCH  /commissions/:id/confirm  # 确认佣金
GET    /commissions/stats        # 佣金统计（本月/累计）
GET    /commission-rules         # 佣金规则列表
```

**GET /commissions/stats**

```json
// Response
{
  "code": 200,
  "data": {
    "this_month": {
      "total": 8520,
      "confirmed": 6200,
      "pending": 1520,
      "settling": 800
    },
    "cumulative": 52340,
    "this_week_entries": 5,
    "cancelled_count": 1
  }
}
```

#### Message 消息

```
GET    /messages/conversations    # 会话列表
GET    /messages/:conversation_id # 聊天记录（分页）
POST   /messages                  # 发送消息（HTTP fallback）

# WebSocket Events
ws:connect                        # 建立连接
ws:send_message                   # 发送消息
ws:new_message                    # 收到新消息
ws:read_message                   # 已读回执
```

#### Upload 文件上传

```
POST   /upload/image              # 上传单张图片
POST   /upload/images             # 批量上传图片（最多9张）
```

---

## 11. Success Criteria

### MVP 成功定义

在 **深圳单城市** 运营 **3个月** 后达到以下指标：

### 功能完整性

- ✅ 工人可通过微信小程序完成注册、浏览岗位、报名、查看进度的完整流程
- ✅ 经纪人可通过APP完成发布岗位、管理工人、审核报名、跟踪状态、佣金统计的完整流程
- ✅ 工人与经纪人可通过内置IM实时沟通
- ✅ 匹配状态流水线完整运转（报名→审核→面试→入职→稳定期→完成）
- ✅ 佣金自动生成并按状态跟踪

### 业务指标

| 指标 | 目标值 |
|------|--------|
| 合作企业数 | ≥ 5 家 |
| 注册工人数 | ≥ 500 人 |
| 活跃岗位数 | ≥ 15 个 |
| 成功入职数 | ≥ 50 人 |
| 30天留存率 | ≥ 60% |
| 经纪人月均佣金 | ≥ ¥5,000 |

### 质量指标

| 指标 | 目标值 |
|------|--------|
| API 响应时间 P95 | < 500ms |
| 系统可用性 | ≥ 99.5% |
| 小程序启动时间 | < 2s |
| 关键流程操作步骤 | ≤ 3步 |

### 用户体验

- 工人从打开小程序到完成注册 ≤ 3 分钟
- 工人浏览到报名 ≤ 30 秒（2次点击）
- 经纪人发布岗位 ≤ 5 分钟
- 经纪人处理一条待办 ≤ 1 分钟

---

## 12. Implementation Phases

### Phase 1: Foundation（第1-2周）

**目标**：搭建技术基础设施，完成核心数据模型和认证系统。

**Deliverables**:
- ✅ 项目工程初始化（NestJS + TypeORM + PostgreSQL + Redis）
- ✅ Docker Compose 本地开发环境
- ✅ 数据库表设计与Migration（Worker, Job, Company, Match, Commission, Agent, Message）
- ✅ 统一 API 响应格式、异常处理、参数验证
- ✅ Auth 模块：手机号+验证码登录、JWT签发与刷新、角色守卫
- ✅ 文件上传模块：阿里云OSS集成
- ✅ Swagger API文档自动生成
- ✅ 种子数据脚本（测试用企业、岗位、工人数据）

**验证标准**：
- Swagger 文档可访问，Auth 相关 API 可正常调用
- 数据库表结构完整，种子数据可导入
- Docker 环境一键启动

---

### Phase 2: Core Business（第3-4周）

**目标**：完成核心业务模块 API 和工人端小程序。

**Deliverables**:
- ✅ Worker 模块：CRUD + 状态管理 + 信用分
- ✅ Job 模块：发布/编辑/列表/详情/状态管理/推荐
- ✅ Company 模块：企业信息CRUD
- ✅ Match 模块：报名/审核/状态推进/待办列表（含状态机校验）
- ✅ Commission 模块：自动生成/状态跟踪/统计报表
- ✅ 工人端微信小程序：登录注册 + 首页推荐 + 岗位详情 + 一键报名 + 我的报名 + 个人中心
- ✅ 微信小程序登录授权接入

**验证标准**：
- 工人可通过小程序完成「注册→浏览→报名→查看进度」完整流程
- 经纪人可通过 API 完成岗位发布和报名审核
- 匹配状态可按状态机规则正确推进

---

### Phase 3: Agent App & IM（第5-6周）

**目标**：完成经纪人端APP和即时通讯功能。

**Deliverables**:
- ✅ 经纪人端APP（uni-app）：工作台/工人库/工人详情/岗位管理/发布岗位/佣金管理/我的
- ✅ Message 模块：WebSocket网关 + 聊天消息收发 + 会话列表 + 历史消息
- ✅ 工人端小程序：消息列表 + 聊天页接入
- ✅ 经纪人端APP：消息列表 + 聊天页接入
- ✅ 微信模板消息推送（报名通知、状态变更通知）
- ✅ 简单匹配推荐逻辑（按技能+地区+薪资过滤排序）

**验证标准**：
- 经纪人可通过APP完成日常工作全流程
- 工人和经纪人可实时聊天
- 状态变更时双方收到通知

---

### Phase 4: Polish & Launch（第7-8周）

**目标**：完善细节、部署上线、冷启动运营。

**Deliverables**:
- ✅ 管理后台（Vue3 + Element Plus）：数据概览/工人管理/岗位管理/经纪人管理/佣金管理
- ✅ 阿里云服务器部署（ECS + RDS + Redis + OSS）
- ✅ Nginx 配置 + HTTPS 证书
- ✅ CI/CD 流水线（GitHub Actions → 自动部署）
- ✅ PM2 进程管理 + 基础监控告警
- ✅ 性能优化：数据库索引、API缓存、小程序启动优化
- ✅ 生产环境测试 + Bug修复
- ✅ 微信小程序审核提交
- ✅ 冷启动：导入首批企业和工人数据

**验证标准**：
- 全链路端到端测试通过
- 小程序审核通过并上线
- 首批 5 家企业岗位数据就绪
- 系统稳定运行 72 小时无故障

---

## 13. Future Considerations

### Phase 2 增强（上线后 1-3 个月）

| 功能 | 说明 |
|------|------|
| 智能匹配算法 | 基于工人画像、历史数据的 ML 匹配模型，提高匹配精准度 |
| 身份证 OCR | 拍照自动识别姓名、身份证号、年龄 |
| 工人信用体系完善 | 多维度信用评分（到岗率、稳定性、企业评价） |
| 佣金在线结算 | 微信支付对接，自动结算到经纪人账户 |
| 数据 BI 看板 | 多维数据分析（入职趋势、地区分布、工种热度） |
| 消息推送优化 | 极光推送/个推 APP 推送，微信服务号推送 |

### Phase 3 扩展（上线 3-6 个月）

| 功能 | 说明 |
|------|------|
| 企业端自助系统 | 企业直接发布需求、查看推荐工人、确认入职 |
| 代理人体系 | 多级代理、佣金分成、团队管理 |
| 增值服务 | 培训课程、健康证代办、保险代购 |
| APP 上架 | 经纪人端上架 App Store / Google Play |
| 区域扩张 | 从深圳扩展到东莞、惠州、广州等城市 |
| 短视频招聘 | 工厂环境短视频拍摄，抖音/快手引流 |

---

## 14. Risks & Mitigations

| # | 风险 | 影响 | 概率 | 缓解策略 |
|---|------|------|------|---------|
| 1 | **冷启动鸡生蛋问题**：没有岗位就没有工人，没有工人就没有企业 | 高 | 高 | 先地推签约3-5家工厂拿到真实岗位，再线下/微信群导入首批工人；经纪人手动录入线下工人资源 |
| 2 | **工人/企业绕过平台直接对接** | 高 | 中 | 首次对接由经纪人陪同，佣金与企业签约绑定，入职确认后才放完整联系方式；通过服务增值（稳定期跟踪/替换工人）建立不可替代性 |
| 3 | **企业拖欠佣金** | 高 | 中 | 小企业要求预付押金；大企业按月结；合同约定付款周期；记录企业信用评分 |
| 4 | **微信小程序审核不通过** | 中 | 低 | 提前了解审核规范（劳务中介需要相关资质），准备营业执照+人力资源服务许可证 |
| 5 | **合规风险**（劳务中介需持证经营） | 高 | 中 | 提前办理人力资源服务许可证，规范劳务合同模板，咨询法律顾问 |
| 6 | **工人数据隐私泄露** | 高 | 低 | 身份证号加密存储，手机号脱敏展示，严格API权限控制，定期安全审计 |

---

## 15. Appendix

### 15.1 相关文档

| 文档 | 路径 | 说明 |
|------|------|------|
| 产品设计文档 | `docs/product-design.md` | 产品定位、用户画像、功能模块、商业模式 |
| 工人端原型 | `prototype/worker.html` | 可交互HTML原型（7个页面） |
| 经纪人端原型 | `prototype/agent.html` | 可交互HTML原型（8个页面） |
| 原型入口 | `prototype/index.html` | 原型导航页 |

### 15.2 枚举值定义

```typescript
// 工人状态
enum WorkerStatus {
  FREE = 'free',              // 空闲（可接受推荐）
  WORKING = 'working',        // 在职
  BLACKLISTED = 'blacklisted' // 黑名单
}

// 岗位状态
enum JobStatus {
  OPEN = 'open',              // 招聘中
  FULL = 'full',              // 已满
  CLOSED = 'closed'           // 已关闭
}

// 匹配状态
enum MatchStatus {
  APPLIED = 'applied',        // 已报名
  REVIEWING = 'reviewing',    // 审核中
  MATCHED = 'matched',        // 已匹配
  INTERVIEW = 'interview',    // 待面试
  ONBOARDED = 'onboarded',    // 已入职
  STABLE = 'stable',          // 稳定期
  COMPLETED = 'completed',    // 已完成
  REJECTED = 'rejected',      // 已拒绝
  FAILED = 'failed',          // 未录用
  LOST = 'lost',              // 已流失（提前离职）
  CANCELLED = 'cancelled'     // 已取消（工人取消）
}

// 佣金状态
enum CommissionStatus {
  PENDING = 'pending',        // 待确认（稳定期中）
  CONFIRMED = 'confirmed',   // 已确认（稳定期通过）
  SETTLED = 'settled',        // 已到账
  CANCELLED = 'cancelled'     // 已取消（工人流失）
}

// 佣金规则类型
enum CommissionRuleType {
  ONE_TIME = 'one_time',      // 一次性
  STEPPED = 'stepped',        // 阶梯式
  MONTHLY = 'monthly',        // 月度服务费
  HOURLY_DIFF = 'hourly_diff' // 时薪差价
}

// 用户角色
enum UserRole {
  WORKER = 'worker',
  AGENT = 'agent',
  ADMIN = 'admin'
}

// 学历
enum Education {
  PRIMARY = 'primary',         // 小学
  JUNIOR_HIGH = 'junior_high', // 初中
  HIGH = 'high',               // 高中/中专
  COLLEGE = 'college',         // 大专
  BACHELOR = 'bachelor'        // 本科及以上
}

// 技能标签
enum SkillTag {
  GENERAL_WORKER = 'general_worker',   // 普工
  WELDER = 'welder',                   // 电焊
  FORKLIFT = 'forklift',              // 叉车
  ASSEMBLY_LINE = 'assembly_line',     // 流水线
  SEWING = 'sewing',                   // 缝纫
  PACKING = 'packing',                // 打包
  LOADING = 'loading',                // 搬运
  SECURITY = 'security',              // 保安
  COOK = 'cook',                       // 厨师
  DRIVER = 'driver',                   // 司机
  QC = 'qc',                          // 质检
  CNC = 'cnc',                        // CNC操作
  ELECTRICIAN = 'electrician'          // 电工
}

// 福利标签
enum BenefitTag {
  FREE_MEALS = 'free_meals',           // 包吃
  FREE_HOUSING = 'free_housing',       // 包住
  SOCIAL_INSURANCE = 'social_insurance', // 五险
  HOUSING_FUND = 'housing_fund',       // 一金
  AC_WORKSHOP = 'ac_workshop',         // 空调车间
  SHUTTLE_BUS = 'shuttle_bus',         // 班车
  MEAL_ALLOWANCE = 'meal_allowance',   // 餐补
  ATTENDANCE_BONUS = 'attendance_bonus', // 全勤奖
  SENIORITY_BONUS = 'seniority_bonus'  // 工龄奖
}
```

### 15.3 数据库 ER 关系

```
Agent (1) ──────── (N) Job
  │                      │
  │                      │
  (1)                    (1)
  │                      │
  (N)                    (N)
Match ──────────────── Match
  │
  (1)
  │
  (N)
Commission

Worker (1) ──── (N) Match
Company (1) ──── (N) Job
Worker (1) ──── (N) Message
Agent  (1) ──── (N) Message
```
