import  {createContext, useContext, useState} from "react";

const authenticationContext = createContext();

export function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    function logout() {setUser(null);}
    return(
        <authenticationContext.Provider value = {{user, setUser, logout}}>
            {children}
        </authenticationContext.Provider>
    );
}

export function useAuth(){
    return useContext(authenticationContext);
}