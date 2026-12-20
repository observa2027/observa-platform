
import {
    Activity,
    ArrowUpRight,
    BookOpen,
    Boxes,
    Code2,
    GitBranch,
    Layers3,
    Terminal,
} from "lucide-react";
import "./Documentation.scss";

const documentationProducts = [
    {
        name: "Observa Dashboard",
        category: "APPLICATION OBSERVABILITY",
        description:
            "Simplify Spring Boot application observability with an integrated dashboard and reusable starter.",
        icon: Activity,
        className: "documentation__card--observa",
        features: [
            "Product overview",
            "Getting started",
            "Installation and configuration",
            "Dashboard and metrics",
        ],
        github: "https://github.com/observa2027",
    },
    {
        name: "KubAdmin",
        category: "KUBERNETES MANAGEMENT",
        description:
            "Explore KubAdmin, a product focused on simplifying Kubernetes administration and management.",
        icon: Boxes,
        className: "documentation__card--kubadmin",
        features: [
            "Product overview",
            "Getting started",
            "Installation and configuration",
            "Features and usage",
        ],
        github: "https://github.com/observa2027",
    },
];

const Documentation = () => {
    return (
        <main className="documentation">
            <section className="documentation__hero">
                <div className="documentation__container">
                    <span className="documentation__eyebrow">
                        <BookOpen size={16} />
                        DEVELOPER RESOURCES
                    </span>

                    <h1>
                        Documentation for
                        <span> better engineering.</span>
                    </h1>

                    <p>
                        Everything you need to explore, understand and
                        get started with the Observa product ecosystem.
                    </p>

                    <div className="documentation__hero-meta">
                        <span>
                            <Code2 size={16} />
                            Developer guides
                        </span>

                        <span>
                            <Terminal size={16} />
                            Technical resources
                        </span>

                        <span>
                            <Layers3 size={16} />
                            Product documentation
                        </span>
                    </div>
                </div>
            </section>

            <section className="documentation__content">
                <div className="documentation__container">
                    <div className="documentation__heading">
                        <span>EXPLORE DOCUMENTATION</span>
                        <h2>Choose your product</h2>
                        <p>
                            Select a product to explore its documentation
                            and technical resources.
                        </p>
                    </div>

                    <div className="documentation__grid">
                        {documentationProducts.map((product) => {
                            const Icon = product.icon;

                            return (
                                <article
                                    key={product.name}
                                    className={`documentation__card ${product.className}`}
                                >
                                    <div className="documentation__card-icon">
                                        <Icon size={30} />
                                    </div>

                                    <span className="documentation__category">
                                        {product.category}
                                    </span>

                                    <h3>{product.name}</h3>

                                    <p className="documentation__description">
                                        {product.description}
                                    </p>

                                    <div className="documentation__topics">
                                        <h4>Documentation topics</h4>

                                        <ul>
                                            {product.features.map((feature) => (
                                                <li key={feature}>
                                                    <span />
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={product.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="documentation__link"
                                    >
                                        <GitBranch size={17} />
                                        Explore on GitHub
                                        <ArrowUpRight size={17} />
                                    </a>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="documentation__closing">
                <div className="documentation__container">
                    <BookOpen size={30} />

                    <h2>Building something with Observa?</h2>

                    <p>
                        Explore our open-source projects and follow
                        their development on GitHub.
                    </p>

                    <a
                        href="https://github.com/observa2027"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="documentation__cta"
                    >
                        Visit GitHub organization
                        <ArrowUpRight size={17} />
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Documentation;
