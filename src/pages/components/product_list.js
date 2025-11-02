import React, { useEffect, useState } from "react";
import Axios from 'axios';
import { Table } from "react-bootstrap";

function ListaProductos() {

    const [productos, setProductos] = useState([]);
    useEffect(
        () => {
            Axios
                .get('http://localhost:3001/api/productos')
                .then(response => setProductos(response.data))
                .catch(error => console.log(error));
        }, []
    );

    return (
        <div className="row mt-3">
            <div className="col-lg-12">
                <h2>Lista de Productos</h2>
                <Table striped bordered hover className="mt-3">
                    <thead>
                        <tr>
                            <th className="text-center">#</th>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Categoria</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            productos.map((producto, index) => {
                                const miVariable = 1000;
                                console.log(miVariable);

                                return <tr>
                                    <td className="text-center" key={producto.id}>{index + 1}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.precio}</td>
                                    <td className="badge badge-successbadge text-bg-success">{producto.categoria}</td>
                                </tr>;
                            })
                        }
                        
                        
                    </tbody>
                </Table>
            </div>
        </div>
    );

}

export default ListaProductos;