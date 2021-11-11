import {
    SELECCIONA_CATEGORIA
  } from "../../types";
  
  const HistorialState = (state, action) => {
      switch (action.type) {
      case SELECCIONA_CATEGORIA:
        return {
          ...state,
          categoria: action.payload,
        }; 
        
      default:
          return state;
      }
    };
    
    export default HistorialState