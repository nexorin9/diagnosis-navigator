# CONTRIBUTING 贡献指南

感谢您对 Diagnosis Navigator 项目的关注！本文档提供了如何为本项目做出贡献的指南。

## 如何贡献

### 1. 报告 Bug

在创建 Bug 报告之前，请：

- 使用 [GitHub Issues](https://github.com/your-username/diagnosis-navigator/issues) 搜索现有问题
- 检查问题是否已经在最新版本中修复
- 提供详细的重现步骤

**良好的 Bug 报告包括：**
- 标题（简明扼要）
- 详细描述
- 重现步骤（编号列表）
- 期望结果
- 实际结果
- 环境信息（浏览器、操作系统、版本）
- 截图或日志（如有）

### 2. 提出新功能

- 在 [GitHub Issues](https://github.com/your-username/diagnosis-navigator/issues) 中搜索现有建议
- 描述新功能的目标和用途
- 提供示例场景
- 讨论潜在的实现方案

### 3. 提交代码

1. Fork 本仓库
2. 创建您的特性分支：`git checkout -b feature/AmazingFeature`
3. 提交您的更改：`git commit -m 'Add some AmazingFeature'`
4. 推送到分支：`git push origin feature/AmazingFeature`
5. 开启 Pull Request

## 开发环境设置

### 前置要求

- Node.js 18+
- npm 或 bun

### 安装步骤

```bash
# 1. Fork 并克隆仓库
git clone https://github.com/your-username/diagnosis-navigator.git
cd diagnosis-navigator

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 运行测试
npm run test
```

## 代码规范

### JavaScript/TypeScript 规范

- 使用 TypeScript 严格模式
- 遵循现有代码风格
- 保持代码简洁和可读性
- 添加必要的注释

### Git 提交规范

使用约定式提交格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型（Type）：**
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响代码运行）
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建过程或辅助工具变动

**示例：**
```
feat(case): add case-005 for pediatric fever
fix(engine): correct score calculation for expert path
docs(readme): update installation instructions
```

### Git Commit Message 规范

- 使用英文或中文，但保持一致性
- 第一行不超过 72 个字符
- 使用祈使句、现在时
- 不使用句号结尾
- 主体部分详细说明修改内容

## 代码审查流程

1. 所有 Pull Request 必须通过 CI/CD 检查
2. 至少需要一名维护者审查批准
3. 确保测试覆盖率
4. 确保文档同步更新

## 测试要求

### 单元测试

- 新功能必须包含单元测试
- 确保测试覆盖边界情况
- 使用描述性的测试名称

```typescript
// 好的测试名称示例
it('should calculate correct score for optimal path', () => { ... })
it('should return null when case is not initialized', () => { ... })
```

### 集成测试

- 测试组件间的交互
- 测试完整的用户流程

### E2E 测试

- 测试完整的业务流程
- 覆盖主要用户场景

## 添加新案例的流程

1. 查看 `src/data/` 目录了解现有案例结构
2. 参考 [案例数据格式文档](README.md#案例数据格式)
3. 创建新的 JSON 文件
4. 添加到 `src/data/index.ts`
5. 运行测试验证数据正确性
6. 启动开发服务器验证显示

## 文档更新

- 更新 README.md（如有必要）
- 添加/更新注释文档
- 保持代码示例准确

## 问题处理

### 修复紧急 Bug

1. 创建 hotfix 分支：`git checkout -b hotfix/bug-description`
2. 提交修复：`git commit -m 'fix: rapid description of bug'`
3. 标记紧急：在 PR 描述中注明 `[URGENT]`
4. 请求快速审查

### 建议改进

- 在 Issues 中讨论后再提交代码
- 大型变更先创建提案 Issue
- 保持 PR 小而专注

## 许可证

提交到本项目的代码遵循 MIT 许可证。

## 社区

- GitHub Issues：报告问题和功能请求
- GitHub Discussions：讨论和交流

---

感谢您的贡献！