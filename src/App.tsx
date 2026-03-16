import { useState } from 'react';
import CaseLibrary from './components/CaseLibrary';
import CaseView from './components/CaseView';

function App() {
  const [currentCaseId, setCurrentCaseId] = useState<string | null>(null);

  return (
    <div className="app min-h-screen bg-gray-50">
      {!currentCaseId ? (
        <CaseLibrary onSelectCase={setCurrentCaseId} />
      ) : (
        <CaseView caseId={currentCaseId} onBackToLibrary={() => setCurrentCaseId(null)} />
      )}
    </div>
  );
}

export default App;
