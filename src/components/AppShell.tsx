import type { ReactNode } from 'react';
import TopNav from './TopNav';

interface AppShellProps {
  children: ReactNode;
}

const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="app-shell">
      <TopNav />
      <main className="main-content">{children}</main>
    </div>
  );
};

export default AppShell;
