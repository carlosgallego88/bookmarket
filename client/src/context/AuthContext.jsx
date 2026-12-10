import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import {
  getProfile,
  login as loginRequest
} from '../services/authService';

const AuthContext =
  createContext();

export const AuthProvider = ({
  children
}) => {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token =
        localStorage.getItem(
          'token'
        );

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile =
          await getProfile();

        setUser(profile);
      } catch {
        localStorage.removeItem(
          'token'
        );

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (
    email,
    password
  ) => {
    const data =
      await loginRequest({
        email,
        password
      });

    localStorage.setItem(
      'token',
      data.token
    );

    setUser(data.user);

    return data;
  };

  const logout = () => {
    localStorage.removeItem(
      'token'
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  return useContext(
    AuthContext
  );
};