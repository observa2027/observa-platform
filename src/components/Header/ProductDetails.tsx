
import { useParams, Link } from "react-router-dom";
import {
    Activity,
    ArrowLeft,
    ArrowUpRight,
    BookOpen,
    Boxes,
    CheckCircle2,
    GitBranch,
    Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import products from "../../data/products.json";
import "./ProductDetails.scss";

const icons: Record<string, LucideIcon> = {
    Activity,
    Boxes,
};

const ProductDetails = () => {
    const { productId } = useParams<{
        productId: keyof typeof products;
    }>();

    const product = productId
        ? products[productId]
        : undefined;

    if (!product) {
        return (
            <main className="product-details">
                <div className="product-details__container">
                    <h1>Product not found</h1>
                    <Link to="/#products">
                        <ArrowLeft size={17} />
                        Back to products
                    </Link>
                </div>
            </main>
        );
    }

    const Icon = icons[product.icon] ?? Package;

    const documentationUrl = product.documentationSlug
        ? `/documentation/${productId}/${product.documentationSlug}`
        : undefined;

    return (
        <main className="product-details">
            <section className="product-details__hero">
                <div className="product-details__container">
                    <Link
                        to="/#products"
                        className="product-details__back"
                    >
                        <ArrowLeft size={17} />
                        Back to products
                    </Link>

                    <div className="product-details__icon">
                        <Icon size={34} />
                    </div>

                    <span className="product-details__category">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <p>{product.description}</p>

                    <div className="product-details__actions">
                        <a
                            href={product.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="product-details__cta"
                        >
                            <GitBranch size={18} />
                            Explore on GitHub
                            <ArrowUpRight size={17} />
                        </a>

                        {documentationUrl && (
                            <Link
                                to={documentationUrl}
                                className="product-details__documentation"
                            >
                                <BookOpen size={18} />
                                Read Documentation
                                <ArrowUpRight size={17} />
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            <section className="product-details__content">
                <div className="product-details__container">
                    <span className="product-details__eyebrow">
                        PRODUCT CAPABILITIES
                    </span>

                    <h2>What the product offers</h2>

                    <p className="product-details__intro">
                        Explore the capabilities of {product.name}
                        within the Observa product ecosystem.
                    </p>

                    <div className="product-details__features">
                        {product.features.map((feature) => (
                            <div
                                className="product-details__feature"
                                key={feature}
                            >
                                <CheckCircle2 size={21} />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductDetails;
