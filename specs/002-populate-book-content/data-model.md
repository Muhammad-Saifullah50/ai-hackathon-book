# Data Model: Book Content Generation

This document outlines the key entities involved in the "Populate Book Content" feature, based on the `FEATURE_SPEC`. It describes their attributes and relationships, forming the conceptual data model for content generation.

## Entities

### Book

-   **Description**: Represents the entire work, "Computer Science Education in the Era of AI".
-   **Attributes**:
    -   `title`: String (e.g., "Computer Science Education in the Era of AI")
    -   `introduction`: Array of Strings (sections for the book's introduction)
    -   `chapters`: Array of `Chapter` objects
    -   `writing_guidelines`: Object (tone, style, component usage, diagram types)
    -   `output_format`: Object (expected structure for generated MDX)
-   **Relationships**: Contains multiple `Chapter` entities.

### Chapter

-   **Description**: A primary division of the book.
-   **Attributes**:
    -   `title`: String (e.g., "Foundations of Computer Science")
    -   `sections`: Array of `Section` objects
-   **Relationships**: Contained within a `Book` entity. Contains multiple `Section` entities.

### Section

-   **Description**: A subdivision within a chapter, containing the core written content.
-   **Attributes**:
    -   `title`: String (e.g., "Historical evolution")
    -   `content`: String (the generated MDX content for this section)
    -   `diagram_required`: Boolean (indicates if a Mermaid diagram is expected)
-   **Relationships**: Contained within a `Chapter` entity.

### MDX Component

-   **Description**: A reusable UI element (e.g., `<Alert>`, `<Callout>`, `<Card>`) used for specific formatting purposes within the generated MDX.
-   **Attributes**:
    -   `name`: String (e.g., "Alert", "Callout", "Card")
    -   `purpose`: String (e.g., "for warnings", "for highlights", "for examples")
-   **Relationships**: Used within `Section` content.

### Mermaid Diagram

-   **Description**: A text-based syntax for generating diagrams and flowcharts within the content.
-   **Attributes**:
    -   `type`: String (e.g., "learning workflows", "AI-assisted curriculum pipelines", "architecture of RAG tools")
    -   `syntax`: String (the Mermaid syntax block)
-   **Relationships**: Embedded within `Section` content when `diagram_required` is true.
