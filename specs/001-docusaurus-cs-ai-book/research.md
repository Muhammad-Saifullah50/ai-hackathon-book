# Research: Docusaurus Book with Tailwind and shadcn/ui

## Decisions

- **CSS Framework**: Tailwind CSS will be used for styling.
- **Component Library**: shadcn/ui will be used for UI components like alerts and cards.
- **Diagrams**: Mermaid.js will be used for rendering diagrams from Markdown.

## Rationale

- **Tailwind CSS**: It is a highly popular and utility-first CSS framework that allows for rapid UI development and easy customization, which aligns with the goal of a modern-looking book.
- **shadcn/ui**: This is not a component library but a collection of reusable components that can be copied into the project. This gives full control over the code and avoids dependency issues. It's also designed to work well with Tailwind CSS.
- **Mermaid.js**: It's the standard for rendering diagrams from text in Markdown and is well-supported by Docusaurus.

## Alternatives Considered

- **Bootstrap/Material UI**: These are more traditional component libraries. While powerful, they are less flexible than Tailwind CSS and can be harder to customize to a specific design.
- **Other diagramming libraries**: PlantUML, etc. Mermaid.js is the most common and has the best Docusaurus integration.
