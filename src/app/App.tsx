import {Providers} from "./Providers.tsx";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {Home} from "../pages/home/Home.tsx";
import {Posts} from "../pages/posts/Posts.tsx";

export function App() {
    let router = createBrowserRouter([
        {
            path: "/",
            Component: Home,
        },
        {
            path: "/posts",
            Component: Posts,
        },
    ]);
    return (
        <Providers>
            <RouterProvider router={router} />
        </Providers>
    );
}