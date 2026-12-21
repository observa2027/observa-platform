
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";
import "./MarkdownRenderer.scss";

interface MarkdownRendererProps {
    content: string;
    assetBasePath?: string;
}

const resolveAssetPath = (
    source: string | undefined,
    assetBasePath?: string,
): string | undefined => {
    if (!source) {
        return source;
    }

    if (
        /^(https?:)?\/\//i.test(source) ||
        source.startsWith("/") ||
        source.startsWith("data:")
    ) {
        return source;
    }

    if (!assetBasePath) {
        return source;
    }

    const base = assetBasePath.replace(/\/+$/, "");
    const relativePath = source.replace(/^\.\/+/, "");

    return `${base}/${relativePath}`;
};

const MarkdownRenderer = ({
                              content,
                              assetBasePath,
                          }: MarkdownRendererProps) => {
    const components: Components = {
        img: ({ node: _node, src, alt, ...props }) => (
            <img
                {...props}
                src={resolveAssetPath(src, assetBasePath)}
                alt={alt ?? ""}
                loading="lazy"
            />
        ),

        a: ({ href, children, ...props }) => {
            const isExternal =
                href?.startsWith("http://") ||
                href?.startsWith("https://");

            return (
                <a
                    {...props}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                >
                    {children}
                </a>
            );
        },

        table: ({ children }) => (
            <div className="markdown-renderer__table-wrapper">
                <table>{children}</table>
            </div>
        ),

        pre: ({ children }) => (
            <pre className="markdown-renderer__code-block">
                {children}
            </pre>
        ),
    };

    const videoPath = resolveAssetPath(
        "assets/videos/product-walkthrough-compressed.mp4",
        assetBasePath,
    );

    return (
        <article className="markdown-renderer">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={components}
            >
                {content}
            </ReactMarkdown>

            <section className="markdown-renderer__video-section">
                <h2>Product Walkthrough</h2>

                <p>
                    Watch the following demonstration to see the Observa
                    Dashboard in action.
                </p>

                <video
                    className="markdown-renderer__video"
                    controls
                    preload="metadata"
                    playsInline
                    src={videoPath}
                >
                    Your browser does not support video playback.
                </video>
            </section>
        </article>
    );
};

export default MarkdownRenderer;
