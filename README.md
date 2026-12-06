# srikarchundury.github.io

This is the personal website and portfolio of Srikar Chundury, built with Next.js and deployed via GitHub Pages.

## Features
- Modular React components
- Static site generation with Next.js
- Deployed using the `gh-pages` workflow
- Professional design and structure

## Publication citations

Edit `json_data/publications.json` in `srikarchundury-site-data`. Each
`citations` entry has a display `label`, a BibTeX `type` and `key`, and a
`fields` object. An optional `sourceUrl` links the citation label to its source
record. Use separate entries for versions that should be cited
separately. Use `authorNote` for a contribution statement beside the byline.
If a record is pending or a program link is all that is available,
use `citationNote` or `citationSource` (with a `label` and `url`) respectively.

Regenerate `json_data/publications.json.bin` using the site-data repo's existing
encoding workflow. The Next.js build reads that asset from the sibling checkout.
If the checkout is absent, it follows the publications URL in the published
site-data manifest. Rebuild and redeploy the website after citation updates so
the exported Publications HTML contains the latest records.

## Credits
- Built and maintained by Srikar Chundury
- Assisted by OpenAI GPT-4.1 for code review, automation, and best practices

## License
See [LICENSE](LICENSE) for usage terms. If you use or adapt any part of this project, you must give credit to Srikar Chundury.
