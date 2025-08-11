import { createBrowserRouter } from "react-router-dom";
import { Home } from "../../domains/Home";
import { Login } from "../../domains/login/Login";
import { SignUp } from "../../domains/sign-up/SignUp";
import Providers from "../../Providers";
import AuthProtectedRoute from "./AuthProtectedRoute";

export const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Providers />,
        children: [ 
            // Public routes
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/login',
                element: <Login />
            },
            {
                path: '/sign-up',
                element: <SignUp />
            },
            // Auth Protected Routes
            {
                path: '/',
                element: <AuthProtectedRoute />,
                children: [
                    {
                        path: 'test',
                        element: <div>you made it!</div>
                    }
                ]
            }
        ]
    },
    {
        path: '*',
        element: <div>Put not found page here</div>
    }
], {
    basename: '/',
});