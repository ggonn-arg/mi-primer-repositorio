
import { Outlet } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Menu from '../components/Menu.jsx';

export default function MainLayout() {
    return (
        <div className="main-layout">

            <Header />

            <div className="layout-body">

                <Menu />

                <main className="main-content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}
