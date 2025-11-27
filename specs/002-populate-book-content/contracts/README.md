# Contracts: Book Content Generation

This document outlines the "contracts" for the book content generation feature. As this is primarily a CLI/script-based content generation process, these contracts refer to the expected input structure and the guaranteed output format, rather than traditional API endpoints.

## Input Contract

The primary input to the content generation system is the `book_structure` as defined in the initial feature specification (`specs/002-populate-book-content/spec.md`). This structure is an object describing the hierarchical organization of the book, including:

-   **`introduction`**: An array of strings representing introductory sections.
-   **`chapters`**: An array of chapter objects, each with a `title` and an array of `sections` (each with a `title`).
-   **`writing_guidelines`**: An object detailing tone, style, component usage, and diagram types.
-   **`output_format`**: An object specifying the expected final output structure (e.g., MDX files).

## Output Contract

The content generation system guarantees the following output:

-   **MDX Files**: For each chapter and section defined in the `book_structure`, a corresponding MDX file will be generated.
-   **File Naming**: MDX files will follow a consistent naming convention (e.g., `docs/01-introduction/what-is-ai.mdx`).
-   **Content Adherence**: The generated MDX content will strictly adhere to the `writing_guidelines` (tone, style, minimal jargon, short paragraphs).
-   **Component Usage**: `shadcn/ui` components (`<Alert>`, `<Callout>`, `<Card>`) will be used as specified for warnings, highlights, and examples, respectively.
-   **Mermaid Diagrams**: Where `diagram_required` is implied or explicitly specified, Mermaid diagram syntax will be correctly embedded within the MDX.
-   **Chapter Conclusion**: Every chapter's MDX will end with "Key Takeaways", "Questions for Reflection", and "Practical Exercise" sections.
-   **Error Handling**: In cases of content generation errors, placeholder MDX with inline comments detailing the error will be inserted (as per FR-008).
