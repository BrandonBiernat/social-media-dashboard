import { Outlet } from "react-router-dom";
import { useSession } from "../../services/context/SessionContext";

const AuthProtectedRoute = () => {
    const { session } = useSession();
    if(!session) {
        <div>NOT FOUND</div>
    }
    return <Outlet />;
};

export default AuthProtectedRoute;