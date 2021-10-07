import React from 'react';
import { useRouter } from 'next/router';

const FooterPaciente = ({item}) => {

    const router = useRouter();
    const { label, pid } = item;

    
    
    // Realizar rounting dinámico
    const enviarInfo = () => {
        router.push(`/${pid}`);
    }
    
    

    return (
        <div className="my-1 border-t border-gray-300">
            <h1 className="text-sm my-1 cursor-pointer text-gray-700 hover:text-gray-900" onClick={() => enviarInfo()}>{label}</h1>
        </div>
    )
}

export default FooterPaciente
