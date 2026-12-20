
import { Activity, ArrowRight, Boxes, Code2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.scss";

const products = [
    {
        name: "Observa Dashboard",
        description:
            "Simplify Spring Boot application observability with an integrated dashboard for monitoring application metrics.",
        category: "APPLICATION OBSERVABILITY",
        icon: Activity,
        className: "home__product--observa",
        path: "/products/observa",
    }/*,
    {
        name: "KubAdmin",
        description:
            "A dedicated product for Kubernetes administration, designed to simplify cluster operations.",
        category: "KUBERNETES ADMINISTRATION",
        icon: Boxes,
        className: "home__product--kubadmin",
        path: "/products/kubadmin",
    },*/
];

const Home = () => {
    return (
        <div className="home">

            {/* Hero Section */}
            <section className="home__hero">
                <div className="home__container home__hero-content">
                    <div className="home__eyebrow">
                        <span className="home__eyebrow-dot" />
                        ENGINEERING TOOLS. SIMPLIFIED.
                    </div>

                    <h1>
                        Engineering better
                        <span> software experiences.</span>
                    </h1>

                    <p className="home__hero-description">
                        Observa builds practical developer tools for application
                        observability and infrastructure management.
                        Simplifying the way engineering teams build, monitor
                        and manage software systems.
                    </p>

                    <a href="#products" className="home__hero-link">
                        Explore our products
                        <ArrowRight size={18} />
                    </a>
                </div>
            </section>

            {/* Products Section */}
            <section className="home__products" id="products">
                <div className="home__container">

                    <div className="home__section-heading">
                        <span>OUR PRODUCT ECOSYSTEM</span>
                        <h2>Tools built to make engineering simpler.</h2>
                        <p>
                            Explore our growing ecosystem of products
                            designed to solve practical engineering challenges.
                        </p>
                    </div>

                    <div className="home__product-grid">
                        {products.map((product) => {
                            const Icon = product.icon;

                            return (
                                <article
                                    className={`home__product ${product.className}`}
                                    key={product.name}
                                >
                                    <div className="home__product-header">
                                        <div className="home__product-icon">
                                            <Icon size={30} />
                                        </div>

                                        <span className="home__product-category">
                                            {product.category}
                                        </span>
                                    </div>

                                    <h3>{product.name}</h3>

                                    <p>{product.description}</p>

                                    <Link
                                        to={product.path}
                                        className="home__product-link"
                                    >
                                        Explore product
                                        <ArrowRight size={17} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Engineering Principles */}
            <section className="home__principles">
                <div className="home__container home__principles-grid">

                    <div className="home__principle">
                        <Code2 size={26} />
                        <div>
                            <h3>Developer focused</h3>
                            <p>
                                Designed around practical engineering workflows.
                            </p>
                        </div>
                    </div>

                    <div className="home__principle">
                        <ShieldCheck size={26} />
                        <div>
                            <h3>Practical solutions</h3>
                            <p>
                                Focused tools for real development challenges.
                            </p>
                        </div>
                    </div>

                    <div className="home__principle">
                        <Activity size={26} />
                        <div>
                            <h3>Growing ecosystem</h3>
                            <p>
                                Independent products under one platform.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
};

export default Home;
