
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import DocumentationLayout from "../../components/Documentation/DocumentationLayout.tsx";
import { observaDocs } from "../../docs/observa/manifest.ts";

import "./DocumentationPage.scss";

const markdownFiles = import.meta.glob<string>(
    "../../docs/observa/*.md",
    {
        query: "?raw",
        import: "default",
    }
);




const DocumentationPage = () => {
    const { slug = "overview" } = useParams();
    const navigate = useNavigate();

    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const assetBasePath = `${import.meta.env.BASE_URL}docs/observa`;
    useEffect(() => {
        let active = true;

        const loadDocumentation = async () => {
            setLoading(true);
            setError("");
            setContent("");

            const pageExists = observaDocs.sections.some((section) =>
                section.pages.some((page) => page.slug === slug)
            );

            if (!pageExists) {
                setError("Documentation page not found.");
                setLoading(false);
                return;
            }

            const markdownPath = `../../docs/observa/${slug}.md`;
            const loadMarkdown = markdownFiles[markdownPath];

            if (!loadMarkdown) {
                setError("Documentation content not found.");
                setLoading(false);
                return;
            }

            try {
                const markdown = await loadMarkdown();

                if (active) {
                    setContent(markdown);
                    setLoading(false);
                }
            } catch {
                if (active) {
                    setError("Unable to load documentation.");
                    setLoading(false);
                }
            }
        };

        void loadDocumentation();

        return () => {
            active = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <div className="documentation-page__status">
                Loading documentation...
            </div>
        );
    }

    if (error) {
        return (
            <div className="documentation-page__status">
                {error}
            </div>
        );
    }

    return (
        <DocumentationLayout
            productName={observaDocs.productName}
            version={observaDocs.version}
            sections={observaDocs.sections}
            currentSlug={slug}
            content={content}
            assetBasePath={assetBasePath}
            onNavigate={(nextSlug) =>
                navigate(`/documentation/observa/${nextSlug}`)
            }
        />
    );
};

export default DocumentationPage;
