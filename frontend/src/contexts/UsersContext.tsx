import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: number;
  name: string;
  role: string;
  status: string;
}

interface UsersContextType {
  users: User[];
  updateUser: (id: number, field: keyof User, value: string) => void;
}

const UsersContext = createContext<UsersContextType | undefined>(undefined);

export const useUsers = () => {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error('useUsers must be used within a UsersProvider');
  }
  return context;
};

export const UsersProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'John Doe', role: 'Sarpanch', status: 'Active' },
    { id: 2, name: 'Jane Smith', role: 'Gram Sevak', status: 'Active' },
    { id: 3, name: 'Bob Johnson', role: 'Member', status: 'Inactive' },
  ]);

  const updateUser = (id: number, field: keyof User, value: string) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === id ? { ...user, [field]: value } : user
      )
    );
  };

  return (
    <UsersContext.Provider value={{ users, updateUser }}>
      {children}
    </UsersContext.Provider>
  );
};