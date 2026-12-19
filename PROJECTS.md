# Maintaining the projects archive

Add an object to the `projects` array in `projects-config.json`. The archive follows array order.

| Field | Usage |
| --- | --- |
| `id` | Unique, stable identifier used as the React key |
| `name` | Repository name |
| `displayName` | Public project title |
| `description` | Short summary of the work and any verified results |
| `technologies` | Array of technology labels |
| `categories` | Array of exact keys from the top-level `categories` object |
| `url` | Link opened by the project card |
| `featured` | Optional boolean that highlights research in the archive |
| `isThesis` | Optional boolean that also enables the featured styling |

To introduce a filter, add a key and display label to the top-level `categories` object. Projects can appear under multiple filters. Counts are calculated from membership.

The homepage curates a separate list in `src/App.jsx` with context and supporting links. Keep its titles and URLs consistent with the archive. Run `npm run build` and check the filters at `/index-projects.html`.
