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
                await update(dbRef(allotrixRealDb, `matrixData/${user.uid}/PhotoURL`), {
                    photoURL: downloadURL
                });

                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-[green] rounded-md`}>
                        <ToastMessage title={'Success!'} message={'Profile photo updated successfully'} error={false} />
                    </div>
                ));
                addLog('Updated profile picture');
                setPhotoSrc(user?.photo);
            }
        } catch (error) {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[420px] px-4 py-2 border border-allotrix-std rounded-md`}>
                    <ToastMessage title={'Oops!'} message={'Failed to update profile picture'} error={true} />
                </div>
            ));
            console.error('Error uploading file:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Popup contentStyle={{ background: 'transparent', border: 'none', display:'flex', justifyContent: 'center', alignItems: 'center'}} overlayStyle={{ background: 'rgba(0, 0, 0, .5)' }} trigger={<button className='bg-[#313236] border border-[#313236] hover:border-allotrix-std rounded-lg px-4 py-1 w-[100px] ml-10'>
            Change
        </button>} modal nested>
            {
                (close) => (
                    <div className='min-w-[700px] font-allotrix-font bg-[#232323] text-[white] rounded-lg hover:cursor-pointer lg:w-[500px] border-[1px] flex flex-col items-center border-solid border-allotrix-std py-4 px-10'>
                        <h2 className='text-center font-bold text-2xl my-3'>
                            Edit Profile Picture
                        </h2>
                        <aside className='flex flex-col gap-2 items-center'>
                            <div className='rounded-full w-[100px] h-[100px]'>
                                <img className='w-full h-full rounded-full object-cover' src={photoSrc} alt="Profile" />
                            </div>
                            <label htmlFor="choosePhoto">
                                <p onClick={() => { choosePhoto.current.click() }} className='text-allotrix-std hover:underline text-sm cursor-pointer'>
                                    Change profile picture
                                </p>
                                <input ref={choosePhoto} type="file" accept='image/*' className='hidden' onChange={handlePhotoChange} />
                            </label>
                        </aside>
                        <aside className='flex w-[90%] gap-4 items-center px-3'>
                            <button ref={closeRef} onClick={close} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Cancel
                            </button>
                            <button onClick={uploadProfilePic} className='bg-allotrix-std w-[50%] rounded-lg px-8 py-2 my-5'>
                                Update
                            </button>
                        </aside>
                        <h4 className='p-2 border-2 border-allotrix-std rounded-lg border-l-[22px] my-9'>
                            <strong>Note: </strong>It may take sometime for your profile to reflect changes
                        </h4>
                    </div>
                )
            }
        </Popup>
    );
}

export default ProfilePic;
