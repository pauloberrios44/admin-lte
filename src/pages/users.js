import React from 'react';
import NavBar from './components/navbar';
import Sidebar from './components/sidebar';
import Usuarios from './components/usuarios/user_list';

function HomePrincipal() {

    return (
        <div>
            <NavBar/>
            <Sidebar/>
            <Usuarios/>
        </div>
    );
}

export default HomePrincipal;