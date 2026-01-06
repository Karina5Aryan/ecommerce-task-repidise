'use client';

import { useEffect } from 'react'
import { AUTH_TOKEN } from '../../utils/constants';

function Auth() {

    const checkAuth = () => {

        const authToken = localStorage.getItem(AUTH_TOKEN);
        if(authToken){
            window.location.replace('/home');
        }
        else{
            window.location.replace('/login');
        }
    };

    useEffect(()=>{
        checkAuth();
    } , []);

  return (
    <div>
    </div>
  )
}

export default Auth
