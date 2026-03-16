# 案例数据格式文档

本文档描述了 Diagnosis Navigator 中案例数据的 JSON 格式规范。

## 概述

案例数据文件存储在 `src/data/` 目录中，使用 UTF-8 编码的 JSON 格式。

## 文件命名

```
case-XXX-<description>.json
```

- `XXX`: 三位数字序号（001-999）
- `<description>`: 案例关键词描述（小写，连字符）

**示例：**
- `case-001-headache.json`
- `case-002-chest-pain.json`
- `case-003-abdominal-pain.json`

## 根对象结构

```json
{
  "id": "unique-identifier",
  "title": "案例标题",
  "description": "案例描述",
  "difficulty": "beginner",
  "specialty": "专业领域",
  "estimatedTimeMinutes": 10,
  "rootNodeId": "node-1",
  "expertPath": ["option-1-1", "option-2-1"],
  "nodes": { ... }
}
```

### 根字段详细说明

| 字段 | 类型 | 必填 | 说明 | 示例 |
|------|------|------|------|------|
| id | string | 是 | 案例唯一标识 | `"case-001"` |
| title | string | 是 | 案例标题（中文） | `"头痛患者"` |
| description | string | 是 | 患者基本情况描述 | `"一位35岁女性..."` |
| difficulty | string | 是 | 难度等级 | `"beginner"`, `"intermediate"`, `"expert"` |
| specialty | string | 是 | 医学专业 | `"神经内科"`, `"心血管"` |
| estimatedTimeMinutes | number | 是 | 预估完成时间（分钟） | `10` |
| rootNodeId | string | 是 | 根节点 ID | `"node-1"` |
| expertPath | string[] | 否 | 专家路径（最优选择） | `["opt-1", "opt-2"]` |
| nodes | object | 是 | 节点字典 | 见下文 |

## 节点（Nodes）

`nodes` 是一个对象，键为节点 ID，值为节点对象。

```json
{
  "nodes": {
    "node-1": { ... },
    "node-2": { ... }
  }
}
```

### 节点对象结构

有两种节点类型：

#### 1. Decision Node（决策节点）

```json
{
  "node-1": {
    "id": "node-1",
    "type": "decision",
    "decisionPoint": {
      "id": "dp-1",
      "title": "主诉：头痛",
      "description": "患者是一位35岁的女性...",
      "patientHistory": "既往体健...",
      "physicalExam": "神经系统查体...",
      "vitalSigns": { ... },
      "symptoms": [ ... ]
    },
    "options": [ ... ]
  }
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 节点 ID |
| type | string | 是 | 必须为 `"decision"` |
| decisionPoint | object | 是 | 决策点详情 |
| options | Option[] | 是 | 可选行为数组 |

#### 2. Ending Node（结局节点）

```json
{
  "ending-1": {
    "id": "ending-1",
    "type": "ending",
    "ending": {
      "id": "end-1",
      "type": "correct",
      "title": "诊断完成",
      "finalDiagnosis": { ... },
      "treatmentPlan": "治疗方案",
      "reasoning": "诊断推理",
      "missedDiagnoses": [],
      "complications": []
    }
  }
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 节点 ID |
| type | string | 是 | 必须为 `"ending"` |
| ending | object | 是 | 结局详情 |

### Ending 类型

`ending.type` 可以是：

| 值 | 说明 |
|----|------|
| `"correct"` | 正确诊断（最优路径） |
| `"partial"` | 部分正确（有漏诊或延误） |
| `"incorrect"` | 错误诊断 |

## 诊断点（Decision Point）

```json
{
  "id": "dp-1",
  "title": "主诉：头痛",
  "description": "患者是一位35岁的女性...",
  "patientHistory": "既往体健...",
  "physicalExam": "神经系统查体...",
  "vitalSigns": {
    "temperature": "36.8C",
    "bloodPressure": "120/80 mmHg",
    "heartRate": "72 bpm",
    "respiratoryRate": "16 rpm"
  },
  "symptoms": [ ... ]
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 决策点 ID |
| title | string | 是 | 主诉标题 |
| description | string | 是 | 患者基本情况 |
| patientHistory | string | 是 | 现病史和既往史 |
| physicalExam | string | 是 | 体格检查 |
| vitalSigns | object | 是 | 生命体征 |
| symptoms | array | 否 | 症状列表 |

### VitalSigns 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| temperature | string | 是 | 体温 |
| bloodPressure | string | 是 | 血压 |
| heartRate | string | 是 | 心率 |
| respiratoryRate | string | 是 | 呼吸频率 |

### Symptoms 数组

```json
[
  {
    "id": "sym-1",
    "name": "双侧搏动性头痛",
    "description": "头痛位于双侧，呈搏动性"
  }
]
```

## 选项（Options）

```json
[
  {
    "id": "option-1-1",
    "text": "考虑紧张型头痛，建议休息和对症治疗",
    "nextNodeId": "node-2",
    "explanation": "紧张型头痛是最常见的原发性头痛...",
    "clinicalReasoning": "虽然患者描述为搏动性...',
    "isOptimal": false
  }
]
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 选项唯一标识 |
| text | string | 是 | 选项显示文本 |
| nextNodeId | string | 是 | 下一个节点 ID |
| explanation | string | 是 | 医学解释 |
| clinicalReasoning | string | 是 | 临床推理过程 |
| isOptimal | boolean | 是 | 是否为最优选择 |

## 诊断和结局

```json
{
  "id": "end-1",
  "type": "correct",
  "title": "偏头痛诊断",
  "finalDiagnosis": {
    "id": "diag-1",
    "name": "偏头痛",
    "icdCode": "G43.9"
  },
  "treatmentPlan": "1. 急性期：布洛芬\n2. 预防性治疗：美托洛尔",
  "reasoning": "患者为育龄女性，有偏头痛家族史...",
  "missedDiagnoses": [],
  "complications": []
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 结局 ID |
| type | string | 是 | 结局类型：correct/partial/incorrect |
| title | string | 是 | 诊断标题 |
| finalDiagnosis | object | 是 | 最终诊断 |
| treatmentPlan | string | 是 | 治疗方案 |
| reasoning | string | 是 | 诊断推理 |
| missedDiagnoses | string[] | 否 | 漏诊的疾病 |
| complications | string[] | 否 | 并发症 |

## 完整示例

```json
{
  "id": "case-001",
  "title": "头痛患者",
  "description": "一位35岁女性患者主诉头痛，需要进行鉴别诊断。",
  "difficulty": "beginner",
  "specialty": "神经内科",
  "estimatedTimeMinutes": 10,
  "rootNodeId": "node-1",
  "expertPath": ["option-1-2", "option-2-1"],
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
          "bloodPressure": "120/80 mmHg",
          "heartRate": "78 bpm"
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
        },
        {
          "id": "option-1-2",
          "text": "考虑偏头痛",
          "nextNodeId": "node-2",
          "explanation": "偏头痛常见于育龄女性。",
          "clinicalReasoning": "患者为育龄女性，偏头痛是此人群头痛的常见原因。",
          "isOptimal": true
        }
      ]
    },
    "node-2": {
      "id": "node-2",
      "type": "ending",
      "ending": {
        "id": "end-1",
        "type": "correct",
        "title": "偏头痛诊断",
        "finalDiagnosis": {
          "id": "diag-1",
          "name": "偏头痛",
          "icdCode": "G43.9"
        },
        "treatmentPlan": "布洛芬对症治疗",
        "reasoning": "根据病史和体征诊断",
        "missedDiagnoses": [],
        "complications": []
      }
    }
  }
}
```

## 验证

使用 TypeScript 类型定义验证数据结构（参见 `src/types/case.ts`）。

## 最佳实践

1. **使用中文描述**：所有文本字段使用中文
2. **临床准确性**：确保医学信息准确
3. **难度匹配**：正确设置 `difficulty` 字段
4. **专家路径**：为每个案例定义合理的专家路径
5. **详细解释**：提供充分的医学解释和推理
6. **ICD 代码**：使用标准的 ICD-10 诊断代码

## 工具

- **JSONLint**: 验证 JSON 格式
- **VS Code**: 使用 TypeScript 插件获取智能提示

---

如需进一步帮助，请参考 `IDEAS.md` 中的社区贡献部分。