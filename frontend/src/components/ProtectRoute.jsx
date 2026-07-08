import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { setUser } from '@/store/slices/userSlice';

export const ProtectRoute = ({ children, role }) => {
  const dispatch = useDispatch();
  const { currentUser, currentRole } = useSelector((state) => state.user);

  useEffect(() => {
    const user = localStorage.getItem('user');
    const userRole = localStorage.getItem('role');
    if (user && userRole) {
      dispatch(setUser({ user: JSON.parse(user), role: userRole }));
    }
  }, [dispatch]);

  if (!currentUser) {
    return <Navigate to="/choose" />;
  }

  if (currentRole !== role) {
    return <Navigate to="/choose" />;
  }

  return children;
};