import React from 'react';
import NavBar from './components/navbar';
import Sidebar from './components/sidebar';
import ListaUsuarios from './componentsusuarios/user_list';

function Usuarios() {

    return (
        <div>
            <NavBar/>
            <Sidebar/>
            <ListaUsuarios/>
        </div>
    );
}

export default Usuarios;