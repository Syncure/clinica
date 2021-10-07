import React, { useState } from 'react';
import Router from "next/router";

const Search = () => {

    const [ buscar, setBuscar ] = useState('');

    const buscarPage = e => {
        e.preventDefault();
        
        if(buscar.trim() === '') return;

        // Redireccionar a /buscar
        Router.push({
            pathname: '/buscar',
            query: { q : buscar }
        })
    }


    return (
        <div className="searchInput mx-2">
            <form
                className="relative"
                onSubmit = {buscarPage} 
            >
                <div className="flex items-center">
                    <input 
                        type="text"
                        className="w-48 focus:translate-x-6 pb-2 border-b-2 bg-transparent text-white text-base focus:outline-none focus:border-opacity-100 placeholder-white"
                        placeholder="BUSCAR"
                        onChange = {e => setBuscar(e.target.value)}
                    />
                    
                    

                    <button type="submit" className="bg-contain bg-no-repeat h-6 w-6 mx-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>  
                    </button>
                </div>
                    
            </form>
        </div>
        
    )
}

export default Search;
