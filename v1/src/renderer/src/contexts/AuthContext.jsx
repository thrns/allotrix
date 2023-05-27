import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { webAuth } from '../utils/webFirebase';
import { toast } from 'react-hot-toast';
import { LoaderContext } from './LoaderContext';

export const AuthContext = createContext();

const AuthState = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // Loading state for auth
    const [newUser, setNewUser] = useState({ email: "", password: "" });

    const { setLoading: setLoaderContextLoading } = useContext(LoaderContext);

    const navigate = useNavigate();

    // // Google Login
    // const handleGoogleLogin = async () => {
    //     const provider = new GoogleAuthProvider();
    //     try {
    //         await signInWithPopup(webAuth, provider);
    //         navigate('/');
    //     } catch (error) {
    //         console.error(error);
    //     }
    // };

    // Manual Login
    const handleLogin = async (event) => {
        event.preventDefault();
        try {
            setLoaderContextLoading(true);
            await signInWithEmailAndPassword(webAuth, newUser.email, newUser.password);
            setNewUser({ email: "", password: "" });
            setLoaderContextLoading(false);
            navigate('/');
        } catch (error) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[350px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                    Login Error! 
                    </h3>
                    <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                    Check your credentials or check if you had signed up.
                    </p>
                </div>
            ));
            setLoaderContextLoading(false);
            console.error(error);
        }
    };

    const handlePasswordReset = async (event) => {
        event.preventDefault();
        try {
            setLoaderContextLoading(true);
            await sendPasswordResetEmail(webAuth, newUser.email);
            toast.success('Password reset mail has been sent to your email ID.');
            setLoaderContextLoading(false);
        } catch (error) {
            console.error(error);
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[350px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                    Error!
                    </h3>
                    <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                    Enter your email ID to get a password reset mail.
                                        </p>
                </div>
            ));
            setLoaderContextLoading(false);
        }
    };

    const handleSignOut = async () => {
        try {
            setLoaderContextLoading(true);
            await webAuth.signOut();
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[350px] px-4 py-2 border border-[green] rounded-md`}>
                    <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                    Success!
                    </h3>
                    <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                    You are signed out
                                        </p>
                </div>
            ));
            setUser(null);
            setLoaderContextLoading(false);
            navigate('/login');
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(webAuth, (user) => {
            setUser(user);
            setLoading(false); // Auth state has been determined
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, handleSignOut, handlePasswordReset, newUser, setNewUser, handleLogin }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthState;