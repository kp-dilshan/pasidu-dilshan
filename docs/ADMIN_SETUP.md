# Phase 09 admin setup

මෙම පියවර `pasidu-portfolio-v2` development project එකට අදාළයි. Phase 08 inquiry records දැනට තිබෙන ආකාරයටම තබාගන්න.

## 1. SQL files දෙක apply කරන්න

Supabase Dashboard → **SQL Editor → New query** වෙත යන්න. පහත file දෙකේ සම්පූර්ණ SQL වෙන වෙනම paste කර **Run** කරන්න. පළමු file එක සාර්ථක වූ පසු දෙවැනි file එක ධාවනය කරන්න.

1. [20261223000400_portfolio_owner.sql](../supabase/migrations/20261223000400_portfolio_owner.sql)
2. [20261223000500_public_content.sql](../supabase/migrations/20261223000500_public_content.sql)

Phase 08 files දැනට apply කර ඇති බැවින් ඒවා නැවත ධාවනය කිරීම අවශ්‍ය නැහැ. Data API enabled තබන්න. Grants සහ Row Level Security (RLS) migrations වලම සකසා තිබෙනවා. SQL Editor එකෙන් කළ changes CLI migration history එකට ඇතුළත් නොවන නිසා, CLI භාවිතයට මාරු වන විට history එක reconcile කරන්න.

## 2. Owner account එක සාදන්න

1. Dashboard → **Authentication → Users → Add user → Create new user** යන්න. ඔබට අයත් email එක සහ password manager එකකින් generate කළ password එක භාවිත කරන්න. ඔබම email එක තහවුරු කර තිබේ නම් Auto Confirm User තෝරන්න.
2. User table එකෙන් account එකේ **User UID** copy කරන්න. SQL Editor එකේ පහත SQL එකේ placeholder එක එම UUID එකෙන් මාරු කර ධාවනය කරන්න.

```sql
insert into portfolio_private.owner (user_id)
values ('PASTE_OWNER_USER_UUID_HERE'::uuid);
```

3. **Authentication → Sign In / Providers** හි **Allow new users to sign up** සහ **Allow anonymous sign-ins** off තබන්න. Email provider එක allow කරන්න. Admin app එකට registration route එකක් නැහැ. Owner UID එක SQL වලින් අනුමත වූ පසුව sign-in access ලැබෙනවා. [Supabase Auth settings](https://supabase.com/docs/guides/auth/general-configuration)
4. `.env.local` තුළ දැනට ඇති Supabase URL සහ `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` තබන්න. Phase 08 inquiry writer එකට `SUPABASE_SECRET_KEY` සහ `CONTACT_RATE_LIMIT_SECRET` තවදුරටත් අවශ්‍යයි. Dashboard operations owner session සහ RLS භාවිත කරනවා.

## 3. Verified content initialize කරන්න

PowerShell එකෙන් repository root එකේ ධාවනය කරන්න.

```powershell
New-Item -ItemType Directory -Force .npm-cache | Out-Null
node scripts/preview-portfolio-seed.mjs --managed --output .npm-cache/phase09-portfolio-seed.sql
```

SQL file එක Node.js මඟින් UTF-8 ලෙස ලියනවා. PowerShell pipeline එක හරහා output යැවීමෙන් වළකින්න. Generated file එක review කර SQL Editor හි **Run** කරන්න. Seed එකේ project collections, approved certificate සහ verified public data ඇතුළත්. Existing matching rows overwrite නොවන නිසා කලින් seed එකක් apply කළා නම් public cutover එකට පෙර එම rows review කරන්න. Seed එක inquiries හෝ Auth users වෙනස් කරන්නේ නැහැ.

Seed එක සාර්ථක වූ පසු `.env.local` තුළ `PORTFOLIO_CONTENT_SOURCE=supabase` එක් කර dev server එක restart කරන්න.

```powershell
npm.cmd run dev -- --hostname localhost --port 3102
```

[Admin login](http://localhost:3102/admin/login) වෙත ගොස් owner account එකෙන් sign in කරන්න. [Public preview](http://localhost:3102/) එකේ published content සහ පැරණි project URLs සසඳන්න. Managed mode එකේ database error එකක් ආවොත් dynamic lists තාවකාලිකව හිස්ව පෙන්වනවා. Baseline එක වෙත හිතාමතා rollback කිරීමට environment switch එක ඉවත් කර restart කරන්න. මෙය database rows හෝ migrations වෙනස් කරන්නේ නැහැ.

## 4. Dashboard භාවිතය

- **Profile** තුළ `pasidu-dilshan` record එක edit කරන්න. English/Sinhala title, biography සහ availability සඳහා වෙනම fields තිබෙනවා. Social links, location details සහ අමතර metadata සඳහා **Advanced fields** භාවිත කරන්න. Social links format එක `[{"platform":"GitHub","url":"https://github.com/…"}]` යි.
- **Projects** වල නව record එකක් stable lowercase ID සහ slug එකක් සමඟ සාදන්න. Existing project IDs සහ public URLs සුරකින්න. Web brief එකකට parent ID එක `web-development` ලෙස දෙන්න. Category record එකත් published විය යුතුයි. **Project media** තුළ order අඩුම published image එක cover එකයි. ඊළඟ images gallery එකට යනවා. **Project skills** වල relationship එක වෙනම save කරන්න. Preview dialog එක signed-in owner ට පෙනෙන content preview එකක්. Draft → Published හෝ Archived ලෙස තෝරා Save කරන්න.
- **File uploads** වලින් photo, video හෝ PDF (25 MiB දක්වා) upload කරන්න. Public approval හිස්ව තැබූ විට file එක private bucket එකට යනවා. Preview කිරීමට private asset key එක භාවිත කරන්න. පසුව **Publish private file** තෝරා confirm කර public URL එක අදාළ record එකට දෙන්න. Public bucket link එක තිබෙන ඕනෑම කෙනෙකුට file එක විවෘත කළ හැකියි. File එකට public access ඉවත් කිරීමට record එකේ references ඉවත් කර **Withdraw public file** භාවිත කරන්න. කලින් download කළ පිටපත් සහ cache වෙත එම වෙනස අදාළ වෙන්නේ නැහැ.
- **Certificates** වල title, organization, date, category සහ verification link ඇතුළත් කරන්න. File URL එකෙන් image හෝ PDF preview කර review කළ record එක publish කරන්න.
- **Skills** වල skill category ID සහ evidence මත තීරණය කළ proficiency එක තෝරන්න. Category නම් `skill-categories` settings record එකෙන් කළමනාකරණය කරන්න. **Education** වල qualification, institution, date range, status සහ description වෙනස් කරන්න.
- **Settings and résumé** හි `website` record එකෙන් SEO title/description සහ bilingual introduction සකසන්න. `resume` record එකෙන් summary, published skill IDs සහ online résumé එකේ portfolio project title/description සකසන්න. Learning records `learning` setting එකේ තිබෙනවා.
- **CV** සඳහා අලුත් PDF එක **File uploads** තුළ private file එකක් ලෙස upload කර Preview file මඟින් බලන්න. අනුමත කළ පසු **Publish private file** තෝරා ලැබෙන public URL එක copy කරන්න. **Settings and résumé** තුළ `cv` record එක විවෘත කරන්න, නැත්නම් **Add CV record** භාවිත කරන්න. **Approved PDF URL** ලෙස public URL එකත් **Download filename** ලෙස `Pasidu_Dilshan_Kariyawasam_CV.pdf` එකත් save කර **Published** තෝරන්න. මෙයින් homepage සහ About කොටසේ **Download CV**, `/resume` හි **View CV** සහ **Download CV** දිස් වේ. CV මාරු කිරීමට එම record එකේ URL සහ filename යාවත්කාලීන කරන්න. Public UI එකෙන් CV links ඉවත් කිරීමට record එක **Draft** කරන්න. කලින් public file URL එකට access ඉවත් කිරීමට **Withdraw public file** භාවිත කරන්න.
- **Inquiries** වල status filter සහ search තිබෙනවා. Record එක තෝරා message එක කියවා status save කරන්න. **Open email reply** ඔබගේ mail app එකේ draft එකක් විවෘත කරනවා. **Delete** සඳහා confirmation අවශ්‍යයි. `PHASE 08 TEST P08-3102-8F31` test record එක **Test inquiry** ලෙස පෙන්වනවා.

## 5. Owner account access recover කරන්න

Provider access හෝ password එක නැති වුණොත් Supabase project Dashboard access එක භාවිත කරන්න. Owner email account එක තිබේ නම් Supabase Auth password recovery flow සකසා එම account එකම recover කරන්න. Dashboard access ඇති විට අලුත් owner account එකක්ද create කර private allowlist එකේ UID එක SQL Editor එකෙන් මාරු කළ හැකියි.

```sql
update portfolio_private.owner
set user_id = 'PASTE_REPLACEMENT_USER_UUID_HERE'::uuid
where singleton;
```

අලුත් account එකෙන් login තහවුරු කර පැරණි account sessions Dashboard එකෙන් revoke කරන්න. Owner UID මාරු කළ විට පැරණි account එකේ admin RLS access වහාම ඉවත් වෙනවා. Credentials chat, source files හෝ Git තුළ තැබීමෙන් වළකින්න.

## Existing seed Unicode correction

පැරණි PowerShell pipeline එකෙන් seed කළ දත්තවල `ΓÇö` වැනි අකුරු පෙනේ නම් [targeted correction SQL](../supabase/repairs/phase09_seed_unicode.sql) review කරන්න. Supabase SQL Editor හි වෙනම query එකක් ලෙස එය ධාවනය කරන්න. මුල් verified values සමඟ සසඳා තහවුරු කළ text fields 15ක් හඳුනාගෙන තිබෙනවා. SQL එක record ID සහ දැනට තිබෙන අගය දෙකම exact match වූ විට පමණක් field එක නිවැරදි කරනවා. දැනටමත් update කළ fields skip වන නිසා `corrected_fields` අගය 15 ට අඩු විය හැකියි. Seed එක නැවත import කිරීමට අවශ්‍ය නැහැ.
