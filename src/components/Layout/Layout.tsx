
import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Layout.scss";

const Layout = () => {
    return (
        <div className="app-layout">
            <Header />

            <main className="app-layout__content">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default Layout;
