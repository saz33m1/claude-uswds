import { Label, Select, Button, ButtonGroup } from '@trussworks/react-uswds';
import type { CaseStatus, CaseType } from '../types';

interface FilterBarProps {
  statusFilter: CaseStatus | 'all';
  typeFilter: CaseType | 'all';
  onStatusChange: (status: CaseStatus | 'all') => void;
  onTypeChange: (type: CaseType | 'all') => void;
  onClearFilters: () => void;
}

export function FilterBar({
  statusFilter,
  typeFilter,
  onStatusChange,
  onTypeChange,
  onClearFilters,
}: FilterBarProps) {
  return (
    <div className="usa-form">
      <div className="grid-row grid-gap">
        <div className="tablet:grid-col-4">
          <Label htmlFor="status-filter">Status</Label>
          <Select
            id="status-filter"
            name="status-filter"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as CaseStatus | 'all')}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="needs_info">Needs Information</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </Select>
        </div>
        <div className="tablet:grid-col-4">
          <Label htmlFor="type-filter">Type</Label>
          <Select
            id="type-filter"
            name="type-filter"
            value={typeFilter}
            onChange={(e) => onTypeChange(e.target.value as CaseType | 'all')}
          >
            <option value="all">All Types</option>
            <option value="business_license">Business License</option>
            <option value="building_permit">Building Permit</option>
            <option value="liquor_license">Liquor License</option>
            <option value="health_permit">Health Permit</option>
            <option value="special_event">Special Event</option>
          </Select>
        </div>
        <div className="tablet:grid-col-4">
          <Label htmlFor="clear-filters">&nbsp;</Label>
          <ButtonGroup type="default">
            <Button type="button" onClick={onClearFilters} outline>
              Clear Filters
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
}
