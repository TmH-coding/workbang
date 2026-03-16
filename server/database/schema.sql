-- ============================================================
-- 工邦 (WorkBang) - 数据库建表脚本
-- 数据库: MySQL 8.0
-- 字符集: utf8mb4
-- 生成日期: 2026-03-15
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------
-- 创建数据库
-- -----------------------------------------------------------
CREATE DATABASE IF NOT EXISTS `workbang`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `workbang`;

-- -----------------------------------------------------------
-- 1. 经纪人表 agents
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `agents`;
CREATE TABLE `agents` (
  `id`              VARCHAR(36)     NOT NULL                COMMENT '主键UUID',
  `phone`           VARCHAR(20)     NOT NULL                COMMENT '手机号',
  `name`            VARCHAR(50)     NOT NULL DEFAULT ''     COMMENT '姓名',
  `avatar`          VARCHAR(255)    NULL                    COMMENT '头像URL',
  `region`          VARCHAR(100)    NULL                    COMMENT '负责区域',
  `level`           ENUM('normal','silver','gold') NOT NULL DEFAULT 'normal' COMMENT '等级',
  `totalCommission` DECIMAL(10,2)   NOT NULL DEFAULT 0.00   COMMENT '累计佣金',
  `workerCount`     INT             NOT NULL DEFAULT 0      COMMENT '管理工人数',
  `wxOpenid`        VARCHAR(100)    NULL                    COMMENT '微信openid',
  `createdAt`       DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`       DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_agents_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='经纪人表';

-- -----------------------------------------------------------
-- 2. 企业表 companies
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `companies`;
CREATE TABLE `companies` (
  `id`              VARCHAR(36)     NOT NULL                COMMENT '主键UUID',
  `name`            VARCHAR(100)    NOT NULL                COMMENT '企业名称',
  `industry`        VARCHAR(50)     NULL                    COMMENT '行业',
  `contactName`     VARCHAR(50)     NOT NULL                COMMENT '联系人姓名',
  `contactPhone`    VARCHAR(20)     NOT NULL                COMMENT '联系人电话',
  `address`         VARCHAR(255)    NULL                    COMMENT '企业地址',
  `commissionRule`  JSON            NULL                    COMMENT '佣金规则',
  `rating`          DECIMAL(2,1)    NOT NULL DEFAULT 0.0    COMMENT '评分',
  `logo`            VARCHAR(255)    NULL                    COMMENT '企业logo',
  `scale`           VARCHAR(50)     NULL                    COMMENT '企业规模',
  `createdAt`       DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`       DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='企业表';

-- -----------------------------------------------------------
-- 3. 工人表 workers
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `workers`;
CREATE TABLE `workers` (
  `id`                VARCHAR(36)     NOT NULL              COMMENT '主键UUID',
  `phone`             VARCHAR(20)     NOT NULL              COMMENT '手机号',
  `name`              VARCHAR(50)     NULL                  COMMENT '姓名',
  `gender`            ENUM('male','female') NULL            COMMENT '性别',
  `age`               INT             NULL                  COMMENT '年龄',
  `education`         ENUM('primary','junior_high','high','college','bachelor') NULL COMMENT '学历',
  `idCard`            VARCHAR(255)    NULL                  COMMENT '身份证号(加密)',
  `skills`            TEXT            NULL                  COMMENT '技能标签(逗号分隔)',
  `workHistory`       JSON            NULL                  COMMENT '工作经历',
  `expectedSalaryMin` INT             NULL                  COMMENT '期望最低薪资',
  `expectedSalaryMax` INT             NULL                  COMMENT '期望最高薪资',
  `expectedLocation`  VARCHAR(100)    NULL                  COMMENT '期望工作地',
  `availableDate`     VARCHAR(50)     NULL                  COMMENT '可到岗时间',
  `creditScore`       INT             NOT NULL DEFAULT 60   COMMENT '信用分',
  `status`            ENUM('free','working','blacklisted') NOT NULL DEFAULT 'free' COMMENT '状态',
  `avatar`            VARCHAR(255)    NULL                  COMMENT '头像URL',
  `wxOpenid`          VARCHAR(100)    NULL                  COMMENT '微信openid',
  `createdAt`         DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`         DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_workers_phone` (`phone`),
  KEY `idx_workers_status` (`status`),
  KEY `idx_workers_location` (`expectedLocation`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='工人表';

-- -----------------------------------------------------------
-- 4. 岗位表 jobs
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `jobs`;
CREATE TABLE `jobs` (
  `id`            VARCHAR(36)     NOT NULL                  COMMENT '主键UUID',
  `title`         VARCHAR(100)    NOT NULL                  COMMENT '岗位名称',
  `companyId`     VARCHAR(36)     NOT NULL                  COMMENT '企业ID',
  `agentId`       VARCHAR(36)     NOT NULL                  COMMENT '发布经纪人ID',
  `jobType`       VARCHAR(50)     NOT NULL                  COMMENT '工种',
  `salaryMin`     INT             NOT NULL                  COMMENT '最低薪资',
  `salaryMax`     INT             NOT NULL                  COMMENT '最高薪资',
  `headcount`     INT             NOT NULL                  COMMENT '招聘人数',
  `filledCount`   INT             NOT NULL DEFAULT 0        COMMENT '已入职人数',
  `requirements`  JSON            NULL                      COMMENT '要求(年龄/性别/学历/经验)',
  `benefits`      TEXT            NULL                      COMMENT '福利标签(逗号分隔)',
  `description`   TEXT            NULL                      COMMENT '岗位描述',
  `workAddress`   VARCHAR(255)    NULL                      COMMENT '工作地址',
  `photos`        JSON            NULL                      COMMENT '工作环境照片',
  `status`        ENUM('open','full','closed') NOT NULL DEFAULT 'open' COMMENT '状态',
  `createdAt`     DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`     DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_jobs_companyId` (`companyId`),
  KEY `idx_jobs_agentId` (`agentId`),
  KEY `idx_jobs_status` (`status`),
  KEY `idx_jobs_jobType` (`jobType`),
  CONSTRAINT `fk_jobs_company` FOREIGN KEY (`companyId`) REFERENCES `companies` (`id`),
  CONSTRAINT `fk_jobs_agent`   FOREIGN KEY (`agentId`)   REFERENCES `agents` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='岗位表';

-- -----------------------------------------------------------
-- 5. 匹配/订单表 matches
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `matches`;
CREATE TABLE `matches` (
  `id`               VARCHAR(36)    NOT NULL                COMMENT '主键UUID',
  `workerId`         VARCHAR(36)    NOT NULL                COMMENT '工人ID',
  `jobId`            VARCHAR(36)    NOT NULL                COMMENT '岗位ID',
  `agentId`          VARCHAR(36)    NOT NULL                COMMENT '经纪人ID',
  `status`           ENUM('applied','reviewing','matched','interview','onboarded','stable','completed','rejected','failed','lost','cancelled')
                     NOT NULL DEFAULT 'applied'             COMMENT '状态',
  `matchScore`       INT            NULL                    COMMENT '匹配度(0-100)',
  `onboardDate`      DATE           NULL                    COMMENT '入职日期',
  `stableDays`       INT            NOT NULL DEFAULT 0      COMMENT '已稳定天数',
  `commissionAmount` DECIMAL(10,2)  NOT NULL DEFAULT 0.00   COMMENT '佣金金额',
  `remark`           TEXT           NULL                    COMMENT '备注',
  `createdAt`        DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`        DATETIME(6)    NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_matches_workerId` (`workerId`),
  KEY `idx_matches_jobId` (`jobId`),
  KEY `idx_matches_agentId` (`agentId`),
  KEY `idx_matches_status` (`status`),
  CONSTRAINT `fk_matches_worker` FOREIGN KEY (`workerId`) REFERENCES `workers` (`id`),
  CONSTRAINT `fk_matches_job`    FOREIGN KEY (`jobId`)    REFERENCES `jobs` (`id`),
  CONSTRAINT `fk_matches_agent`  FOREIGN KEY (`agentId`)  REFERENCES `agents` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='匹配/订单表';

-- -----------------------------------------------------------
-- 6. 佣金表 commissions
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `commissions`;
CREATE TABLE `commissions` (
  `id`          VARCHAR(36)     NOT NULL                    COMMENT '主键UUID',
  `matchId`     VARCHAR(36)     NOT NULL                    COMMENT '匹配订单ID',
  `agentId`     VARCHAR(36)     NOT NULL                    COMMENT '经纪人ID',
  `amount`      DECIMAL(10,2)   NOT NULL                    COMMENT '金额',
  `ruleType`    ENUM('one_time','stepped','monthly','hourly_diff') NOT NULL DEFAULT 'one_time' COMMENT '计算规则',
  `status`      ENUM('pending','confirmed','settled','cancelled') NOT NULL DEFAULT 'pending'   COMMENT '状态',
  `stepIndex`   INT             NULL                        COMMENT '阶梯步骤序号(1/2/3)',
  `settleDate`  DATE            NULL                        COMMENT '结算日期',
  `remark`      TEXT            NULL                        COMMENT '备注',
  `createdAt`   DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6)   COMMENT '创建时间',
  `updatedAt`   DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6) COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_commissions_matchId` (`matchId`),
  KEY `idx_commissions_agentId` (`agentId`),
  KEY `idx_commissions_status` (`status`),
  CONSTRAINT `fk_commissions_match` FOREIGN KEY (`matchId`) REFERENCES `matches` (`id`),
  CONSTRAINT `fk_commissions_agent` FOREIGN KEY (`agentId`) REFERENCES `agents` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='佣金表';

-- -----------------------------------------------------------
-- 7. 消息表 messages
-- -----------------------------------------------------------
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `id`              VARCHAR(36)     NOT NULL                COMMENT '主键UUID',
  `conversationId`  VARCHAR(100)    NOT NULL                COMMENT '会话ID',
  `workerId`        VARCHAR(36)     NULL                    COMMENT '工人ID',
  `agentId`         VARCHAR(36)     NULL                    COMMENT '经纪人ID',
  `senderRole`      VARCHAR(20)     NOT NULL                COMMENT '发送者角色: worker/agent/system',
  `senderId`        VARCHAR(36)     NOT NULL                COMMENT '发送者ID',
  `type`            ENUM('text','image','system') NOT NULL DEFAULT 'text' COMMENT '消息类型',
  `content`         TEXT            NOT NULL                COMMENT '消息内容',
  `isRead`          TINYINT(1)      NOT NULL DEFAULT 0      COMMENT '是否已读',
  `createdAt`       DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6) COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_messages_conversationId` (`conversationId`),
  KEY `idx_messages_workerId` (`workerId`),
  KEY `idx_messages_agentId` (`agentId`),
  KEY `idx_messages_createdAt` (`createdAt`),
  CONSTRAINT `fk_messages_worker` FOREIGN KEY (`workerId`) REFERENCES `workers` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_messages_agent`  FOREIGN KEY (`agentId`)  REFERENCES `agents` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='消息表';

SET FOREIGN_KEY_CHECKS = 1;
