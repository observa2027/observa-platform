
import { BookOpen, ChevronRight } from "lucide-react";
import "./DocumentationSidebar.scss";

export interface DocumentationPage {
    title: string;
    slug: string;
}

export interface DocumentationSection {
    title: string;
    pages: DocumentationPage[];
}

interface DocumentationSidebarProps {
    sections: DocumentationSection[];
    currentSlug: string;
    onNavigate: (slug: string) => void;
}

const DocumentationSidebar = ({
                                  sections,
                                  currentSlug,
                                  onNavigate,
                              }: DocumentationSidebarProps) => {
    return (
        <nav className="documentation-sidebar">
            <div className="documentation-sidebar__heading">
                <BookOpen size={17} />
                <span>DOCUMENTATION</span>
            </div>

            {sections.map((section) => (
                <div
                    className="documentation-sidebar__section"
                    key={section.title}
                >
                    <h3 className="documentation-sidebar__section-title">
                        {section.title}
                    </h3>

                    <ul className="documentation-sidebar__pages">
                        {section.pages.map((page) => {
                            const isActive = currentSlug === page.slug;

                            return (
                                <li key={page.slug}>
                                    <button
                                        type="button"
                                        className={`documentation-sidebar__link ${
                                            isActive
                                                ? "documentation-sidebar__link--active"
                                                : ""
                                        }`}
                                        onClick={() => onNavigate(page.slug)}
                                        aria-current={
                                            isActive ? "page" : undefined
                                        }
                                    >
                                        <span>{page.title}</span>

                                        {isActive && (
                                            <ChevronRight size={16} />
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </nav>
    );
};

export default DocumentationSidebar;
