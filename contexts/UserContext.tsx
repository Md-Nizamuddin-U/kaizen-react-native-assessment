import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

export interface UserProfile {
  phone: string;
  firstName: string;
  lastName: string;
  email: string;
}

const emptyProfile: UserProfile = {
  phone: '',
  firstName: '',
  lastName: '',
  email: '',
};

interface UserContextValue {
  user: UserProfile;
  fullName: string;
  initials: string;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

function getFullName(user: UserProfile) {
  return `${user.firstName} ${user.lastName}`.trim();
}

function getInitials(user: UserProfile) {
  const fullName = getFullName(user);
  if (!fullName) return 'U';

  return fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function UserProvider({ children }: PropsWithChildren) {
  const [user, setUserState] = useState<UserProfile>(emptyProfile);

  const value = useMemo(
    () => ({
      user,
      fullName: getFullName(user),
      initials: getInitials(user),
      setUser: setUserState,
      clearUser: () => setUserState(emptyProfile),
    }),
    [user],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be used inside UserProvider');
  }

  return context;
}
