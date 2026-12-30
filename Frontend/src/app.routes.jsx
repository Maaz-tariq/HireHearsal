import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import Landing from "./features/interview/pages/Landing";
import { useAuth } from "./features/auth/hooks/useAuth";

const RootRoute = () => {
    const { loading, user } = useAuth();

    if (loading) {
        return (<main><h1>Loading...</h1></main>);
    }

    return user ? <Home /> : <Landing />;
};


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <RootRoute />
    },
    {
        path:"/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    }
])