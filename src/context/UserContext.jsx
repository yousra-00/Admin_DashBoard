import { createContext, useState, useEffect, useContext } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {

    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem("usersdashboard");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("usersdashboard", JSON.stringify(users));
    }, [users]);

    const addUser = (user) => {
        setUsers(prev => [...prev, user]);
    };

    const removeUser = (id) => {
        setUsers(prev => prev.filter(user => user.id !== id));
    };


    return (
        <UserContext.Provider value={{ users, addUser, removeUser }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUsers() {
    return useContext(UserContext);
}



