import { Option } from '../types/case';

interface QuestionCardProps {
  question: {
    title: string;
    description: string;
    patientHistory?: string;
    physicalExam?: string;
    vitalSigns?: Record<string, string | number>;
    symptoms?: { id: string; name: string; description?: string }[];
  };
  options: Option[];
  onSelectOption: (optionId: string, index: number) => void;
}

function VitalSignsDisplay({ vitalSigns }: { vitalSigns?: Record<string, string | number> }) {
  if (!vitalSigns) return null;

  const formatValue = (key: string, value: string | number) => {
    if (key.toLowerCase().includes('temperature')) return `${value} °C`;
    if (key.toLowerCase().includes('bloodpressure')) return `${value} mmHg`;
    if (key.toLowerCase().includes('heartrate')) return `${value} bpm`;
    if (key.toLowerCase().includes('respiratoryrate')) return `${value} rpm`;
    return String(value);
  };

  return (
    <div className="vital-signs bg-blue-50 rounded-lg p-4 mb-4">
      <h4 className="font-semibold text-blue-900 mb-2">生命体征</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {Object.entries(vitalSigns).map(([key, value]) => (
          <div key={key} className="text-sm">
            <span className="text-gray-600">{key}:</span>{' '}
            <span className="font-medium">{formatValue(key, value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SymptomsDisplay({ symptoms }: { symptoms?: { id: string; name: string; description?: string }[] }) {
  if (!symptoms || symptoms.length === 0) return null;

  return (
    <div className="symptoms bg-red-50 rounded-lg p-4 mb-4">
      <h4 className="font-semibold text-red-900 mb-2">症状体征</h4>
      <ul className="space-y-1">
        {symptoms.map((symptom) => (
          <li key={symptom.id} className="text-sm text-gray-700">
            <span className="font-medium">{symptom.name}</span>
            {symptom.description && <span className="text-gray-500"> - {symptom.description}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function QuestionCard({
  question,
  options,
  onSelectOption,
}: QuestionCardProps) {
  return (
    <div className="question-card bg-white rounded-xl shadow-md overflow-hidden">
      {/* Keyboard Shortcut Hints */}
      <div className="keyboard-hints flex items-center justify-center gap-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
        <div className="flex items-center text-xs text-blue-600">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-blue-100 font-mono font-bold mr-1.5 text-blue-700">
            1
          </span>
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-blue-100 font-mono font-bold mr-1.5 text-blue-700">
            2
          </span>
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-blue-100 font-mono font-bold mr-1.5 text-blue-700">
            3
          </span>
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-blue-100 font-mono font-bold mr-1.5 text-blue-700">
            4
          </span>
          <span className="ml-2 font-medium">选择选项</span>
        </div>
        <div className="w-px h-4 bg-blue-200"></div>
        <div className="flex items-center text-xs text-blue-600">
          <kbd className="px-1.5 py-0.5 rounded bg-blue-100 font-mono font-bold mr-1 text-blue-700">
            Esc
          </kbd>
          <span className="font-medium">关闭弹窗</span>
        </div>
      </div>

      {/* 问题标题 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
        <h2 className="text-2xl font-bold">{question.title}</h2>
        <p className="text-blue-100 mt-2">{question.description}</p>
      </div>

      {/* 患者病史 */}
      {question.patientHistory && (
        <div className="patient-history bg-gray-50 p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">病史</h3>
          <p className="text-gray-600 text-sm">{question.patientHistory}</p>
        </div>
      )}

      {/* 体格检查 */}
      {question.physicalExam && (
        <div className="physical-exam bg-gray-50 p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">体格检查</h3>
          <p className="text-gray-600 text-sm">{question.physicalExam}</p>
        </div>
      )}

      {/* 生命体征 */}
      {question.vitalSigns && <VitalSignsDisplay vitalSigns={question.vitalSigns} />}

      {/* 症状体征 */}
      {question.symptoms && <SymptomsDisplay symptoms={question.symptoms} />}

      {/* 选项区域 */}
      <div className="options p-6">
        <h3 className="font-semibold text-gray-800 mb-4">请选择你的诊断决策：</h3>
        <div className="space-y-3">
          {options.map((option, index) => (
            <button
              key={option.id}
              onClick={() => onSelectOption(option.id, index)}
              className="w-full text-left p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg transition-all duration-200 group hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label={`选项 ${index + 1}: ${option.text}`}
            >
              <div className="flex items-start">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold mr-3 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-200">
                  {index + 1}
                </span>
                <span className="text-gray-700">{option.text}</span>
                {/* Keyboard shortcut indicator */}
                <span className="ml-auto hidden sm:inline-flex items-center justify-center px-2 py-1 rounded bg-gray-200 text-gray-600 text-xs font-mono font-bold">
                  {index + 1}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
