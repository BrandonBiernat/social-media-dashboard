import { Outlet } from "react-router-dom";
import { Header } from "../components/header/Header";
import './Root.css';

export const Root = () => {
    return (
        <div>
            <Header />
            <div className="fade-animation" style={{ height: '95vh' }}>
                <Outlet />
            </div>
        </div>
    );
}