import { useState } from 'react';
import {
  Button,
  ButtonGroup,
  Label,
  Textarea,
  Tag,
  Alert,
} from '@trussworks/react-uswds';
import type { Case, CaseStatus } from '../types';

interface CaseDetailProps {
  caseItem: Case;
  onClose: () => void;
  onUpdateCase: (updatedCase: Case) => void;
}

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

export function CaseDetail({ caseItem, onClose, onUpdateCase }: CaseDetailProps) {
  const [notes, setNotes] = useState(caseItem.notes);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleStatusUpdate = (newStatus: CaseStatus) => {
    const updatedCase: Case = {
      ...caseItem,
      status: newStatus,
      notes,
      reviewedBy: 'Jane Reviewer',
      reviewedDate: new Date().toISOString().split('T')[0],
    };
    onUpdateCase(updatedCase);
    setAlertMessage(`Case status updated to ${statusLabels[newStatus]}`);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <div className="usa-prose">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Case Details</h1>
        <Button type="button" onClick={onClose} unstyled>
          Close
        </Button>
      </div>

      {showAlert && (
        <Alert type="success" heading="Success" headingLevel="h4">
          {alertMessage}
        </Alert>
      )}

      <div className="usa-card usa-card--header-first">
        <div className="usa-card__container">
          <div className="usa-card__header">
            <h2 className="usa-card__heading">{caseItem.caseNumber}</h2>
          </div>
          <div className="usa-card__body">
            <div className="grid-row grid-gap">
              <div className="tablet:grid-col-6">
                <p>
                  <strong>Status:</strong>{' '}
                  <Tag className="margin-left-1">{statusLabels[caseItem.status]}</Tag>
                </p>
                <p>
                  <strong>Type:</strong> {typeLabels[caseItem.type]}
                </p>
                <p>
                  <strong>Priority:</strong>{' '}
                  <span className={`text-${caseItem.priority === 'high' ? 'error' : caseItem.priority === 'medium' ? 'warning' : 'success'}`}>
                    {caseItem.priority.toUpperCase()}
                  </span>
                </p>
              </div>
              <div className="tablet:grid-col-6">
                <p>
                  <strong>Submitted:</strong> {new Date(caseItem.submittedDate).toLocaleDateString()}
                </p>
                {caseItem.reviewedBy && (
                  <>
                    <p>
                      <strong>Reviewed By:</strong> {caseItem.reviewedBy}
                    </p>
                    <p>
                      <strong>Review Date:</strong>{' '}
                      {caseItem.reviewedDate && new Date(caseItem.reviewedDate).toLocaleDateString()}
                    </p>
                  </>
                )}
              </div>
            </div>

            <hr />

            <h3>Applicant Information</h3>
            <p>
              <strong>Name:</strong> {caseItem.applicantName}
            </p>
            <p>
              <strong>Email:</strong> {caseItem.applicantEmail}
            </p>

            <hr />

            <h3>Application Details</h3>
            <p>{caseItem.description}</p>

            <h4>Documents</h4>
            <ul>
              {caseItem.documents.map((doc, index) => (
                <li key={index}>{doc}</li>
              ))}
            </ul>

            <hr />

            <h3>Reviewer Notes</h3>
            <Label htmlFor="notes">Add or update notes about this case</Label>
            <Textarea
              id="notes"
              name="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
            />

            <div className="margin-top-3">
              <h3>Actions</h3>
              <ButtonGroup type="default">
                <Button
                  type="button"
                  onClick={() => handleStatusUpdate('under_review')}
                  disabled={caseItem.status === 'under_review'}
                >
                  Start Review
                </Button>
                <Button
                  type="button"
                  onClick={() => handleStatusUpdate('needs_info')}
                  disabled={caseItem.status === 'needs_info'}
                  outline
                >
                  Request Info
                </Button>
                <Button
                  type="button"
                  onClick={() => handleStatusUpdate('approved')}
                  disabled={caseItem.status === 'approved'}
                  className="usa-button--success"
                >
                  Approve
                </Button>
                <Button
                  type="button"
                  onClick={() => handleStatusUpdate('rejected')}
                  disabled={caseItem.status === 'rejected'}
                  className="usa-button--secondary"
                >
                  Reject
                </Button>
              </ButtonGroup>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
