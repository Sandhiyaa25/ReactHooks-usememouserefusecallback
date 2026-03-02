import { createContext, useContext, useState } from 'react';

const PatientContext = createContext();

export function PatientProvider({ children }) {
 
 const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : { name: '', email: '' };
});
  return (
    <PatientContext.Provider value={{ user, setUser }}>
      {children}
    </PatientContext.Provider>
  );
}

export const usePatient = () => useContext(PatientContext);

