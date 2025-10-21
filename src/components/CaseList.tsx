import type { Case } from '../types';
import { CaseCard } from './CaseCard';

interface CaseListProps {
  cases: Case[];
  onSelectCase: (caseItem: Case) => void;
}

export function CaseList({ cases, onSelectCase }: CaseListProps) {
  if (cases.length === 0) {
    return (
      <div className="usa-alert usa-alert--info">
        <div className="usa-alert__body">
          <p className="usa-alert__text">No cases match the current filters.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2>Cases ({cases.length})</h2>
      <div className="grid-row">
        {cases.map((caseItem) => (
          <div key={caseItem.id} className="tablet:grid-col-12">
            <CaseCard caseItem={caseItem} onSelect={onSelectCase} />
          </div>
        ))}
      </div>
    </div>
  );
}
