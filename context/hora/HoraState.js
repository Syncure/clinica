import React, { useReducer } from "react";
import HoraContext from "./HoraContext";
import HoraReducer from "./HoraReducer";


import {
    OBTENER_HORA_DATA    
} from "../../types";

const HoraState = ({ children }) => {
  // State de paciente
  const initialState = {
    hora: null,
  };

  const [state, dispatch] = useReducer(HoraReducer, initialState);


  const obtenerDataHora = data => {
    dispatch({
      type: OBTENER_HORA_DATA,
      payload: data
    });
  };
  return (
      <HoraContext.Provider
        value={{
          hora: state.hora,
          obtenerDataHora,
        }}
      >
        {children}
      </HoraContext.Provider>
    );
};

export default HoraState;