import rawObservaDocs from "./manifest.json";

interface DocumentationPage {
    title: string;
    slug: string;
}

interface DocumentationSection {
    title: string;
    pages: DocumentationPage[];
}

interface ProductDocumentation {
    productId: string;
    productName: string;
    version: string;
    sections: DocumentationSection[];
}

export const observaDocs =
    rawObservaDocs satisfies ProductDocumentation;