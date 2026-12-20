
import {
    ArrowRight,
    Activity,
    Boxes,
    Code2,
    Layers3,
    ShieldCheck,
    Workflow,
    Zap,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Home.scss";

const products = [
    {
        name: "Observa Dashboard",
        category: "APPLICATION OBSERVABILITY",
        description:
            "Simplify Spring Boot application observability with an integrated dashboard for monitoring application metrics.",
        icon: Activity,
        path: "/products/observa",
        features: ["Spring Boot integration", "Metrics visualization", "Configurable dashboard"],
    },
    {
        name: "Observa KubAdmin",
        category: "KUBERNETES MANAGEMENT",
        description:
            "A dedicated product for Kubernetes administration, designed to simplify cluster management workflows.",
        icon: Boxes,
        path: "/products/kubadmin",
        features: ["Kubernetes administration", "Cluster visibility", "Developer-focused tooling"],
    },
];

const principles = [
    {
        icon: Code2,
        title: "Developer focused",
        description:
            "Build practical tools that make everyday engineering tasks simpler.",
    },
    {
        icon: Layers3,
        title: "Modular by design",
        description:
            "Independent products with focused responsibilities and capabilities.",
    },
    {
        icon: Workflow,
        title: "Built for integration",
        description:
            "Designed to fit into existing development and infrastructure environments.",
    },
    {
        icon: Zap,
        title: "Simplicity first",
        description:
            "Reduce operational complexity through straightforward engineering solutions.",
    },
];

const Home = () => {
    return (
        <div className="home">

            {/* Hero Section */}
            <section className="home__hero">
                <div className="home__hero-background" />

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

                    <div className="home__hero-actions">
                        <Link to="/products" className="home__button home__button--primary">
                            Explore Products
                            <ArrowRight size={18} />
                        </Link>

                        <Link to="/about" className="home__button home__button--secondary">
                            Discover Observa
                        </Link>
                    </div>

                    <div className="home__hero-caption">
                        <ShieldCheck size={16} />
                        <span>Purpose-built tools for modern engineering teams</span>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="home__products">
                <div className="home__container">

                    <div className="home__section-heading">
                        <span className="home__section-label">OUR PRODUCTS</span>
                        <h2>Tools built for engineering challenges</h2>
                        <p>
                            Explore the Observa product ecosystem, bringing
                            focused solutions to modern software engineering.
                        </p>
                    </div>

                    <div className="home__product-grid">
                        {products.map((product) => {
                            const ProductIcon = product.icon;

                            return (
                                <article className="home__product-card" key={product.name}>
                                    <div className="home__product-card-top">
                                        <div className="home__product-icon">
                                            <ProductIcon size={27} />
                                        </div>

                                        <span className="home__product-category">
                      {product.category}
                    </span>
                                    </div>

                                    <h3>{product.name}</h3>

                                    <p className="home__product-description">
                                        {product.description}
                                    </p>

                                    <ul className="home__product-features">
                                        {product.features.map((feature) => (
                                            <li key={feature}>
                                                <span className="home__feature-check">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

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
                <div className="home__container">

                    <div className="home__section-heading">
                        <span className="home__section-label">OUR APPROACH</span>
                        <h2>Engineering with purpose</h2>
                        <p>
                            Our focus is on building useful, maintainable
                            and developer-friendly software products.
                        </p>
                    </div>

                    <div className="home__principles-grid">
                        {principles.map((principle) => {
                            const PrincipleIcon = principle.icon;

                            return (
                                <div className="home__principle-card" key={principle.title}>
                                    <div className="home__principle-icon">
                                        <PrincipleIcon size={23} />
                                    </div>

                                    <h3>{principle.title}</h3>

                                    <p>{principle.description}</p>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* Call To Action */}
            <section className="home__cta-section">
                <div className="home__container">
                    <div className="home__cta">
                        <div>
                            <span className="home__section-label">EXPLORE OBSERVA</span>
                            <h2>Discover tools that simplify engineering.</h2>
                            <p>
                                Explore our products, learn how they work
                                and find the right tools for your engineering needs.
                            </p>
                        </div>

                        <Link to="/products" className="home__button home__button--primary">
                            Explore Our Products
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
