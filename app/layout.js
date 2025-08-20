import './globals.css';
import ReduxProvider from '../components/ReduxProvider';
import ErrorBoundary from '../components/ErrorBoundary';

export const metadata = {
  title: 'Student Management Portal',
  description: 'Comprehensive student management system with dashboard, profiles, and analytics',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          <ReduxProvider>
            {children}
          </ReduxProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}