import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { AuthContext } from '../../contexts/AuthContext';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { toast } from 'react-hot-toast';
import { doc, updateDoc } from 'firebase/firestore';
import { AuditContext } from '../../contexts/AuditContext';
import { webDb, webStorage } from '../../utils/webFirebase';
import { update, ref as dbRef } from 'firebase/database';
import { allotrixRealDb } from '../../utils/allotrixFirebase';
import ToastMessage from '../ToastMessage';
import { LoaderContext } from '../../contexts/LoaderContext';

const ProfilePic = () => {
    const { user, encryptLocalData } = useContext(AuthContext);
    const { addLog } = useContext(AuditContext);
    const { setLoading } = useContext(LoaderContext);
    const [photoSrc, setPhotoSrc] = useState(user?.photo);
    const [file, setFile] = useState(null);
    const choosePhoto = useRef(null);
    const closeRef = useRef(null);

    useEffect(() => {
        if(user) {
            setPhotoSrc(user.photo);
        }
    }, [user]);

    const handlePhotoChange = (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onload = () => {
                setPhotoSrc(reader.result);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const uploadProfilePic = async () => {
        if (!file) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'No file!'} message={'Please select a file first.'} error={true} />
                </div>
            ));
            return;
        }

        try {
            setLoading(true);
            const storageRef = ref(webStorage, `profile_pictures/${user?.uid}`);
            await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(storageRef);

            closeRef.current.click();

            if (downloadURL) {
                const encryptedData = encryptLocalData({...user, photo: downloadURL});
                localStorage.setItem('user', encryptedData);
                await updateDoc(doc(webDb, "user_data", user?.uid), {
                    photo: downloadURL
                });
