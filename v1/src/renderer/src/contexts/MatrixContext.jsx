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
