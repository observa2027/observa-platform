import {
    ArrowUpRight,
    GitBranch,
    Mail,
    MessageCircle,
} from "lucide-react";
import "./Contact.scss";

const Contact = () => {
    const email = "observa.ptfm@gmail.com";

    return (
        <main className="contact">
            <section className="contact__hero">
                <div className="contact__container">
                    <span className="contact__eyebrow">
                        CONTACT OBSERVA
                    </span>

                    <h1>
                        Let's start a
                        <span> conversation.</span>
                    </h1>

                    <p>
                        Have a question about our products, interested
                        in collaborating, or want to share feedback?
                        We'd be happy to hear from you.
                    </p>
                </div>
            </section>

            <section className="contact__content">
                <div className="contact__container">
                    <div className="contact__heading">
                        <span>GET IN TOUCH</span>
                        <h2>We'd love to hear from you.</h2>
                        <p>
                            Choose the best way to connect with the
                            Observa platform.
                        </p>
                    </div>

                    <div className="contact__cards">
                        <article className="contact__card contact__card--email">
                            <div className="contact__icon">
                                <Mail size={27} />
                            </div>

                            <h3>Email us</h3>

                            <p>
                                For product enquiries, feedback,
                                collaboration and general questions.
                            </p>

                            <a
                                href={`mailto:${email}`}
                                className="contact__link"
                            >
                                {email}
                                <ArrowUpRight size={17} />
                            </a>
                        </article>

                        <article className="contact__card contact__card--github">
                            <div className="contact__icon">
                                <GitBranch size={27} />
                            </div>

                            <h3>Connect on GitHub</h3>

                            <p>
                                Explore our repositories, follow
                                development and contribute feedback.
                            </p>

                            <a
                                href="https://github.com/observa2027"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="contact__link"
                            >
                                Observa on GitHub
                                <ArrowUpRight size={17} />
                            </a>
                        </article>
                    </div>
                </div>
            </section>

            <section className="contact__closing">
                <div className="contact__container">
                    <MessageCircle size={30} />

                    <h2>Every great product starts with a conversation.</h2>

                    <p>
                        Whether you're exploring our products or have
                        ideas to share, let's connect.
                    </p>

                    <a
                        href={`mailto:${email}`}
                        className="contact__cta"
                    >
                        Send us an email
                        <ArrowUpRight size={17} />
                    </a>
                </div>
            </section>
        </main>
    );
};

export default Contact;
