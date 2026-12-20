
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes";

const Router = () => {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <AppRoutes />
        </BrowserRouter>
    );
};

export default Router;
