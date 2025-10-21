import { Card, CardHeader, CardBody, CardFooter, Tag, Button } from '@trussworks/react-uswds';
import type { Case } from '../types';

interface CaseCardProps {
  caseItem: Case;
  onSelect: (caseItem: Case) => void;
}

const statusColors: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
  pending: 'info',
  under_review: 'warning',
  approved: 'success',
  rejected: 'error',
  needs_info: 'warning',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  needs_info: 'Needs Info',
};

const typeLabels: Record<string, string> = {
  business_license: 'Business License',
  building_permit: 'Building Permit',
  liquor_license: 'Liquor License',
  health_permit: 'Health Permit',
  special_event: 'Special Event',
};

const priorityColors: Record<string, 'success' | 'warning' | 'error'> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
};

export function CaseCard({ caseItem, onSelect }: CaseCardProps) {
  return (
    <Card containerProps={{ className: 'margin-bottom-2' }}>
      <CardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 className="usa-card__heading">{caseItem.caseNumber}</h3>
          <div>
            <Tag className={`bg-${statusColors[caseItem.status]}`}>
              {statusLabels[caseItem.status]}
            </Tag>
            <Tag className={`bg-${priorityColors[caseItem.priority]} margin-left-1`}>
              {caseItem.priority.toUpperCase()}
            </Tag>
          </div>
        </div>
      </CardHeader>
      <CardBody>
        <p>
          <strong>Applicant:</strong> {caseItem.applicantName}
        </p>
        <p>
          <strong>Type:</strong> {typeLabels[caseItem.type]}
        </p>
        <p>
          <strong>Submitted:</strong> {new Date(caseItem.submittedDate).toLocaleDateString()}
        </p>
        <p>
          <strong>Description:</strong> {caseItem.description}
        </p>
        {caseItem.reviewedBy && (
          <p>
            <strong>Reviewed By:</strong> {caseItem.reviewedBy} on{' '}
            {caseItem.reviewedDate && new Date(caseItem.reviewedDate).toLocaleDateString()}
          </p>
        )}
      </CardBody>
      <CardFooter>
        <Button type="button" onClick={() => onSelect(caseItem)}>
          Review Case
        </Button>
      </CardFooter>
    </Card>
  );
}
