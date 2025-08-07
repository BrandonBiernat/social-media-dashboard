import { createBrowserRouter } from "react-router-dom";
import { Root } from "../domains/Root";
import { Home } from "../domains/Home";
import { Login } from "../domains/login/Login";
import { SignUp } from "../domains/sign-up/SignUp";

export const Routes = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        children: [ 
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
        ]
    }
], {
    basename: '/',
});