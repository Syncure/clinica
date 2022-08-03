import {
    OBTENER_CATEGORIA_DATA    
  } from "../../types";
  
  const CategoriaReducer = (state, action) => {
      switch (action.type) {
      case OBTENER_CATEGORIA_DATA:
        return {
          ...state,
          categoria: action.payload,
        };      
      default:
          return state;
      }
    };
    
    export default CategoriaReducer;