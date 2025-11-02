import React from 'react';
import NavBar from './components/navbar';
import Sidebar from './components/sidebar';
import Dashboard from './components/dashboard/content';

function HomePrincipal() {

    return (
        <div>
            <NavBar/>
            <Sidebar/>
            <Dashboard/>
        </div>
    );
}

export default HomePrincipal;