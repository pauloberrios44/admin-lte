import React from 'react';
import NavBar from './components/navbar';
import ListaProductos from './components/product_list';
import ListaProductosV2 from './components/product_list_2';

function HomePrincipal() {

    return (
        <div>
            <NavBar/>
            <div className='container'>
                <ListaProductosV2/>
            </div>
        </div>
    );
}

export default HomePrincipal;