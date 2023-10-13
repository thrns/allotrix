import {React, useContext, useEffect, useState} from 'react'
import { SetupContext } from '../../contexts/SetupContext';
import { AuthContext } from '../../contexts/AuthContext';
import Loader from '../Loader';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';


const FinishingPage = () => {

    const navigate = useNavigate()
    const { writeSetUpDataToRealDb, writeSetUpDataFirestore, spreadsheetID, email, emailSubject, chosenEmailTemplate, automationPreference} = useContext(SetupContext);
    const UserData = useContext(AuthContext);
    const [uploading, setUploading] = useState(false);

   


    useEffect(() => {
        const finishSetup = async () => {
            setUploading(true);
            try {

                const user = UserData.user
                const uid  = user.uid
                const displayName = user.displayName;
                const photo = user.photoURL;

                console.log("uid: ", uid)
                console.log("displayName: ", displayName)
                console.log("photo: ", photo)

                

                
                await writeSetUpDataToRealDb(uid, displayName, photo);
                await writeSetUpDataFirestore(uid, chosenEmailTemplate, spreadsheetID, email, emailSubject, automationPreference );

                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[350px] px-4 py-2 border border-[green] rounded-md`}>
                        <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                            Success!
                        </h3>
                        <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                            Setup completed successfully.
                        </p>
                    </div>
                ));

            } 
            catch (error) {
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-[black] w-[350px] px-4 py-2 border border-allotrix-std rounded-md`}>
                        <h3 className='font-bold font-allotrix-font-secondary text-allotrix-text text-lg'>
                            Error!
                        </h3>
                        <p className='font-allotrix-font-secondary text-[gray] text-sm mt-1'>
                            {error}
                        </p>
                    </div>
                ));
            } finally {
                setUploading(false);
                navigate("/dashboard")
            }
        };

        finishSetup();
    }, []);

    return (
        <>
            {uploading && <Loader />}
        </>
    );
};

export default FinishingPage;