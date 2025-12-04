import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/unauth-page')({
  component: UnauthorizedPage,
});

function UnauthorizedPage() {
  return (
    <div>
      <h1>Unauthorized Access</h1>
      <p>You don't have permission to access this page.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}