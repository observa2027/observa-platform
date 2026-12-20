
import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";

import DocumentationSidebar, {
    type DocumentationSection,
} from "./DocumentationSidebar";

import MarkdownRenderer from "./MarkdownRenderer";
import "./DocumentationLayout.scss";

interface DocumentationLayoutProps {
    productName: string;
    version?: string;
    sections: DocumentationSection[];
    currentSlug: string;
    content: string;
    assetBasePath?: string;
    onNavigate: (slug: string) => void;
}

const DocumentationLayout = ({
                                 productName,
                                 version = "Current",
                                 sections,
                                 currentSlug,
                                 content,
                                 assetBasePath,
                                 onNavigate,
                             }: DocumentationLayoutProps) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleNavigate = (slug: string) => {
        onNavigate(slug);
        setSidebarOpen(false);
    };

    return (
        <main className="documentation-layout">
            <header className="documentation-layout__header">
                <div className="documentation-layout__header-brand">
                    <BookOpen size={22} />

                    <div>
                        <span className="documentation-layout__brand-name">
                            {productName}
                        </span>

                        <span className="documentation-layout__brand-version">
                            Documentation · {version}
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className="documentation-layout__menu-toggle"
                    onClick={() => setSidebarOpen((previous) => !previous)}
                    aria-label={
                        sidebarOpen
                            ? "Close documentation navigation"
                            : "Open documentation navigation"
                    }
                    aria-expanded={sidebarOpen}
                >
                    {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </header>

            <div className="documentation-layout__body">
                {sidebarOpen && (
                    <button
                        type="button"
                        className="documentation-layout__backdrop"
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Close navigation"
                    />
                )}

                <aside
                    className={`documentation-layout__sidebar ${
                        sidebarOpen
                            ? "documentation-layout__sidebar--open"
                            : ""
                    }`}
                >
                    <DocumentationSidebar
                        sections={sections}
                        currentSlug={currentSlug}
                        onNavigate={handleNavigate}
                    />
                </aside>

                <section className="documentation-layout__content">
                    <div className="documentation-layout__content-inner">
                        <MarkdownRenderer
                            content={content}
                            assetBasePath={assetBasePath}
                        />
                    </div>
                </section>
            </div>
        </main>
    );
};

export default DocumentationLayout;
