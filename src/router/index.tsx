import { createBrowserRouter, type RouteObject } from 'react-router-dom';

import App from '../App'
import SubLayout from '../components/layout/SubLayout';
import Main from '../pages/main/main'
import History from '../pages/company/History';
import About from '../pages/company/About';


export type RouteHandle = {
    title: string;
};

export type AppRoute = {
    path?: string;
    element?: React.ReactElement;
    handle?: RouteHandle;
    index?: boolean;
    children?: AppRoute[];
};


const routes: AppRoute[] = [
    {
        path: "/",
        element: <App />,
        children:[
            {
                index: true,
                element: <Main />
            },
            {                
                element: <SubLayout />,
                children:[                    
                    {
                        path:"about",
                        element:<About />,
                        handle:{title:"ABOUT"}
                    },
                    {
                        path:"history",
                        element:<History />,
                        handle:{title:"HISTORY"}
                    },
                ]
            },
        ]
    },
    
];

const router = createBrowserRouter(routes as RouteObject[]);

export default router;
