-- Phase 09: repair the 15 verified CP437/UTF-8 seed mismatches.
-- Apply once in the Supabase SQL Editor after reviewing the affected fields.
-- Only exact observed corrupted values are replaced. Owner edits are skipped.
begin;
create temporary table phase09_unicode_repaired (record_id text, field text) on commit drop;

with repaired as (
  update public.projects set title = U&'TITANX \2014 Autonomous Sumo Robot'
  where id = 'titanx-autonomous-sumo-robot' and (title) collate "C" = U&'TITANX \0393\00c7\00f6 Autonomous Sumo Robot'
  returning id
)
insert into phase09_unicode_repaired select id, 'projects.title' from repaired;

with repaired as (
  update public.projects set title = U&'4-bit SAR ADC (0\20135 V)'
  where id = '4-bit-sar-adc' and (title) collate "C" = U&'4-bit SAR ADC (0\0393\00c7\00f45 V)'
  returning id
)
insert into phase09_unicode_repaired select id, 'projects.title' from repaired;

with repaired as (
  update public.projects set summary = U&'An electronics project exploring successive approximation for a nominal 0\20135 V input and a 4-bit digital output.'
  where id = '4-bit-sar-adc' and (summary) collate "C" = U&'An electronics project exploring successive approximation for a nominal 0\0393\00c7\00f45 V input and a 4-bit digital output.'
  returning id
)
insert into phase09_unicode_repaired select id, 'projects.summary' from repaired;

with repaired as (
  update public.projects set content = jsonb_set(content, '{sections,1,text}', to_jsonb(U&'Four bits provide 16 possible codes. For an ideal 5 V span the step is 5 \00f7 16 = 0.3125 V. The range and step are design values. The supplied notes contain no confirmed measurement table.'::text), false)
  where id = '4-bit-sar-adc' and (content #>> '{sections,1,text}') collate "C" = U&'Four bits provide 16 possible codes. For an ideal 5 V span the step is 5 \251c\2556 16 = 0.3125 V. The range and step are design values. The supplied notes contain no confirmed measurement table.'
  returning id
)
insert into phase09_unicode_repaired select id, 'projects.content.sections.1.text' from repaired;

with repaired as (
  update public.education set period = U&'2018\20132020'
  where id = '1' and (period) collate "C" = U&'2018\0393\00c7\00f42020'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.period' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,1}', to_jsonb(U&'Mathematics \2014 B'::text), false)
  where id = '1' and (content #>> '{details,1}') collate "C" = U&'Mathematics \0393\00c7\00f6 B'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.1' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,2}', to_jsonb(U&'Science \2014 B'::text), false)
  where id = '1' and (content #>> '{details,2}') collate "C" = U&'Science \0393\00c7\00f6 B'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.2' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,3}', to_jsonb(U&'English \2014 C'::text), false)
  where id = '1' and (content #>> '{details,3}') collate "C" = U&'English \0393\00c7\00f6 C'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.3' from repaired;

with repaired as (
  update public.education set period = U&'2020\20132023'
  where id = '2' and (period) collate "C" = U&'2020\0393\00c7\00f42023'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.period' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,1}', to_jsonb(U&'Science for Technology \2014 A'::text), false)
  where id = '2' and (content #>> '{details,1}') collate "C" = U&'Science for Technology \0393\00c7\00f6 A'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.1' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,2}', to_jsonb(U&'Information and Communication Technology \2014 A'::text), false)
  where id = '2' and (content #>> '{details,2}') collate "C" = U&'Information and Communication Technology \0393\00c7\00f6 A'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.2' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,3}', to_jsonb(U&'Engineering Technology \2014 B'::text), false)
  where id = '2' and (content #>> '{details,3}') collate "C" = U&'Engineering Technology \0393\00c7\00f6 B'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.3' from repaired;

with repaired as (
  update public.education set content = jsonb_set(content, '{details,4}', to_jsonb(U&'District Rank \2014 32'::text), false)
  where id = '2' and (content #>> '{details,4}') collate "C" = U&'District Rank \0393\00c7\00f6 32'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.content.details.4' from repaired;

with repaired as (
  update public.education set period = U&'2023\20132024'
  where id = '3' and (period) collate "C" = U&'2023\0393\00c7\00f42024'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.period' from repaired;

with repaired as (
  update public.education set period = U&'2025\2013Present (last recorded)'
  where id = '4' and (period) collate "C" = U&'2025\0393\00c7\00f4Present (last recorded)'
  returning id
)
insert into phase09_unicode_repaired select id, 'education.period' from repaired;

select count(*) as corrected_fields from phase09_unicode_repaired;
commit;
