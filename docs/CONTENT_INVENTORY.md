# Content inventory and owner review

| Content | Source | Publication |
| --- | --- | --- |
| Name, short name, country, academic identity, biography and contact | `src/data/profile.ts` | Owner-supplied identity and stable Undergraduate title. November 2026 semester snapshot stays in data. |
| Technical skills | `src/data/skills.ts` | 48 entries across six categories. Fundamentals and active study follow the submitted labels. Unrated entries carry no proficiency claim. |
| Current learning and résumé selection | `src/data/resume.ts` | Five learning activities. AWS is described as exam preparation and study. |
| Education | `src/data/education.ts` | Five existing entries, full A/L subject names and confirmed grades. Dream Cad is shown as last recorded ongoing. |
| Projects | `src/data/projects.ts` | One web collection and three university case studies. Four retired legacy records remain in `src/data/legacy-projects.ts` outside the public showcase. |
| Certificates and services | `src/data/credentials.ts` | One supplied AWS IoT course completion record is public. Two Moratuwa participation records are drafts. Services remain unpublished. |
| Public anchors | `src/lib/navigation.ts` | Home, About, Skills, Education, Projects and Contact. The learning panel also has a direct anchor. |
| Original assets | `public/`, `portfolio-reference/` | Original portraits, current transparent portrait and palette reference retained. |
| Original working tree manifest | [Migration baseline](MIGRATION_BASELINE.md) | Includes the original corrected JSX and percentages for historical reference. |

## Confirmed for current publication

- Owner-provided university, faculty, degree wording and specialization. Public copy uses the stable Undergraduate title.
- O/L and A/L exam details from the existing records and the owner-supplied A/L subject names and grades. The IJSE entry retains the existing course details.
- Existing GitHub and LinkedIn destinations, public contact information and six Behance gallery URLs. The résumé uses public email, city, country and professional links.
- The web collection retains only the E-Commerce and Travel Guide Behance links. Their original descriptions are presented as project briefs. The résumé lists the three documented university projects, with no claims about individual contribution.

## Owner review and missing evidence

- Confirm the current Dream Cad course status and Revit level before adding a completion or proficiency claim.
- Confirm any published university enrollment or expected graduation dates. The previous site listed 2025–2029 without distinguishing expected graduation. The current public pages omit those dates and the historical semester snapshot.
- Verify the university projects' status, individual roles, implemented features and test outcomes before publishing measured results or project-linked personal skills. See [media and evidence needs](ASSETS_REQUIRED.md).
- Provide verified certificate titles, issuers and completion evidence before publication. AWS certification preparation is an active learning activity.
- Supply an approved public CV PDF to activate Download CV. View Resume currently opens the print-friendly HTML résumé.
- Optional assets include approved institution logos, original project screenshots and further project evidence. Existing footage and portrait assets do not need replacement for Phase 05.

English is the default. Public interface strings and portfolio descriptions have Sinhala translations in `src/data/translations.ts`. Proper names, technical terminology and third-party GitHub text are kept in their source form.

The command palette indexes the approved routes and projects, including direct anchors for the two retained web projects. The digital card exports public name, role, email and production URL. No phone or home address is included in the vCard.
