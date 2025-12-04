import { Navigate, useLocation } from "@tanstack/react-router";
interface User{
  id: string;
  name:string;
  role: 'admin' | 'customer';
}

interface Auth {
  isAuthenticated: boolean;
  user: User | null;
  children?: React.ReactNode;
}

export const CheckAuth = ({ isAuthenticated, user, children }: Auth) => {
  const location = useLocation();
  if (
    !isAuthenticated &&
    !(location.pathname.includes("/login") ||location.pathname.includes("/register"))
  ) {
    return <Navigate to="/auth/login" />;
  }

  if(isAuthenticated && (location.pathname.includes('/login') || location.pathname.includes('/register'))){
    if(user?.role === 'admin'){
        return <Navigate to="/admin/dashboard" />
    }else{
        return <Navigate to="/shop/home" />
    }
  }
  if(isAuthenticated && user?.role === 'admin' && location.pathname.includes('admin')){
    return<Navigate to="/unauth-page" />
  }


  if(isAuthenticated && user?.role ==='admin' && location.pathname.includes('shop')){
    return <Navigate to="/admin/dashboard" />
  }



  return (
    <div>
      <p>User: {user?.name}</p>
      <p>Status: {isAuthenticated ? "Logged In" : "Logged Out"}</p>
      {children}
    </div>
  );
};
