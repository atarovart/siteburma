# Page map

| Page | Russian | English | Purpose |
|---|---|---|---|
| Home | `/ru/` | `/en/` | Brand introduction and routes into the site |
| Services | `/ru/services/` | `/en/services/` | Consultation and support formats |
| Consultation | `/ru/consultation/` | `/en/consultation/` | Enquiry form prototype |
| Journal | `/ru/library/` | `/en/library/` | Article index with simple category filter |
| Article 01 | `/ru/article-01/` | `/en/article-01/` | Educational article draft about lab-result context |
| Article 02 | `/ru/article-02/` | `/en/article-02/` | Educational article draft about sustainable habits |
| Article 03 | `/ru/article-03/` | `/en/article-03/` | Educational article draft about nutrition and hair health |
| Digital products | `/ru/products/` | `/en/products/` | Placeholder catalogue for guides and workbooks |
| About | `/ru/about/` | `/en/about/` | Brand approach and biography completion points |
| FAQ | `/ru/faq/` | `/en/faq/` | Questions about scope and process |
| Contact | `/ru/contact/` | `/en/contact/` | Confirmed email contact |
| Privacy | `/ru/privacy/` | `/en/privacy/` | Bilingual privacy-policy working draft |
| Maintenance | `/ru/maintenance/` | `/en/maintenance/` | Technical works page; `noindex` |
| 404 | `/ru/404/` | `/en/404/` | Localized not-found page; `noindex` |

The root URL redirects to the Russian home page; `.htaccess` removes `index.html` and redirects legacy `.html` page URLs to their clean directory URLs. The root `404.html` is a Russian host-level fallback page. Pages remain static HTML and require no build step.
