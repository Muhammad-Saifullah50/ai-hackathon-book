# Research: Content Generation Libraries and LLM Integration

## LLM API Integration

### Decision: Google Generative AI Node.js SDK
### Rationale:
-   Ensures optimal compatibility and feature access with Gemini models, which aligns with the agent's operating environment.
### Alternatives Considered:
-   **OpenAI Node.js Library**: Official library for OpenAI models, a strong contender but less direct for Gemini.
-   **LangChain.js**: Powerful framework for LLM applications, but might introduce unnecessary abstraction for direct API calls.
-   **LlamaIndex.TS**: Focused on data integration, which is not the primary immediate need for content generation.

## Markdown/MDX Manipulation

### Decision: `@mdx-js/mdx` for core compilation, with `remark` plugins for advanced transformations.
### Rationale:
-   `@mdx-js/mdx` is the official and most direct way to compile MDX content into renderable JavaScript.
-   The `remark` ecosystem, which `@mdx-js/mdx` uses internally, provides robust Abstract Syntax Tree (AST) manipulation capabilities. This is crucial for programmatically injecting `shadcn/ui` components (Alert, Callout, Card) and ensuring correct Mermaid diagram syntax and placement as required by the specification.
### Alternatives Considered:
-   **Pure `remark` with `remark-parse`, `remark-mdx`, and `remark-stringify`**: While capable of processing MDX, `@mdx-js/mdx` simplifies the final compilation step to renderable JavaScript, making it a more streamlined choice for the overall pipeline.

## Research Questions:

1.  What are the best practices and available libraries for integrating with LLM APIs in Node.js for content generation?
2.  What are the best Node.js libraries for Markdown/MDX manipulation and conversion?