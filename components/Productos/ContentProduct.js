import React,  { useContext } from 'react'
import PedidoContext from '../../context/pedido/PedidoContext';
import { gql, useQuery } from '@apollo/client';
import ProductCard from './ProductCard';

const OBTENER_TODOS_PRODUCTOS = gql`
    query obtenerAllProductosCategoriaGeneral {
    obtenerAllProductosCategoriaGeneral {
        id
        nombre
        categoria
        existencia
        marca
        precio
        imagen
        descripcion
    }
    }
`;

const OBTENER_CATEGORIA_SELECT = gql`
    query obtenerProductosCategoriaGeneral($categoria: String!) {
    obtenerProductosCategoriaGeneral(categoria: $categoria) {
        id
        nombre
        categoria
        existencia
        marca
        precio
        imagen
        descripcion
    }
    }
`;
const ContentProduct = () => {

    
    const pedidoContext = useContext(PedidoContext);
    const { categoria } = pedidoContext;

    const { data, loading, error, refetch } = useQuery(OBTENER_CATEGORIA_SELECT,{
        variables: {
            categoria: categoria
        }
    });

    if(loading) return 'cargando...'

    const { obtenerProductosCategoriaGeneral } = data
    return (
        <>
            <h1 className="text-4xl font-medium">Productos:</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 place-items-center">
                {
                    obtenerProductosCategoriaGeneral.map(product=>(
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))
                }
            </div>
        </>
    )
}

export default ContentProduct
