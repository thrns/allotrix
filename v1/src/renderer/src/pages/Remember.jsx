import React, { useContext, useEffect } from 'react';
import Loader from '../components/Loader';
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';

const Remember = () => {

    const navigate = useNavigate();
    const { user, loading } = useContext(AuthContext);

    useEffect(() => {
        if (loading) {
            return;
        }

        if (user) {
            console.log(user)

            CheckMatrix(user).then((res)=>{

                res === true ? navigate("/dashboard"): navigate("/setup")

            }) 
            
        } else {
            navigate('/login');
        }
    }, [user, loading, navigate]);

    if (loading) {
        return <Loader />;
    }

    return null; 
};

export default Remember;