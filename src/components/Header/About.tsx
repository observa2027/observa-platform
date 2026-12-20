
import {
    Activity,
    Boxes,
    Code2,
    Compass,
    Lightbulb,
    Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./About.scss";

const products = [
    {
        name: "Observa Dashboard",
        description:
            "Application observability for Spring Boot systems, bringing useful monitoring capabilities closer to developers.",
        icon: Activity,
        path: "/products/observa",
        className: "about__product--observa",
    },
    {
        name: "KubAdmin",
        description:
            "A product focused on simplifying Kubernetes administration and infrastructure workflows.",
        icon: Boxes,
        path: "/products/kubadmin",
        className: "about__product--kubadmin",
    },
];

const principles = [
    {
        title: "Developer focused",
        description:
            "Build tools that fit naturally into the workflows developers already use.",
        icon: Code2,
    },
    {
        title: "Practical by design",
        description:
            "Focus on solving real engineering challenges with clear and useful capabilities.",
        icon: Lightbulb,
    },
    {
        title: "Continuous improvement",
        description:
            "Evolve products through learning, feedback and thoughtful engineering.",
        icon: Compass,
    },
];

const About = () => {
    return (
        <main className="about">
            <section className="about__hero">
                <div className="about__container">
                    <span className="about__eyebrow">
                        ABOUT OBSERVA
                    </span>

                    <h1>
                        Engineering tools
                        <span> built with purpose.</span>
                    </h1>

                    <p>
                        Observa is a growing product platform focused on
                        building practical tools for modern software
                        development, application observability and
                        infrastructure management.
                    </p>
                </div>
            </section>

            <section className="about__story">
                <div className="about__container about__story-grid">
                    <div className="about__story-heading">
                        <span className="about__section-label">
                            WHO WE ARE
                        </span>
                        <h2>
                            Making complex engineering workflows simpler.
                        </h2>
                    </div>

                    <div className="about__story-content">
                        <p>
                            Modern software systems require developers
                            to work across applications, infrastructure
                            and distributed environments. Managing that
                            complexity should not mean adding unnecessary
                            complexity to everyday engineering work.
                        </p>

                        <p>
                            Observa brings together a collection of
                            independent software products designed to
                            address practical engineering needs. Each
                            product has its own purpose and lifecycle,
                            while sharing a common focus on simplicity,
                            usability and engineering quality.
                        </p>
                    </div>
                </div>
            </section>

            <section className="about__vision">
                <div className="about__container about__vision-card">
                    <div className="about__vision-icon">
                        <Target size={30} />
                    </div>

                    <div>
                        <span className="about__section-label">
                            OUR DIRECTION
                        </span>

                        <h2>
                            Build useful products. Solve meaningful problems.
                        </h2>

                        <p>
                            Our direction is to grow an ecosystem of
                            focused engineering products that help
                            development and operations teams work
                            more effectively.
                        </p>
                    </div>
                </div>
            </section>

            <section className="about__principles">
                <div className="about__container">
                    <div className="about__section-heading">
                        <span className="about__section-label">
                            OUR ENGINEERING APPROACH
                        </span>
                        <h2>Principles behind our products.</h2>
                    </div>

                    <div className="about__principle-grid">
                        {principles.map((principle) => {
                            const Icon = principle.icon;

                            return (
                                <article
                                    className="about__principle"
                                    key={principle.title}
                                >
                                    <div className="about__principle-icon">
                                        <Icon size={25} />
                                    </div>

                                    <h3>{principle.title}</h3>

                                    <p>{principle.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="about__ecosystem">
                <div className="about__container">
                    <div className="about__section-heading">
                        <span className="about__section-label">
                            THE OBSERVA ECOSYSTEM
                        </span>
                        <h2>Independent products. One platform.</h2>
                        <p>
                            Explore the products currently being developed
                            under the Observa platform.
                        </p>
                    </div>

                    <div className="about__product-grid">
                        {products.map((product) => {
                            const Icon = product.icon;

                            return (
                                <article
                                    className={`about__product ${product.className}`}
                                    key={product.name}
                                >
                                    <div className="about__product-icon">
                                        <Icon size={27} />
                                    </div>

                                    <h3>{product.name}</h3>

                                    <p>{product.description}</p>

                                    <Link
                                        to={product.path}
                                        className="about__product-link"
                                    >
                                        Explore product
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="about__cta">
                <div className="about__container">
                    <h2>Let's build better engineering experiences.</h2>

                    <p>
                        Interested in our products or want to connect
                        with Observa?
                    </p>

                    <Link to="/contact" className="about__cta-link">
                        Get in touch
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default About;
