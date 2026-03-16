import { describe, it, expect } from 'vitest';
import {
  DecisionPoint,
  Option,
  Ending,
  Symptom,
  Diagnosis,
} from '../types/case';

// 模拟数据用于测试
const mockSymptom: Symptom = {
  id: 'sym-1',
  name: '头痛',
  description: '双侧搏动性头痛',
};

const mockDiagnosis: Diagnosis = {
  id: 'diag-1',
  name: '偏头痛',
  icdCode: 'G43.9',
};

const mockOption: Option = {
  id: 'opt-1',
  text: '考虑偏头痛',
  nextNodeId: 'node-2',
  explanation: '偏头痛是常见原因',
  clinicalReasoning: '基于患者性别和症状',
  isOptimal: true,
};

const mockDecisionPoint: DecisionPoint = {
  id: 'dp-1',
  title: '头痛评估',
  description: '患者主诉头痛',
  patientHistory: '无特殊病史',
  physicalExam: '神经系统查体正常',
  vitalSigns: { temperature: '36.8C' },
  symptoms: [mockSymptom],
};

const mockEnding: Ending = {
  id: 'end-1',
  type: 'correct',
  title: '偏头痛诊断',
  finalDiagnosis: mockDiagnosis,
  treatmentPlan: '休息和对症治疗',
  reasoning: '临床表现典型',
  missedDiagnoses: [],
  complications: [],
};

const mockCase: Case = {
  id: 'test-001',
  title: '测试案例',
  description: '用于测试的案例',
  difficulty: 'beginner' as const,
  specialty: '测试科',
  estimatedTimeMinutes: 5,
  rootNodeId: 'node-1',
  nodes: {
    'node-1': {
      id: 'node-1',
      type: 'decision',
      decisionPoint: mockDecisionPoint,
      options: [mockOption],
    },
    'node-2': {
      id: 'node-2',
      type: 'ending',
      ending: mockEnding,
    },
  },
};

describe('Case Types', () => {
  describe('Symptom', () => {
    it('should have valid symptom structure', () => {
      expect(mockSymptom.id).toBe('sym-1');
      expect(mockSymptom.name).toBe('头痛');
      expect(mockSymptom.description).toBe('双侧搏动性头痛');
    });
  });

  describe('Diagnosis', () => {
    it('should have valid diagnosis structure', () => {
      expect(mockDiagnosis.id).toBe('diag-1');
      expect(mockDiagnosis.name).toBe('偏头痛');
      expect(mockDiagnosis.icdCode).toBe('G43.9');
    });
  });

  describe('Option', () => {
    it('should have valid option structure', () => {
      expect(mockOption.id).toBe('opt-1');
      expect(mockOption.text).toBe('考虑偏头痛');
      expect(mockOption.nextNodeId).toBe('node-2');
      expect(mockOption.explanation).toBe('偏头痛是常见原因');
      expect(mockOption.clinicalReasoning).toBe('基于患者性别和症状');
      expect(mockOption.isOptimal).toBe(true);
    });

    it('should support non-optimal options', () => {
      const nonOptimalOption: Option = {
        ...mockOption,
        id: 'opt-2',
        isOptimal: false,
      };
      expect(nonOptimalOption.isOptimal).toBe(false);
    });
  });

  describe('DecisionPoint', () => {
    it('should have valid decision point structure', () => {
      expect(mockDecisionPoint.id).toBe('dp-1');
      expect(mockDecisionPoint.title).toBe('头痛评估');
      expect(mockDecisionPoint.description).toBe('患者主诉头痛');
      expect(mockDecisionPoint.patientHistory).toBe('无特殊病史');
      expect(mockDecisionPoint.physicalExam).toBe('神经系统查体正常');
      expect(mockDecisionPoint.symptoms).toHaveLength(1);
    });

    it('should support optional fields', () => {
      const minimalDecisionPoint: DecisionPoint = {
        id: 'dp-minimal',
        title: 'Minimal',
        description: 'Minimal description',
        patientHistory: undefined,
        physicalExam: undefined,
        vitalSigns: undefined,
        symptoms: [],
      };
      expect(minimalDecisionPoint.patientHistory).toBeUndefined();
    });
  });

  describe('Ending', () => {
    it('should have valid ending structure', () => {
      expect(mockEnding.id).toBe('end-1');
      expect(mockEnding.type).toBe('correct');
      expect(mockEnding.title).toBe('偏头痛诊断');
      expect(mockEnding.finalDiagnosis.name).toBe('偏头痛');
      expect(mockEnding.treatmentPlan).toBe('休息和对症治疗');
      expect(mockEnding.reasoning).toBe('临床表现典型');
    });

    it('should support different ending types', () => {
      const types = ['correct', 'incorrect', 'partial', 'incomplete'] as const;
      types.forEach((type) => {
        const ending: Ending = {
          ...mockEnding,
          id: `end-${type}`,
          type: type,
        };
        expect(ending.type).toBe(type);
      });
    });

    it('should support additional missed diagnoses', () => {
      const additionalDiagnoses: Diagnosis[] = [
        {
          id: 'diag-2',
          name: '紧张型头痛',
          icdCode: 'G44.2',
        },
      ];
      const endingWithMissed: Ending = {
        ...mockEnding,
        missedDiagnoses: additionalDiagnoses,
      };
      expect(endingWithMissed.missedDiagnoses).toHaveLength(1);
    });
  });

  describe('Case', () => {
    it('should have valid case structure', () => {
      expect(mockCase.id).toBe('test-001');
      expect(mockCase.title).toBe('测试案例');
      expect(mockCase.description).toBe('用于测试的案例');
      expect(mockCase.difficulty).toBe('beginner');
      expect(mockCase.specialty).toBe('测试科');
      expect(mockCase.estimatedTimeMinutes).toBe(5);
      expect(mockCase.rootNodeId).toBe('node-1');
      expect(Object.keys(mockCase.nodes)).toHaveLength(2);
    });

    it('should support different difficulty levels', () => {
      const difficulties = ['beginner', 'intermediate', 'expert'] as const;
      difficulties.forEach((difficulty) => {
        const caseWithDifficulty: Case = {
          ...mockCase,
          difficulty: difficulty,
        };
        expect(caseWithDifficulty.difficulty).toBe(difficulty);
      });
    });
  });
});

// 验证函数测试
describe('Validation Functions', () => {
  function validateSymptom(symptom: Symptom): boolean {
    return (
      typeof symptom.id === 'string' &&
      typeof symptom.name === 'string' &&
      symptom.id.length > 0 &&
      symptom.name.length > 0
    );
  }

  function validateOption(option: Option): boolean {
    return (
      typeof option.id === 'string' &&
      typeof option.text === 'string' &&
      typeof option.nextNodeId === 'string' &&
      typeof option.explanation === 'string' &&
      typeof option.clinicalReasoning === 'string' &&
      option.id.length > 0 &&
      option.text.length > 0 &&
      option.nextNodeId.length > 0
    );
  }

  it('should validate symptom correctly', () => {
    expect(validateSymptom(mockSymptom)).toBe(true);
    expect(validateSymptom({ id: '', name: '' })).toBe(false);
  });

  it('should validate option correctly', () => {
    expect(validateOption(mockOption)).toBe(true);
    expect(
      validateOption({
        id: '',
        text: '',
        nextNodeId: '',
        explanation: '',
        clinicalReasoning: '',
      })
    ).toBe(false);
  });
});

// 重新导入 Case 类型用于测试
type Case = {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  specialty: string;
  estimatedTimeMinutes: number;
  rootNodeId: string;
  nodes: Record<string, any>;
};
