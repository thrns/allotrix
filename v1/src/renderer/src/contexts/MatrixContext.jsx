import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { allotrixRealDb } from '../utils/allotrixFirebase';
import { get, ref, remove } from 'firebase/database';

export const MatrixContext = createContext();

const MatrixState = ({ children }) => {

    const { user } = useContext(AuthContext);

    const [committeeMatrix, setCommitteeMatrix] = useState([]);

    useEffect(() => {
        fetchCommitteeMatrix();
    }, [user]);

    const fetchCommitteeMatrix = async () => {
        const nodeRef = ref(allotrixRealDb, `matrixData/${user?.uid}/originalMatrix`);
        try {
            const snapshot = await get(nodeRef);
            if(snapshot.exists()) {
                const data = snapshot.val();
                const dataArray = Object.keys(data).map(key => ({
                    committeeName: key,
                    ...data[key]
                }));
                setCommitteeMatrix(dataArray);
            }
        } catch (error) {
            console.error('Error checking node existence:', error);
        }
    }

    const deleteCommittee = async (committeeName) => {
        const originalMatrixRef = ref(allotrixRealDb, `matrixData/${user?.uid}/originalMatrix/${committeeName}`);
        const allotmentMatrixRef = ref(allotrixRealDb, `matrixData/${user?.uid}/allotmentMatrix/${committeeName}`);
        try {
            const originalSnapshot = await get(originalMatrixRef);
            if (originalSnapshot.exists()) {
                await remove(originalMatrixRef);
            } else {
                console.error(`${committeeName} not found in originalMatrix`);
            }
            
            const allotmentSnapshot = await get(allotmentMatrixRef);
            if (allotmentSnapshot.exists()) {
                await remove(allotmentMatrixRef);
            } else {
                console.error(`${committeeName} not found in allotmentMatrix`);
            }
            setCommitteeMatrix((prev) => prev.filter(item => item.committeeName !== committeeName));
        } catch (error) {
            console.error('Error deleting committee:', error);
        }
    }

    return (
        <MatrixContext.Provider value={{ committeeMatrix, deleteCommittee }}>
            {children}
        </MatrixContext.Provider>
    )
}

export default MatrixState;
