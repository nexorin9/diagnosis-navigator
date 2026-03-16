# Diagnosis Navigator

**Diagnosis Navigator** is an interactive clinical decision visualization tool for medical education. It uses Case-Based Reasoning (CBR) and game-like decision trees to help medical students understand the diagnostic reasoning process.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/your-username/diagnosis-navigator)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-orange)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

---

## Features

- **Interactive Decision Tree**: Explore different clinical pathways by selecting diagnostic steps
- **Case-Based Learning**: Decision training based on real clinical cases
- **Instant Feedback**: Each choice provides detailed explanations and clinical reasoning
- **Expert Path Comparison**: Compare your diagnostic path with expert recommendations
- **Progress Tracking**: Record completion status and scores for each case
- **Difficulty Levels**: Cases are divided into beginner, intermediate, and expert levels
- **Visual Tree Diagram**: Render decision trees with D3.js, showing current progress and available paths
- **Local Persistence**: Save learning progress using localStorage

---

## Quick Start

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Visit http://localhost:5173 to view the application.

### Build Production Version

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Tests

```bash
npm run test
```

### Run E2E Tests

```bash
npm run test:e2e
```

### Run Linting

```bash
npm run lint
```

---

## Tech Stack

### Frontend Framework
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool

### Visualization
- **D3.js** - Decision tree visualization rendering

### Testing
- **Vitest** - Unit tests
- **React Testing Library** - Component tests
- **Playwright** - E2E tests

### Styling
- **Tailwind CSS** - Atomic CSS framework

---

## Project Structure

```
diagnosis-navigator/
├── src/
│   ├── components/              # React components
│   │   ├── CaseLibrary.tsx      # Case library selection interface
│   │   ├── CaseView.tsx         # Case main view
│   │   ├── QuestionCard.tsx     # Question card component
│   │   ├── DecisionTreeVisual.tsx  # Decision tree visualization
│   │   ├── ExplanationPanel.tsx  # Explanation panel
│   │   ├── ExplanationModal.tsx  # Explanation modal
│   │   ├── ProgressTracker.tsx   # Progress tracker
│   │   ├── NavigationControls.tsx # Navigation control buttons
│   │   ├── EndingCard.tsx        # Ending card
│   │   └── ...
│   ├── data/                    # Case data (JSON)
│   │   ├── case-001-headache.json
│   │   ├── case-002-chest-pain.json
│   │   ├── case-003-abdominal-pain.json
│   │   ├── case-004-possible-case.json
│   │   ├── sampleCase.json      # Sample case
│   │   ├── sampleCases.ts       # Sample case index
│   │   ├── explanations.ts      # Explanation templates
│   │   └── index.ts             # Data index
│   ├── logic/                   # Business logic
│   │   └── decisionTreeEngine.ts  # Decision tree engine
│   ├── types/                   # TypeScript type definitions
│   │   ├── case.ts              # Case-related types
│   │   └── decision-tree.ts     # Decision tree-related types
│   ├── __tests__/               # Integration tests
│   │   ├── navigation.test.ts   # Navigation tests
│   │   └── scoring.test.ts      # Scoring tests
│   ├── styles/                  # Style files
│   │   ├── theme.ts             # Theme configuration
│   │   └── responsive.css       # Responsive styles
│   ├── test/                    # Test configuration
│   │   └── setup.ts
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Entry file
│   └── index.css                # Global styles
├── dist/                        # Build output directory (generated)
├── public/                      # Public resources
│   └── cases/                   # Public case resources
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

---

## Case Data Format

Case data is stored in JSON format in the `src/data/` directory:

```json
{
  "id": "case-001",
  "title": "Headache Patient",
  "description": "A 35-year-old female patient presents with headache and requires differential diagnosis.",
  "difficulty": "beginner",
  "specialty": "Neurology",
  "estimatedTimeMinutes": 10,
  "rootNodeId": "node-1",
  "expertPath": ["option-1-2", "option-2-1", "option-3-1"],
  "nodes": {
    "node-1": {
      "id": "node-1",
      "type": "decision",
      "decisionPoint": {
        "id": "dp-1",
        "title": "Chief Complaint: Headache",
        "description": "The patient is a 35-year-old female presenting with a 2-day history of headache.",
        "patientHistory": "The patient has no history of hypertension or other significant medical conditions.",
        "physicalExam": "Neurological examination reveals no obvious abnormalities.",
        "vitalSigns": {
          "temperature": "36.8C",
          "bloodPressure": "120/80 mmHg"
        },
        "symptoms": [
          {
            "id": "sym-1",
            "name": "Bilateral Pulsating Headache",
            "description": "Headache is bilateral and pulsating in nature"
          }
        ]
      },
      "options": [
        {
          "id": "option-1-1",
          "text": "Consider Tension-Type Headache",
          "nextNodeId": "node-2",
          "explanation": "Tension-type headache is the most common primary headache.",
          "clinicalReasoning": "Although the patient describes it as pulsating, tension-type headache can present similarly.",
          "isOptimal": false
        }
      ]
    }
  }
}
```

### Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Unique case identifier |
| title | string | Yes | Case title |
| description | string | Yes | Case description |
| difficulty | string | Yes | Difficulty level: beginner/intermediate/expert |
| specialty | string | Yes | Medical specialty: Neurology, Cardiology, Gastroenterology, etc. |
| estimatedTimeMinutes | number | Yes | Estimated completion time (in minutes) |
| rootNodeId | string | Yes | Root node ID |
| expertPath | string[] | No | Expert path (array of optimal option IDs) |
| nodes | object | Yes | Dictionary of nodes |

### Node Types

#### Decision Node
- `type`: "decision"
- Contains `decisionPoint` and multiple `options`

#### Ending Node
- `type`: "ending"
- Contains `ending` object with `type`: "correct"/"partial"/"incorrect"

### Option Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | Yes | Option ID |
| text | string | Yes | Option text |
| nextNodeId | string | Yes | Next node ID |
| explanation | string | Yes | Explanation |
| clinicalReasoning | string | Yes | Clinical reasoning |
| isOptimal | boolean | Yes | Whether this is the optimal choice |

---

## Usage Guide

### 1. Start the Application

After running `npm run dev`, the application starts at http://localhost:5173.

### 2. Select a Case

After launching, the case library interface displays all available clinical cases.

![Case Library](public/screenshot-library.png)

### 3. Begin Diagnosis

After clicking any case card, you enter the case details page:

- View patient information (chief complaint, history, physical exam)
- Read options and make diagnostic decisions
- Each option provides detailed explanations and clinical reasoning

### 4. View Explanations

After clicking any option, a modal displays:

- **Explanation**: Medical explanation for this choice
- **Clinical Reasoning**: Clinical reasoning process
- **Why Correct/Incorrect**: Analysis of the choice's merits and drawbacks

### 5. View Progress

The top progress bar shows current position:

- Number of decision points completed / total decision points
- Current score / optimal score
- Score color indicators:
  - 🟢 Green: 90%+ (Excellent)
  - 🔵 Blue: 75-89% (Good)
  - 🟦 Indigo: 60-74% (Pass)
  - 🟡 Yellow: 40-59% (Needs Improvement)

### 6. View Expert Path

On the ending page, click "Expert Path Comparison" to view:

- Your diagnostic path
- The expert-recommended optimal path
- Matching statistics

### 7. Restart

Click "Restart" on the ending page or reselect the same case from the case library to reset progress.

---

## Technical Details

### Build Configuration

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

### Theme Configuration

```typescript
// src/styles/theme.ts
export const theme = {
  colors: {
    primary: '#3b82f6',   // Blue
    success: '#22c55e',   // Green
    warning: '#eab308',   // Yellow
    error: '#ef4444',     // Red
  },
  difficultyColors: {
    beginner: '#22c55e',    // Green
    intermediate: '#eab308', // Yellow
    expert: '#ef4444',      // Red
  },
};
```

### Decision Tree Engine API

```typescript
class DecisionTreeEngine {
  initializeCase(caseId: string): boolean;        // Initialize case
  navigate(optionIndex: number): NavigationResult; // Make a choice
  getAvailableOptions(): Option[];                // Get current options
  getHistory(): DecisionHistory[];                // Get decision history
  getScore(): number;                             // Get current score
  getOptimalScore(): number;                      // Get optimal score
  getExpertComparison(): ExpertComparison;        // Expert path comparison
  reset(): void;                                  // Reset engine
}
```

---

## Development Guide

### Contribution Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Adding New Cases

1. Create a new JSON file in `src/data/` (e.g., `case-005-.json`)
2. Populate data following the [Case Data Format](#case-data-format)
3. Export the new case in `src/data/index.ts`
4. Run `npm run dev` to verify the case displays correctly

### Testing

```bash
# Unit tests
npm run test

# Tests with coverage report
npm run test:coverage

# E2E tests
npm run test:e2e

# Linting
npm run lint
```

---

## Contributing

Issues and Pull Requests are welcome!

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Support the Author

If you find this project helpful, feel free to buy me a coffee! ☕

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| Chain | Address |
|-------|---------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
