
import { Routes, Route } from "react-router-dom";

import Layout from "../components/Layout/Layout";
import Home from "../pages/Home/Home";
import About from "../components/Header/About";
import Contact from "../components/Header/Contact";
import Documentation from "../components/Header/Documentation";
import ProductDetails from "../components/Header/ProductDetails";
import DocumentationPage from "../components/Documentation/DocumentationPage.tsx";

const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                <Route
                    path="/documentation"
                    element={<Documentation />}
                />

                <Route
                    path="/documentation/:productId/:slug"
                    element={<DocumentationPage />}
                />

                <Route
                    path="/products/:productId"
                    element={<ProductDetails />}
                />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
