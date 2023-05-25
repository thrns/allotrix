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

