import React from 'react';
import Axios from 'axios';
import { useState, useEffect } from 'react';

function ListaProductosV2() {

    const [products, setProducts] = useState([]);
    useEffect(
        () => {
            Axios.get('http://localhost:3001/api/productos')
            .then((response) => (setProducts(response.data)))
            .catch((error) => (console.log(error)))
        }, []
    );

    return (
        <div>
            <table className='table table-striped mt-2'>
                <tbody>
                    {
                        products.map((product, index) => {
                            return <tr>
                                <td key={product.id}>{index + 1}</td>
                                <td>{product.nombre}</td>
                            </tr>  
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}

export default ListaProductosV2;