import { useState, useMemo } from 'react';
import { GridContainer } from '@trussworks/react-uswds';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { CaseList } from './components/CaseList';
import { CaseDetail } from './components/CaseDetail';
import type { Case, CaseStatus, CaseType } from './types';
import { mockCases, currentUser } from './data/mockData';

function App() {
  const [cases, setCases] = useState<Case[]>(mockCases);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [statusFilter, setStatusFilter] = useState<CaseStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<CaseType | 'all'>('all');

  const filteredCases = useMemo(() => {
    return cases.filter((caseItem) => {
      const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter;
      const matchesType = typeFilter === 'all' || caseItem.type === typeFilter;
      return matchesStatus && matchesType;
    });
  }, [cases, statusFilter, typeFilter]);

  const handleUpdateCase = (updatedCase: Case) => {
    setCases((prevCases) =>
      prevCases.map((c) => (c.id === updatedCase.id ? updatedCase : c))
    );
    setSelectedCase(updatedCase);
  };

  const handleClearFilters = () => {
    setStatusFilter('all');
    setTypeFilter('all');
  };

  return (
    <div className="App">
      <Header user={currentUser} />
      <GridContainer>
        <div className="margin-top-3">
          {selectedCase ? (
            <CaseDetail
              caseItem={selectedCase}
              onClose={() => setSelectedCase(null)}
              onUpdateCase={handleUpdateCase}
            />
          ) : (
            <>
              <h1>Case Management Dashboard</h1>
              <p className="usa-intro">
                Review and manage permit and license applications from government constituents.
              </p>

              <div className="margin-top-3 margin-bottom-3">
                <FilterBar
                  statusFilter={statusFilter}
                  typeFilter={typeFilter}
                  onStatusChange={setStatusFilter}
                  onTypeChange={setTypeFilter}
                  onClearFilters={handleClearFilters}
                />
              </div>

              <CaseList cases={filteredCases} onSelectCase={setSelectedCase} />
            </>
          )}
        </div>
      </GridContainer>
    </div>
  );
}

export default App;
