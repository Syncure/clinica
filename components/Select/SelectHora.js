import React, { useState, useContext } from "react";
import Select from "react-select";

import { gql, useQuery } from "@apollo/client";
import HoraContext from "../../context/hora/HoraContext";

const OBTENER_CATEGORIA = gql`
  query ObtenerCategorias {
    obtenerCategorias {
      _id
      nombre
      creado
    }
  }
`;

const SelectCategoria = () => {
  // Context de hora
  const horaContext = useContext(HoraContext);
  const { obtenerDataHora } = horaContext;

  const { data, loading, error } = useQuery(OBTENER_CATEGORIA);

  if (error) return null;
  if (loading) return null;

  const { obtenerCategorias } = data;

  return (
    <>
      <Select
        options={obtenerCategorias}
        onChange={(opcion) => obtenerDataHora(opcion)}
        getOptionLabel={(opciones) => opciones.nombre}
        getOptionValue={(opciones) => opciones._id}
        placeholder={"Selecciona hora"}
        noOptionsMessage={() => "No hay resultados"}
      />
    </>
  );
};

export default SelectCategoria;
