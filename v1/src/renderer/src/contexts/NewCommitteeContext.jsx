import React, { createContext } from 'react';

export const NewCommitteeContext = createContext();

const NewCommitteeState = ({ children }) => {

    
    return (
        <NewCommitteeContext.Provider>
            {children}
        </NewCommitteeContext.Provider>
    )
}

export default NewCommitteeState;
