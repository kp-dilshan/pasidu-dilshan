# Supabase contact setup

The contact API writes inquiries to Supabase. A disabled or unreachable database returns a service-unavailable result, preserves the visitor’s form entries, and leaves the email action available. For the optional managed content cutover and owner dashboard, follow the [Phase 09 admin setup](ADMIN_SETUP.md).

## 1. Supabase project එක සකස් කරන්න

1. [Supabase Dashboard](https://supabase.com/dashboard) එකෙන් development සඳහා වෙනම project එකක් සාදන්න. ඔබට ගැළපෙන free plan එක තෝරන්න. Existing production project එකේ මේ migrations ධාවනය කිරීමට පෙර review කරන්න.
2. Project URL එක සහ Project Settings හි API Keys යටතේ server secret key එක ලබාගන්න. නව `sb_secret_…` key එක සුදුසුයි. දැනට legacy `service_role` key භාවිත කරනවා නම් එයත් server-side configuration එකෙන් සහාය දක්වයි. [Supabase API keys](https://supabase.com/docs/guides/api/api-keys)
3. Repository root එකේ `.env.local` වෙත පහත variables එකතු කරන්න. දැනට තිබෙන වෙනත් variables සුරකින්න. මෙම ගොනුව Git ignore කරයි. Keys සහ rate-limit secret එක chat, screenshots හෝ public variables තුළ තබන්න එපා.

```dotenv
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SECRET_KEY=
CONTACT_RATE_LIMIT_SECRET=
```

`NEXT_PUBLIC_SUPABASE_URL` එක දැනටමත් තිබේ නම් එය URL fallback එකක් ලෙස භාවිත කළ හැකියි. Legacy key සඳහා `SUPABASE_SERVICE_ROLE_KEY` භාවිත කරන්න. එකිනෙකට වෙනස් Supabase projects වල URL හා key මිශ්‍ර නොකරන්න. Rate-limit secret එක Supabase key එකෙන් වෙනස්, අවම වශයෙන් අක්ෂර 32ක් ඇති random අගයක් විය යුතුයි. Node.js මඟින් එය ඔබගේ terminal එකේ පමණක් generate කරගත හැකියි.

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

## 2. Schema සහ policies apply කරන්න

Development Supabase Dashboard එකේ SQL Editor එකෙන් [migration files](../supabase/migrations) අංක අනුපිළිවෙළට ධාවනය කරන්න. ඒවා වරක් පමණක් apply කරන්න. Supabase CLI භාවිත කරනවා නම් project ref එක හොඳින් පරීක්ෂා කර, මෙම files එහි migration history මගින් manage කරන්න. [Migration guidance](https://supabase.com/docs/guides/deployment/database-migrations)

- Foundation එකේ profiles, projects, categories, project media, skills, project-skill associations, education, certificates, services සහ site settings තියෙනවා. Stable IDs, timestamps, ordering සහ publication state සලසා ඇත.
- Inquiry සහ rate-window tables දෙකටම RLS සහ explicit grants භාවිත කරනවා. Phase 09 migration එකෙන් අනුමත owner පමණක් inquiries කියවීමට, status වෙනස් කිරීමට සහ delete කිරීමට හැකියාව ලැබෙනවා. Submission RPC එක service role එකට පමණයි. [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
- `portfolio-public` bucket එකට අනුමත publish-ready assets තබන්න. Public bucket URL තිබෙන අය asset එක download කළ හැකියි. `portfolio-private` bucket එක drafts සහ private assets සඳහායි. Public roles දෙකටම මෙම buckets වෙත upload/delete අවසර නැහැ. File size limit **25 MiB**. MIME allowlist එක images, MP4/WebM සහ PDF පමණයි. දැනට ඇති local assets migrate කරන්න අවශ්‍ය නැහැ. [Supabase Storage buckets](https://supabase.com/docs/guides/storage/buckets/creating-buckets)

## 3. Contact connection එක verify කරන්න

1. `.env.local` save කර Next.js dev server එක නැවත ආරම්භ කරන්න. දැනට භාවිත port එක 3102 නම් `npm.cmd run dev -- --port 3102` ධාවනය කරන්න.
2. [Contact form](http://localhost:3102/#contact) එකෙන් ඔබගේ **development project** සඳහා පමණක් synthetic inquiry එකක් යවන්න.
3. UI එක “Your inquiry was saved” පෙන්වන්නේ database transaction එක සාර්ථක වූ පසුවයි. SQL Editor එකේ පහත query එකෙන් timestamp සහ status පරීක්ෂා කරන්න. Sender email හෝ message එක screenshot හෝ log එකකට ඇතුළත් කිරීම අවශ්‍ය නැහැ.

```sql
select id, status, created_at
from public.inquiries
order by created_at desc
limit 5;
```

4. එකම inquiry එක මිනිත්තු 15ක් ඇතුළත නැවත යැවූ විට duplicate response එක ලැබේ. මිනිත්තු 15ක window එකකට bucket එකක උපරිම attempts 5යි. Vercel හි platform header එකෙන් IP bucket එක තෝරන අතර local සහ වෙනත් hosts default shared bucket එකක් භාවිත කරනවා. Raw IP database එකේ තැන්පත් කරන්නේ නැහැ. [Vercel request headers](https://vercel.com/docs/headers/request-headers)
5. Database එක නොලැබෙන විට form fields රැඳෙනවා. **Open Email Draft** හෝ public email address එක භාවිත කළ හැකියි. Contact API එක email එකක් ස්වයංක්‍රීයව යවන්නේ නැහැ.

## Content seed and retention

Typed repository content Phase 08 හි public source of truth එකයි. Phase 09 සඳහා review කළ හැකි SQL preview එක locally generate කරන්න.

```powershell
New-Item -ItemType Directory -Force .npm-cache
node scripts/preview-portfolio-seed.mjs --output .npm-cache/portfolio-seed.sql
```

Script එක external database එකකට connect වෙන්නේ නැහැ. Preview එක පරීක්ෂා කර තෝරාගත් development environment එකේ apply කරන්න. Existing rows overwrite වෙන්නේ නැහැ. Removed projects, draft certificates, semester snapshot, inquiries, keys සහ unverified project associations seed නොවේ. Phase 09 source-of-truth switch එක වෙනම review කරන්න.

Before receiving real inquiries, agree on inbox retention and who may access it. Periodically remove expired rate-window rows through a trusted database job or SQL Editor. For example, delete windows older than one day with `delete from public.inquiry_rate_windows where window_id < floor(extract(epoch from now()) / 900) - 96;`. This does not remove inquiry records.

## පරීක්ෂා කළ දේ

Local PostgreSQL WASM database එකකට migrations තුන සහ seed එක apply කළා. Synthetic inquiries පහක් save වුණා. Duplicate rejection, rate limit, private inquiry access සහ modeled Storage tables වල policies සාර්ථකව පරීක්ෂා කළා.

`pasidu-portfolio-v2` project එකේ migrations තුන apply කළ පසු port 3102 හි contact form එකෙන් `PHASE 08 TEST P08-3102-8F31` යැව්වා. Supabase එකේ එයට අදාළ `new` row එකක් පමණක් තිබුණු බව තහවුරු කළා. Publishable key එකට profiles query කළ හැකි වුණා. Inquiry rows කියවීම හෝ submission RPC එක සෘජුව භාවිත කිරීම PostgreSQL මඟින් අවහිර කළා. Hosted buckets දෙකේ visibility සහ duplicate/rate-limit ප්‍රතිචාරත් තහවුරු කළා. වෙනම local preview එකක database එකට සම්බන්ධ වීමට නොහැකි විට form details රැඳෙන බව සහ email fallback එක පෙනෙන බව Chrome එකෙන් පරීක්ෂා කළා.
