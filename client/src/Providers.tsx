import { Outlet, useLocation } from "react-router-dom";
import { SessionProvider } from "./services/context/SessionContext";
import { Header } from "./components";
import './Providers.css';

const Providers = () => {
    const location = useLocation();
    const showHeader = 
        location.pathname !== '/login' && 
        location.pathname !== '/sign-up';

    return (
        <SessionProvider>
            {showHeader && <Header />}
            <div className="fade-animation" style={{ height: '95vh' }}>
                <Outlet />
            </div>
        </SessionProvider>
    );
};

export default Providers;