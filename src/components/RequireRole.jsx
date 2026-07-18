import { Navigate } from 'react-router-dom';
import { useAppState } from '../state/AppContext.jsx';

export default function RequireRole({ role, children }) {
  const { role: currentRole, verified } = useAppState();
  if (currentRole !== role || !verified) {
    return <Navigate to="/" replace />;
  }
  return children;
}
