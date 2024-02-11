import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { webAuth, webDb } from '../utils/webFirebase';
import { toast } from 'react-hot-toast';
import { LoaderContext } from './LoaderContext';
import { doc, getDoc } from 'firebase/firestore';
import ToastMessage from '../components/ToastMessage';
import CryptoJS from 'crypto-js';

export const AuthContext = createContext();

const AuthState = ({ children }) => {

    const ENCRYPTION_KEY = "allotrix-is-an-automation-app-for-muns";

    const encryptLocalData = (data) => {
        return CryptoJS.AES.encrypt(JSON.stringify(data), ENCRYPTION_KEY).toString();
    }
    
    const decryptLocalData = (data) => {
        if (!data) {
            console.error("No data to decrypt");
            return null;
        }
        try {
            const bytes = CryptoJS.AES.decrypt(data, ENCRYPTION_KEY);
            const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
            if (!decryptedData) {
                console.error("Failed to decrypt data, decrypted string is empty");
                return null;
            }
            return JSON.parse(decryptedData);
        } catch (error) {
            console.error("Decryption error:", error);
            return null;
        }
    }
    
    
    const [user, setUser] = useState(() => {
        const cachedUser = localStorage.getItem('user');
        const decryptedData = decryptLocalData(cachedUser);
        return cachedUser ? decryptedData : null;
    });
    const [loading, setLoading] = useState(true); // Loading state for auth
    const [newUser, setNewUser] = useState({ email: "", password: "" });

    const { setLoading: setLoaderContextLoading } = useContext(LoaderContext);

    const navigate = useNavigate();

    // Google Login
    const handleGoogleLogin = async () => {
        const provider = new GoogleAuthProvider();
        try {
            setLoaderContextLoading(true);
            const userCredential = await signInWithPopup(webAuth, provider);
            const authUser = userCredential.user;
            await fetchUserData(authUser.uid);
            setLoaderContextLoading(false);
            navigate('/');
        } catch (error) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Check your credentials or check if you had signed up.`} error={true} />
                </div>
            ));
            console.error(error);
            setLoaderContextLoading(false);
        }
    };

    // Manual Login
    const handleLogin = async (event) => {
        event.preventDefault();
        try {
            setLoaderContextLoading(true);
            const userCredential = await signInWithEmailAndPassword(webAuth, newUser.email, newUser.password);
            const authUser = userCredential.user;
            await fetchUserData(authUser.uid);
            setNewUser({ email: "", password: "" });
            setLoaderContextLoading(false);
            navigate('/');
        } catch (error) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={`Check your credentials or check if you had signed up.`} error={true} />
                </div>
            ));
            setLoaderContextLoading(false);
            console.error(error);
        }
    };

    const handlePasswordReset = async (event) => {
        event.preventDefault();
        try {
