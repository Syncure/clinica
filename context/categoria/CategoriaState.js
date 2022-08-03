import React, { useReducer } from "react";
import CategoriaContext from "./CategoriaContext";
import CategoriaReducer from "./CategoriaReducer";


import {
    OBTENER_CATEGORIA_DATA    
} from "../../types";

const CategoriaState = ({ children }) => {
  // State de paciente
  const initialState = {
    categoria: null,
  };

  const [state, dispatch] = useReducer(CategoriaReducer, initialState);


  const obtenerDataCategoria = data => {
    dispatch({
      type: OBTENER_CATEGORIA_DATA,
      payload: data
    });
  };
  return (
      <CategoriaContext.Provider
        value={{
          categorias: state.categorias,
          obtenerDataCategoria,
        }}
      >
        {children}
      </CategoriaContext.Provider>
    );
};

export default CategoriaState;