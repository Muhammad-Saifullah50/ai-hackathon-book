# Data Model: Docusaurus Book

The data for this project is the content of the book itself, which is stored as Markdown (MDX) files.

## Entities

- **Chapter**: A main section of the book, represented by a directory in the `docs` folder.
- **Page/Subsection**: A page within a chapter, represented by an `.md` or `.mdx` file.

## Schema

Each page (`.md`/`.mdx` file) will have the following frontmatter:

- `title`: The title of the page.
- `description`: A brief description of the page.
- `slug`: The URL slug for the page.
- `sidebar_position`: The position of the page in the sidebar.
- `hide_table_of_contents`: (Optional) Whether to hide the right-side table of contents.
