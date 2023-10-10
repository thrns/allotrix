import React, { useContext, useEffect } from 'react';
import Loader from '../components/Loader';
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from 'react-router-dom';
import { CheckMatrix } from '../utils/CheckMatrix';

const Remember = () => {

    const navigate = useNavigate();
    const { user, loading } = useContext(AuthContext);

    useEffect(() => {
