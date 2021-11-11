
import React, { useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import PedidoContext from '../../context/pedido/PedidoContext';

const SideBar = () => {
    const [ categoria, setCategoria ] = useState('TODOS')
    const pedidoContext = useContext(PedidoContext);
    const { seleccionarCategoria } = pedidoContext;

    useEffect(() => {
        seleccionarCategoria(categoria)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [categoria]);
    

    const router = useRouter(); 

    return (
        <aside className="bg-blueCustom sm:w-1/5 xl:w-1/5 sm:min-h-screen p-5">
            <div>
                <p className="text-white font-black text-2xl">Selecciona la categoría</p>
            </div>

            <nav className="mt-5 list-none text-white">
                <div className="categorias">
                    <label className="radio  my-7 flex self-center items-center">
                        <input type="radio" value="TODOS" name="categoria" defaultChecked onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Todos los productos 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="CEPILLOS DENTALES" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Cepillos Dentales 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="CEPILLO DENTAL ELECTRICO" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Cepillos Dental Eléctrico 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="CEPILLOS DENTALES IMPLANT" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Cepillos Dentales Implant 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="PASTAS DENTALES Y ENJUAGUES BUCALES" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Pastas Dentales y Enjuagues Bucales 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="SEDAS Y CINTAS" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Sedas y Cintas 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="PROTESIS DENTALES" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Protesis dentales 
                        </p>
                    </label>
                    <label className="radio my-7 flex self-center items-center">
                        <input type="radio" value="CEPILLOS INTERPROXIMALES" name="categoria" onChange={e => setCategoria(e.target.value)}/>
                        <p className="ml-3">
                        Cepillos Interproximales 
                        </p>
                    </label>
                </div>
            </nav>
        </aside>
    )
}

export default SideBar
