import { Header as USWDSHeader, Title, NavMenuButton } from '@trussworks/react-uswds';
import type { User } from '../types';

interface HeaderProps {
  user: User;
}

export function Header({ user }: HeaderProps) {
  return (
    <USWDSHeader basic>
      <div className="usa-nav-container">
        <div className="usa-navbar">
          <Title>Case Management System</Title>
          <NavMenuButton label="Menu" onClick={() => {}} />
        </div>
        <div className="usa-nav">
          <div className="usa-nav__secondary">
            <span className="usa-nav__secondary-item">
              {user.name} ({user.role})
            </span>
          </div>
        </div>
      </div>
    </USWDSHeader>
  );
}
