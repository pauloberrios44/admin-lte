import React from 'react';
import NavBar from './components/navbar';
import ListaProductos from './components/product_list';

function HomePrincipal() {

    return (
        <div>
            <NavBar/>
            <div className='container'>
                <ListaProductos/>
            </div>
        </div>
    );
}

export default HomePrincipal;