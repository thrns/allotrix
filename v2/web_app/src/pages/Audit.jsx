import React, { useContext, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import { AuditContext } from '../contexts/AuditContext';
import LogItem from '../components/audit/LogItem';
import { AuthContext } from '../contexts/AuthContext';
import { CheckMatrix } from '../utils/CheckMatrix';

const Audit = () => {

    const { logs } = useContext(AuditContext);
    const { user } = useContext(AuthContext);

    const navigate = useNavigate();

    useEffect(() => {
      const checkUserMatrix = async () => {
        if(user) {
          const res = await CheckMatrix(user);
          if (res === false) {
            navigate("/setup");
          } 
        }
      }
  
      checkUserMatrix();
    }, []);

    return (
        <main className='bg-allotrix-setup font-allotrix-font min-h-[100vh] h-[100%] w-full text-[white] overflow-y-scroll'>
            <section className='pt-20 pb-8 w-full md:px-8 px-3 flex flex-col gap-2'>
            <div className="flex gap-4 items-center pt-7">
                <Link to={"/dashboard"} className="text-2xl">
                    <FaArrowLeft />
                </Link>
                <h2 className="text-2xl">Audit Log</h2>
            </div>
            <div className="flex flex-col mt-5 md:p-10 p-3 gap-4 bg-[#18191B] rounded-lg">
                {
                    logs?.map((log, index) => (
                        <LogItem key={index} log={log} />
                    ))
                }
            </div>
            </section>
        </main>
    )
}

export default Audit;