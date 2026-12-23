# Project plan

| Phase | Goal |
| --- | --- |
| 00 | Audit the CRA portfolio, content and assets |
| 01 | Move to the root Next.js App Router application, centralize content and verify baseline |
| 02 | Apply the Crimson Circuit design system and test contrast and component states |
| 03 | Build the engineering-focused homepage and support a supplied CV |
| 04 | Connect native scroll progress to the existing PCB, section reveals, accessible sticky projects and motion fallbacks |
| 05 | Verify profile, education and skills and publish evidence-based descriptions |
| 06 | Add verified project media, case studies and project-specific links |
| 07 | Implement approved search, filters or quick actions |
| 08 | Add a validated contact endpoint with delivery, throttling and feedback |
| 09 | Define and build approved authenticated editing workflows |
| 10 | Run builds, cross-browser QA, accessibility and production performance checks |
| 11 | Verify a preview, confirm rollback and obtain production release approval |

The public content is kept in TypeScript data modules. The homepage renders on the server or at build time. Client components handle mobile navigation, role rotation and the local email draft.
