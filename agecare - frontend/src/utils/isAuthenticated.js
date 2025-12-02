import { isTokenExpired } from "./isExpired";

export const isAuthenticated = () => {
    const accessToken = localStorage.getItem('accessToken');

    if(accessToken){
        const isExpired = isTokenExpired(accessToken);
        if(!isExpired){
            return true;
        }
    }else{
        return false;
    }
    return false;
};