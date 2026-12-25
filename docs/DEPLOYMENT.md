# Phase 11 deployment

V2.0 live production release එක GitHub `main` commit `62860ba` සහ Vercel deployment `dpl_9e514ekweVyNks9T1jJn6cgidk77` මත ධාවනය වෙනවා. [Public portfolio](https://pasidu-dilshan.vercel.app/) · [Owner dashboard](https://pasidu-dilshan.vercel.app/admin/dashboard) · [Deployment record](https://vercel.com/pasidu-dilshan-kariyawasams-projects/pasidu-dilshan/9e514ekweVyNks9T1jJn6cgidk77)

Production domain එක [pasidu-dilshan.vercel.app](https://pasidu-dilshan.vercel.app/) යි. Repository එක [kp-dilshan/pasidu-dilshan](https://github.com/kp-dilshan/pasidu-dilshan) යි. Preview verification සහ explicit approval අවසන් වන තෙක් production branch merge කිරීම හෝ production promotion කිරීම සිදු නොකරන්න.

## Existing Vercel project එක සකස් කිරීම

1. Vercel Dashboard හි existing project එක විවෘත කරන්න. **Settings → Git** යටතේ repository එක සහ production branch එක `main` බව තහවුරු කරන්න. Root Directory එක repository root එකයි. `portfolio-v2` branch එක Preview සඳහා පමණක් භාවිත කරන්න.
2. Existing Vercel project එක Node.js **22.x** භාවිත කරනවා. Repository එක Node.js 22.x සහ 24.x දෙකටම සහාය දක්වනවා. `vercel.json` Next.js preset, `npm ci` සහ `npm run build` නියම කරනවා. Output Directory එක Next.js default එකට තබන්න.
3. **Settings → Environment Variables** තුළ මේ variables `portfolio-v2` Preview branch එකට එක් කරන්න. Production release එකට පෙර Production scope එකටත් එක් කරන්න. Project URL සහ key දෙකම එකම Supabase project එකෙන් ලබාගන්න.

| Variable | අගය ලබාගන්නා තැන |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `SUPABASE_SECRET_KEY` | Server-only Supabase secret key |
| `CONTACT_RATE_LIMIT_SECRET` | Supabase secret key එකෙන් වෙනස්, අක්ෂර 32ක් හෝ වැඩි random value එකක් |
| `PORTFOLIO_CONTENT_SOURCE` | `supabase` |

Secret variables දෙක Vercel හි **Sensitive** ලෙස සකසන්න. ඒවාට `NEXT_PUBLIC_` prefix එක භාවිත කිරීමෙන් වළකින්න. `SUPABASE_URL` යනු optional server-side URL override එකක්. ඉහත variables සමඟ වෙනම override එකක් අවශ්‍ය නැහැ.

4. Existing Vercel project එකෙන් `portfolio-v2` Git revision එක **Preview** ලෙස deploy කරන්න. Variables වෙනස් කළ විට එම commit එක Preview ලෙස redeploy කරන්න. Preview URL එක **Deployments** → අදාළ Preview deployment එකේ දැක්වෙනවා.

## Supabase Authentication

**Authentication → URL Configuration** හි Site URL ලෙස `https://pasidu-dilshan.vercel.app` තබන්න. Owner login එක password-based වන නිසා සාමාන්‍ය sign-in/logout සඳහා callback URL එකක් අවශ්‍ය නැහැ. Local password login එක දිගටම `http://localhost:3102/admin/login` හරහා භාවිත කළ හැකියි. පසුව recovery/callback flow එකක් සකස් කළොත් එම flow එකේ exact URLs පමණක් allowlist කරන්න. Hosted database එක නැවත seed කිරීම අවශ්‍ය නැහැ.

## Preview verification සහ release

Preview එකේ home/3D fallback, navigation, English-only public UI, themes, galleries, media, certificates සහ mobile layout බලන්න. Temporary inquiry එකකින් save වීම verify කරන්න. Owner account එකෙන් sign in/out කර private admin access සහ draft/public content sync පරීක්ෂා කරන්න. Approved CV එකක් තිබේ නම් download කරන්න. Test එකෙන් සාදන records පමණක් ඉවත් කරන්න. මෙම Preview එක එකම Supabase project එක භාවිත කරන නිසා publish කරන test content managed public site එකටත් දිස් විය හැකියි.

Preview pass වූ පසු URL එක, exact Git commit එක සහ checks සාරාංශය review කරන්න. Explicit approval ලැබුණු පසු පමණක් configured production branch එකට merge කර existing domain එකේ production deployment verify කරන්න.

## Rollback සහ updates

- Vercel **Deployments** හි දැනට production domain එක භාවිත කරන deployment එක release එකට පෙර සටහන් කරන්න. Rollback එකක් අවශ්‍ය නම් Vercel **Instant Rollback** මඟින් එම deployment එක නැවත තෝරන්න. ඉන් පසුව Git history එකට revert commit එකක් එක් කර කේතය සමාන කරන්න. Force push අවශ්‍ය නැහැ.
- V2.0 සඳහා තහවුරු කළ V1 rollback reference එක Git tag `rollback/portfolio-v1-before-v2` (`5056d4d`) සහ Vercel deployment `dpl_7CaG2TfVPh1FKhhVwm8qdLA76RRM` යි. [පෙර production deployment](https://vercel.com/pasidu-dilshan-kariyawasams-projects/pasidu-dilshan/7CaG2TfVPh1FKhhVwm8qdLA76RRM)
- Code rollback එකෙන් Supabase data ආපසු හැරෙන්නේ නැහැ. Content changes සඳහා පෙර අගයන් record-by-record restore කරන්න. විශාල changes වලට පෙර Supabase database export සහ අවශ්‍ය Storage ගොනු වෙන වෙනම ආරක්ෂිතව backup කරන්න. Backups Git තුළ තැබීමෙන් වළකින්න.
- Content updates සඳහා [admin setup guide](ADMIN_SETUP.md) බලන්න. ඉදිරි code updates සඳහා development branch එක, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, `npm.cmd run build`, Preview සහ approval flow එක භාවිත කරන්න.
- Phase 10 ලෙස performance optimization, advanced security audit සහ Lighthouse tests පසුව සිදු කළ යුතුයි.

## V2.1 rollback

Crimson Signal release එකට පෙර verified V2.0 Git reference එක `rollback/portfolio-v2.0-before-v2.1` (`62860ba`) යි. [V2.0 Vercel deployment](https://vercel.com/pasidu-dilshan-kariyawasams-projects/pasidu-dilshan/9e514ekweVyNks9T1jJn6cgidk77) එකෙන් Instant Rollback කළ හැකියි. Production environment variables සහ Supabase data V2.1 සඳහා වෙනස් කිරීමට අවශ්‍ය නැහැ.

## V2.1 production release

2026 දෙසැම්බර් 23 දින `2762f08104fec00a52e848365a288041641823f6` commit එක GitHub `main` වෙත fast-forward කර දැනට තිබෙන Vercel project එකෙන් release කළා. [Production deployment](https://vercel.com/pasidu-dilshan-kariyawasams-projects/pasidu-dilshan/5JFckTk4zNF2XTYfXAdUFh1DgxPP) එක `Ready` අතර [public domain](https://pasidu-dilshan.vercel.app/) එයට සම්බන්ධයි.

[Protected Preview](https://pasidu-dilshan-163d0cgn7-pasidu-dilshan-kariyawasams-projects.vercel.app) එකත් එම commit එකෙන් `Ready` බව Vercel metadata හරහා තහවුරු කළා. Preview එක Vercel sign-in ඉල්ලා සිටි නිසා browser පරීක්ෂා public production domain එකේ කළා. Preview එකට අදාළ environment values feature branch එකට පමණක් එක් කළා.

Production හි Supabase snapshot එකෙන් published projects 6ක්, skills 48ක් සහ certificate 1ක් තහවුරු කළා. Contact API එක `201` ලබාදුන් විට Supabase හි එක test inquiry එකක් `new` තත්ත්වයෙන් තිබුණා. පසුව එම record එක පමණක් ඉවත් කළා. Admin login page එක විවෘත වුණා. Sign-in වී නැති dashboard request එක login වෙත යොමු වූ අතර media request එක `403` ලබාදුන්නා. Owner account එකෙන් අලුතින් sign in/out කිරීම මෙම release එකේ පරීක්ෂා කළේ නැහැ.
