# Diagnosis Navigator

**Diagnosis Navigator** 是一个交互式临床决策可视化工具，用于医学教育。它使用基于案例的推理（Case-Based Reasoning）和游戏化的决策树，帮助医学生理解诊断推理过程。

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/your-username/diagnosis-navigator)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-orange)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

---

## 功能特点

- **交互式决策树**：通过选择诊断步骤，探索不同的临床路径
- **案例导向学习**：基于真实临床案例的决策训练
- **即时反馈**：每个选择都有详细的解释和临床推理说明
- **专家路径对比**：将自己的诊断路径与专家建议进行比较
- **进度追踪**：记录每个案例的完成状态和得分
- **难度分级**：案例分为初级、中级和高级三个难度级别
- **可视化树状图**：使用 D3.js 渲染决策树，显示当前进度和可选路径
- **本地持久化**：使用 localStorage 保存学习进度

---

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

### 运行测试

```bash
npm run test
```

### 运行 E2E 测试

```bash
npm run test:e2e
```

### 运行代码检查

```bash
npm run lint
```

---

## 技术栈

### 前端框架
- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具

### 可视化
- **D3.js** - 决策树可视化渲染

### 测试
- **Vitest** - 单元测试
- **React Testing Library** - 组件测试
- **Playwright** - E2E 测试

### 样式
- **Tailwind CSS** - 原子化 CSS 框架

---

## 项目结构

```
diagnosis-navigator/
├── src/
│   ├── components/              # React 组件
│   │   ├── CaseLibrary.tsx      # 案例库选择界面
│   │   ├── CaseView.tsx         # 案例主视图
│   │   ├── QuestionCard.tsx     # 问题卡片组件
│   │   ├── DecisionTreeVisual.tsx  # 决策树可视化
│   │   ├── ExplanationPanel.tsx  # 解释面板
│   │   ├── ExplanationModal.tsx  # 解释弹窗
│   │   ├── ProgressTracker.tsx   # 进度追踪器
│   │   ├── NavigationControls.tsx # 导航控制按钮
│   │   ├── EndingCard.tsx        # 结局卡片
│   │   └── ...
│   ├── data/                    # 案例数据 (JSON)
│   │   ├── case-001-headache.json
│   │   ├── case-002-chest-pain.json
│   │   ├── case-003-abdominal-pain.json
│   │   ├── case-004-possible-case.json
│   │   ├── sampleCase.json      # 示例案例
│   │   ├── sampleCases.ts       # 示例案例索引
│   │   ├── explanations.ts      # 解释模板
│   │   └── index.ts             # 数据索引
│   ├── logic/                   # 业务逻辑
│   │   └── decisionTreeEngine.ts  # 决策树引擎
│   ├── types/                   # TypeScript 类型定义
│   │   ├── case.ts              # 案例相关类型
│   │   └── decision-tree.ts     # 决策树相关类型
│   ├── __tests__/               # 集成测试
│   │   ├── navigation.test.ts   # 导航测试
│   │   └── scoring.test.ts      # 计分测试
│   ├── styles/                  # 样式文件
│   │   ├── theme.ts             # 主题配置
│   │   └── responsive.css       # 响应式样式
│   ├── test/                    # 测试配置
│   │   └── setup.ts
│   ├── App.tsx                  # 主应用组件
│   ├── main.tsx                 # 入口文件
│   └── index.css                # 全局样式
├── dist/                        # 构建输出目录 (生成)
├── public/                      # 公共资源
│   └── cases/                   # 公共案例资源
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

---

## 案例数据格式

案例数据使用 JSON 格式存储在 `src/data/` 目录中：

```json
{
  "id": "case-001",
  "title": "头痛患者",
  "description": "一位35岁女性患者主诉头痛，需要进行鉴别诊断。",
  "difficulty": "beginner",
  "specialty": "神经内科",
  "estimatedTimeMinutes": 10,
  "rootNodeId": "node-1",
  "expertPath": ["option-1-2", "option-2-1", "option-3-1"],
  "nodes": {
    "node-1": {
      "id": "node-1",
      "type": "decision",
      "decisionPoint": {
        "id": "dp-1",
        "title": "主诉：头痛",
        "description": "患者是一位35岁的女性，主诉头痛持续2天。",
        "patientHistory": "患者既往体健，无高血压病史。",
        "physicalExam": "神经系统查体未见明显异常。",
        "vitalSigns": {
          "temperature": "36.8C",
          "bloodPressure": "120/80 mmHg"
        },
        "symptoms": [
          {
            "id": "sym-1",
            "name": "双侧搏动性头痛",
            "description": "头痛位于双侧，呈搏动性"
          }
        ]
      },
      "options": [
        {
          "id": "option-1-1",
          "text": "考虑紧张型头痛",
          "nextNodeId": "node-2",
          "explanation": "紧张型头痛是最常见的原发性头痛。",
          "clinicalReasoning": "虽然患者描述为搏动性，但紧张型头痛也可有类似表现。",
          "isOptimal": false
        }
      ]
    }
  }
}
```

### 字段说明

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 案例唯一标识 |
| title | string | 是 | 案例标题 |
| description | string | 是 | 案例描述 |
| difficulty | string | 是 | 难度等级：beginner/intermediate/expert |
| specialty | string | 是 | 专业领域：神经内科、心血管、消化等 |
| estimatedTimeMinutes | number | 是 | 预估完成时间（分钟） |
| rootNodeId | string | 是 | 根节点 ID |
| expertPath | string[] | 否 | 专家路径（最优选择的 option id 列表） |
| nodes | object | 是 | 节点字典 |

### 节点类型

#### Decision Node（决策节点）
- `type`: "decision"
- 包含 `decisionPoint` 和多个 `options`

#### Ending Node（结局节点）
- `type`: "ending"
- 包含 `ending` 对象，有 `type`: "correct"/"partial"/"incorrect"

### 选项字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 选项 ID |
| text | string | 是 | 选项文本 |
| nextNodeId | string | 是 | 下一个节点 ID |
| explanation | string | 是 | 解释说明 |
| clinicalReasoning | string | 是 | 临床推理 |
| isOptimal | boolean | 是 | 是否为最优选择 |

---

## 使用指南

### 1. 启动应用

运行 `npm run dev` 后，应用会在 http://localhost:5173 启动。

### 2. 选择案例

应用启动后会显示案例库界面，包含所有可用的临床案例。

![Case Library](public/screenshot-library.png)

### 3. 开始诊断

点击任意案例卡片后，进入案例详情页：

- 查看患者信息（主诉、现病史、体格检查）
- 阅读选项并做出诊断决策
- 每个选项都有详细的解释和临床推理

### 4. 查看解释

点击任何选项后，弹窗会显示：

- **Explanation**：该选择的医学解释
- **Clinical Reasoning**：临床推理过程
- **为什么正确/错误**：该选择的优劣分析

### 5. 查看进度

顶部进度条显示当前位置：

- 已决策点数量 / 总决策点数量
- 当前得分 / 最优得分
- 得分颜色指示器：
  - 🟢 绿色：90%+（优秀）
  - 🔵 蓝色：75-89%（良好）
  - 🔵 靛色：60-74%（及格）
  - 🟡 黄色：40-59%（需改进）

### 6. 查看专家路径

在结局页面，可以点击"专家路径对比"查看：

- 你的诊断路径
- 专家推荐的最优路径
- 匹配度统计

### 7. 重新开始

在结局页面点击"重新开始"或从案例库重新选择同一案例，可以重置进度。

---

## 技术细节

### 构建配置

```typescript
// vite.config.ts
{
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          d3: ['d3'],
        },
      },
    },
  },
}
```

### 主题配置

```typescript
// src/styles/theme.ts
export const theme = {
  colors: {
    primary: '#3b82f6',   // 蓝色
    success: '#22c55e',   // 绿色
    warning: '#eab308',   // 黄色
    error: '#ef4444',     // 红色
  },
  difficultyColors: {
    beginner: '#22c55e',    // 绿色
    intermediate: '#eab308', // 黄色
    expert: '#ef4444',      // 红色
  },
};
```

### 决策树引擎 API

```typescript
class DecisionTreeEngine {
  initializeCase(caseId: string): boolean;        // 初始化案例
  navigate(optionIndex: number): NavigationResult; // 进行选择
  getAvailableOptions(): Option[];                // 获取当前选项
  getHistory(): DecisionHistory[];                // 获取决策历史
  getScore(): number;                             // 获取当前得分
  getOptimalScore(): number;                      // 获取最优得分
  getExpertComparison(): ExpertComparison;        // 专家路径对比
  reset(): void;                                  // 重置引擎
}
```

---

## 开发指南

### 贡献流程

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 添加新案例

1. 在 `src/data/` 目录创建新的 JSON 文件（如 `case-005-.json`）
2. 按照 [案例数据格式](#案例数据格式) 填充数据
3. 在 `src/data/index.ts` 中导出新案例
4. 运行 `npm run dev` 验证案例显示正常

### 测试

```bash
# 单元测试
npm run test

# 带覆盖率报告的测试
npm run test:coverage

# E2E 测试
npm run test:e2e

# 代码检查
npm run lint
```

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

---

## 支持作者

如果您觉得这个项目对您有帮助，欢迎打赏支持！

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| 币种 | 地址 |
|------|------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
