import React, { useContext, useEffect } from 'react';
import Preloader from '../components/Preloader';
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';

const Remember = () => {
    const navigate = useNavigate();
    const { user, loading } = useContext(AuthContext);

    useEffect(() => {
        const checkUserMatrix = async () => {
            if (loading) {
                return;
            }

            if (user) {
                console.log('User found:', user);

                try {
                    const res = await CheckMatrix(user);
                    console.log('CheckMatrix result:', res);
                    if (res === true) {
                        setTimeout(() => {
                            navigate("/dashboard");
                        }, 2000);
                    } else {
                        setTimeout(() => {
                            navigate("/setup");
                        }, 2000);
                    }
                } catch (error) {
                    console.error('Error in CheckMatrix:', error);
                }
            } else {
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            }
        };

        checkUserMatrix();
    }, [user, loading, navigate]);

    return (
        <Preloader />
    )
};

export default Remember;
