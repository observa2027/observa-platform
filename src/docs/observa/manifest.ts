import type { DocumentationSection } from "../../components/Documentation/DocumentationSidebar";

export const observaDocs = {
    productId: "observa",
    productName: "Observa Dashboard",
    version: "1.0.0",
    sections: [
        {
            title: "Introduction",
            pages: [
                { title: "Overview", slug: "overview" },
                { title: "Features", slug: "features" },
                { title: "Architecture", slug: "architecture" },
            ],
        },
        {
            title: "Getting Started",
            pages: [
                { title: "Getting Started", slug: "getting-started" },
                { title: "Installation", slug: "installation" },
                { title: "Configuration", slug: "configuration" },
            ],
        },
        {
            title: "Guides",
            pages: [
                { title: "Dashboard Guide", slug: "dashboard-guide" },
                { title: "Troubleshooting", slug: "troubleshooting" },
            ],
        },
    ] satisfies DocumentationSection[],
};