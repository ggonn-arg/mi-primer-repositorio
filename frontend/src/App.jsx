
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { ApiProvider } from './services/useApi.jsx';
import { GlobalProvider } from './services/useGlobal.jsx';
import AppRoutes from './routes.jsx';

import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
    return (
        <GlobalProvider>
            <ApiProvider>
                <BrowserRouter>
                    <AppRoutes />
                    <ToastContainer />
                </BrowserRouter>
            </ApiProvider>
        </GlobalProvider>
    );
}

export default App;
