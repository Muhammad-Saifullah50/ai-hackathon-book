# Quickstart Guide: Book Content Generation

This guide provides a quick overview of how to set up and use the content generation CLI/script for the "Computer Science Education in the Era of AI" book.

## Prerequisites

-   Node.js (LTS version recommended)
-   npm or yarn package manager
-   Access to the LLM API (e.g., Google Gemini API key)

## Setup

1.  **Clone the Repository**: Ensure you have the project repository cloned to your local machine.
2.  **Install Dependencies**: Navigate to the root of the project and install the necessary Node.js dependencies for the content generation tool.

    ```bash
    npm install # or yarn install
    ```

3.  **Configure LLM API Key**: Set your LLM API key as an environment variable. For example, for Google Gemini:

    ```bash
    export GOOGLE_API_KEY="your_gemini_api_key"
    ```
    *(Note: Replace `GOOGLE_API_KEY` with the actual environment variable name used by the chosen SDK.)*

## Usage

The content generation is driven by the `book_structure` defined in the feature specification. The CLI tool will process this structure to generate MDX files.

### Generating All Book Content

To generate all chapters and sections of the book, run the CLI tool from the project root:

```bash
npm run generate-book # or a similar command defined in package.json
```
*(Note: The exact command will be defined during implementation, likely using a script in `package.json` that invokes the `src/cli` tool.)*

### Generating a Specific Chapter (Future Extension)

*(This functionality might be added in a future iteration for more granular control)*

```bash
npm run generate-chapter -- --chapter="Foundations of Computer Science"
```

## Output

Generated MDX files will be placed in the `docs/` directory of the Docusaurus project, following the hierarchical structure of the `book_structure`.

## Troubleshooting

-   **API Key Not Found**: Ensure your LLM API key environment variable is correctly set.
-   **Generation Errors**: Check the generated MDX files for inline error comments (as per FR-008) to understand specific generation failures.
-   **Docusaurus Build Issues**: If the Docusaurus project fails to build or serve after content generation, verify the generated MDX for syntax errors or malformed components.
