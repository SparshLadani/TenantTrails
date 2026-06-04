import  {createContext, useContext, useState} from "react";

const authenticationContext = createContext();

//storing the user session temporarily in the local storage as we were shown that we can edit
//the existing reviews in the profile page. currently the changed reviews are not reflected
//on the /apartment/id route as we are not using database yet, so this is just a temporaru solution
// and not a permanent!
export function AuthProvider({children}) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
    });

    function setUserAndPersist(u) {
        setUser(u);
        if (u) localStorage.setItem("user", JSON.stringify(u));
        else localStorage.removeItem("user");
    }

    function logout() { setUserAndPersist(null); }

    return(
        <authenticationContext.Provider value = {{user, setUser: setUserAndPersist, logout}}>
            {children}
        </authenticationContext.Provider>
    );
}

export function useAuth(){
    return useContext(authenticationContext);
}