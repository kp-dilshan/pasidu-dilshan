export const publications = ['draft', 'published', 'archived'] as const;
export const inquiryStatuses = ['new', 'in_review', 'replied', 'completed', 'archived'] as const;
export const mediaTypes = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif',
  'video/mp4': 'mp4', 'video/webm': 'webm', 'application/pdf': 'pdf',
};
type Field = { name: string; label: string; type?: 'json' | 'text' | 'email' | 'url' | 'date' | 'number' | 'long'; required?: boolean; options?: readonly string[] };
const field = (name: string, label: string, type: Field['type'] = 'text', required = false): Field => ({ name, label, type, required });
const order: Field = field('sort_order', 'Order', 'number');
const publication: Field = { name: 'publication', label: 'Publication', options: publications, required: true };
const content = (label: string) => field('content', label, 'json');
const schemas = {
  profiles: { label: 'Profile', fields: [field('full_name', 'Full name','text',true),field('display_name','Display name','text',true),
    content('Profile details · biography, contact, photograph, academic information and translations')] },
  projects: { label: 'Projects', fields: [field('slug','Public URL slug','text',true),field('title','Title','text',true),field('category_id','Category ID','text',true),
    field('parent_id','Parent project ID'),field('summary','Summary','long',true),content('Case study · status, tags, sections, links, video and featured')] },
  project_categories: { label: 'Project categories', fields: [field('label','Category name','text',true)] },
  project_media: { label: 'Project media', fields: [field('project_id','Project ID','text',true),
    {name:'kind',label:'Type',options:['image','video','document'],required:true},field('url','File URL','url',true),field('alt_text','Alternative text')] },
  skills: { label: 'Skills', fields: [field('name','Skill','text',true),field('category','Skill category ID','text',true),
    field('description','Evidence or description','long',true),{name:'proficiency',label:'Proficiency',options:['Applied in Projects','Working Knowledge','Fundamentals','Currently Learning','']}] },
  project_skills: { label: 'Project skills', fields: [field('project_id','Project ID','text',true),field('skill_id','Skill ID','text',true)] },
  education: { label: 'Education', fields: [field('title','Qualification','text',true),field('institution','Institution','text',true),field('period','Date range'),content('Education details · description, status, icon and translations')] },
  certificates: { label: 'Certificates', fields: [field('title','Title','text',true),field('issuer','Organization','text',true),field('category','Category'),field('issued_on','Issue date','date'),
    {name:'credential_status',label:'Credential status',options:['completed','participated','in-progress','planned'],required:true},
    field('verification_url','Verification link','url'),field('image_url','Certificate file URL','url')] },
  site_settings: { label: 'Settings and résumé', fields: [field('value','Settings value','json',true)] },
  inquiries: { label: 'Inquiries', fields: [{name:'status',label:'Status',options:inquiryStatuses,required:true}] },
} satisfies Record<string, { label: string; fields: Field[] }>;
export type AdminTable = keyof typeof schemas;
export const adminTables = Object.keys(schemas) as AdminTable[];
export function isAdminTable(value: string): value is AdminTable { return Object.hasOwn(schemas, value); }
export function keyFields(table: AdminTable) { return table === 'project_skills' ? ['project_id','skill_id'] : ['id']; }
export function adminSchema(table: AdminTable): { label: string; fields: Field[] } {
  const { label, fields } = schemas[table];
  return { label, fields: table === 'inquiries' ? fields : [...fields, publication, order] };
}
export function safeAsset(value: string) {
  if (value.startsWith('/') && !value.startsWith('//') && !value.includes('\\') && !/[\u0000-\u0020]/.test(value)) return true;
  try {
    const url = new URL(value);
    const path = decodeURIComponent(url.pathname).toLowerCase();
    return url.protocol === 'https:' && !url.username && !url.password
      && !path.includes('/portfolio-private/') && !path.includes('/sign/') && !path.includes('/authenticated/');
  }
  catch { return false; }
}
function safeJson(value: unknown, depth = 0): boolean {
  if (depth > 8) return false;
  if (typeof value === 'string') return value.length <= 12000 && !/^\s*(?:javascript|vbscript|data|file):/i.test(value);
  if (!value || typeof value === 'boolean' || typeof value === 'number') return true;
  if (Array.isArray(value)) return value.length <= 200 && value.every((item) => safeJson(item, depth + 1));
  if (typeof value !== 'object') return false;
  return Object.entries(value).every(([key, item]) =>
    !['__proto__','constructor','prototype'].includes(key) && safeJson(item, depth + 1)
    && (!/^(url|src|poster|href|captions|heroPortrait|portrait)$/i.test(key) || item === '' || item == null || (typeof item === 'string' && safeAsset(item))));
}
export function adminValues(table: AdminTable, form: FormData, editing: boolean) {
  const values: Record<string, unknown> = {};
  const keys = keyFields(table);
  if (table !== 'inquiries' && keys.includes('id') && !editing) {
    const id = String(form.get('id') ?? '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || id.length > 100) throw Error('Use a stable lowercase ID with hyphens.');
    values.id = id;
  }
  for (const input of adminSchema(table).fields) {
    if (editing && keys.includes(input.name)) continue;
    const value = String(form.get(input.name) ?? '').trim();
    if (input.required && !value) throw Error(`${input.label} is required.`);
    if (input.options && !input.options.includes(value)) throw Error(`Select a valid value for ${input.label}.`);
    if (input.type === 'json') {
      if (value.length > 80000) throw Error(`${input.label} is too long.`);
      let parsed: unknown;
      try { parsed = JSON.parse(value || '{}'); } catch { throw Error(`${input.label} must be valid JSON.`); }
      parsed = mergeDetails(table, String(form.get(editing ? 'key_id' : 'id') ?? ''), parsed, form);
      if (!parsed || typeof parsed !== 'object' || (input.name === 'content' && Array.isArray(parsed)) || !safeJson(parsed)) {
        throw Error(`Review the format and links in ${input.label}.`);
      }
      if (table === 'profiles' || table === 'site_settings') {
        const profile = parsed as Record<string, unknown>;
        if (profile.email && (typeof profile.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email))) throw Error('Enter a valid public contact email.');
      }
      if (table === 'site_settings' && String(form.get(editing ? 'key_id' : 'id')) === 'cv' && form.get('publication') === 'published') {
        const url = getDetail(parsed,'url');
        if (typeof url !== 'string' || !safeAsset(url) || !/\.pdf(?:\?|$)/i.test(url)) throw Error('Publish the CV with an approved PDF URL.');
      }
      values[input.name] = parsed;
      continue;
    }
    if (input.type === 'url' && value && !safeAsset(value)) throw Error(`Use a valid HTTPS or local asset URL for ${input.label}.`);
    if (input.type === 'date' && value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)))) throw Error('Enter a valid date.');
    if (input.type === 'number') {
      const number = Number(value);
      if (!Number.isInteger(number) || Math.abs(number) > 100000) throw Error('Use a whole number between −100000 and 100000.');
      values[input.name] = number;
      continue;
    }
    if (input.name === 'slug' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) throw Error('Use a lowercase URL slug with hyphens.');
    if (input.name === 'slug') {
      const id = String(form.get(editing ? 'key_id' : 'id'));
      const retired = ['portfolio-website','learning-management-system','academy-website','salon-management-system'];
      if (retired.includes(id) || retired.includes(value)) throw Error('This ID belongs to a retired project.');
      if ((id === 'web-development') !== (value === 'web-development')) throw Error('The collection uses the reserved web-development slug.');
    }
    if (input.name === 'parent_id' && value && (value !== 'web-development' || String(form.get(editing ? 'key_id' : 'id')) === value)) throw Error('Choose the web-development collection or leave the parent empty.');
    if (value.length > (input.type === 'long' ? 5000 : 2048)) throw Error(`${input.label} is too long.`);
    values[input.name] = value || (input.name === 'alt_text' ? '' : null);
  }
  return values;
}
type Detail = { key: string; label: string; type?: 'long' | 'lines' | 'localized' | 'boolean' };
const socialDetail: Detail = { key: 'socialLinks', label: 'Social links (Platform | HTTPS URL, one per line)', type: 'long' };
const profileDetails: Detail[] = [
  { key: 'professionalTitle', label: 'Professional title', type: 'localized' },
  { key: 'biography', label: 'Biography paragraphs', type: 'long' },
  { key: 'availability', label: 'Availability', type: 'localized' },
  { key: 'heroPortrait', label: 'Profile photograph URL' },
  { key: 'email', label: 'Public email' }, { key: 'phone', label: 'Public phone' }, { key: 'location', label: 'Location' },
  socialDetail,
  ...['university','faculty','degree','specialization','position'].map((key) => ({ key: 'academic.' + key, label: 'Academic ' + key })),
];
const projectDetails: Detail[] = [
  { key: 'status', label: 'Project status' }, { key: 'tags', label: 'Technology tags', type: 'lines' },
  { key: 'featured', label: 'Featured project', type: 'boolean' },
  { key: 'sections', label: 'Case study (title on first line, blank line between sections)', type: 'long' },
  { key: 'repository', label: 'Source code URL' }, { key: 'demo', label: 'Live demo URL' },
  { key: 'video.src', label: 'Demonstration video URL' }, { key: 'video.title', label: 'Video title' },
  { key: 'video.poster', label: 'Video poster URL' }, { key: 'video.captions', label: 'Video captions URL' },
];
const educationDetails: Detail[] = [{ key: 'status', label: 'Academic status' }, { key: 'details', label: 'Description (one point per line)', type: 'lines' }];
export function recordDetails(table: AdminTable, id: string): { column: string; fields: readonly Detail[] } {
  if (table === 'profiles') return { column: 'content', fields: profileDetails };
  if (table === 'projects') return { column: 'content', fields: projectDetails };
  if (table === 'education') return { column: 'content', fields: educationDetails };
  if (table === 'site_settings' && id === 'website') return { column: 'value', fields: [
    { key: 'title', label: 'Site and SEO title' }, { key: 'description', label: 'SEO description', type: 'long' },
    { key: 'introduction', label: 'Public introduction', type: 'localized' },
    { key: 'email', label: 'Public email override' }, { key: 'phone', label: 'Public phone override' }, socialDetail,
  ] };
  if (table === 'site_settings' && id === 'resume') return { column: 'value', fields: [
    { key: 'summary', label: 'Résumé summary', type: 'localized' }, { key: 'skillIds', label: 'Skill IDs (one per line)', type: 'lines' },
    { key: 'portfolioProject.title', label: 'Portfolio project title' },
    { key: 'portfolioProject.description', label: 'Portfolio project description', type: 'long' },
  ] };
  if (table === 'site_settings' && id === 'cv') return { column: 'value', fields: [
    { key: 'url', label: 'Approved PDF URL' }, { key: 'filename', label: 'Download filename' },
  ] };
  return { column: 'content', fields: [] };
}
export function getDetail(value: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((parent, key) => parent && typeof parent === 'object' && !Array.isArray(parent)
    ? (parent as Record<string, unknown>)[key] : undefined, value);
}
function setDetail(value: Record<string, unknown>, path: string, next: unknown) {
  const [first, second] = path.split('.');
  if (!second) value[first] = next;
  else value[first] = { ...(getDetail(value,first) as Record<string,unknown>), [second]: next };
}
export function detailText(value: unknown, key: string, type?: Detail['type'], lang = 'en'): string {
  const current = getDetail(value,key);
  if (key === 'biography') return Array.isArray(current) ? current.map((paragraph) => getDetail(paragraph,lang) ?? '').join('\n\n') : '';
  if (key === 'sections') return Array.isArray(current) ? current.map((section) => [getDetail(section,'title'),getDetail(section,'text')].join('\n')).join('\n\n') : '';
  if (key === 'socialLinks') return Array.isArray(current) ? current.map((item) => [getDetail(item,'platform'),getDetail(item,'url')].join(' | ')).join('\n') : '';
  if (key === 'repository' || key === 'demo') {
    const links = getDetail(value,'links');
    return Array.isArray(links) ? String(getDetail(links.find((item) => getDetail(item,'label') === projectLinkLabel(key)),'url') ?? '') : '';
  }
  if (type === 'localized') return String(getDetail(current,lang) ?? '');
  if (type === 'lines') return Array.isArray(current) ? current.join('\n') : '';
  return typeof current === 'string' ? current : '';
}
const projectLinkLabel = (key: string) => key === 'repository' ? 'Source Code' : 'Live Demo';
export function mergeDetails(table: AdminTable, id: string, input: unknown, form: FormData) {
  const { fields } = recordDetails(table,id);
  const specialized = form.get('structured') === 'yes' && fields.length;
  if (!specialized || !input || typeof input !== 'object' || Array.isArray(input)) return input;
  const value = input as Record<string,unknown>;
  for (const { key, type } of fields) {
    if (!form.has('detail_' + key)) continue;
    const entry = String(form.get('detail_' + key) ?? '').trim();
    if (key === 'biography') {
      const english = entry.split(/\n\s*\n/);
      const sinhala = String(form.get('detail_biography_si') ?? '').trim().split(/\n\s*\n/);
      value.biography = entry ? english.map((en,index) => ({ en, si: sinhala[index] || undefined })) : [];
    } else if (key === 'socialLinks') {
      const links = entry ? entry.split(/\r?\n/).filter((line) => line.trim()).map((line) => {
        const [platform,url] = line.split('|').map((part) => part.trim());
        if (!['GitHub','LinkedIn','X','Dribbble','Behance'].includes(platform) || !url?.startsWith('https://') || !safeAsset(url)) throw Error('Enter a supported social platform and its HTTPS URL.');
        return { platform, url };
      }) : [];
      if (table === 'site_settings' && !links.length) delete value.socialLinks;
      else value.socialLinks = links;
    } else if (key === 'sections') {
      value.sections = entry ? entry.split(/\n\s*\n/).map((block) => {
        const [title,...text] = block.split(/\r?\n/);
        return { title: title.trim(), text: text.join('\n').trim() };
      }) : [];
    } else if (key === 'repository' || key === 'demo') {
      const label = projectLinkLabel(key);
      const links = Array.isArray(value.links) ? value.links.filter((item) => getDetail(item,'label') !== label) : [];
      value.links = entry ? [...links,{ label, url:entry }] : links;
    } else if (type === 'localized') {
      setDetail(value,key,{ en: entry, si: String(form.get('detail_' + key + '_si') ?? '').trim() || undefined });
    } else if (type === 'lines') setDetail(value,key,entry.split(/\r?\n/).map((line) => line.trim()).filter(Boolean));
    else if (type === 'boolean') setDetail(value,key,entry === 'true');
    else setDetail(value,key,entry);
  }
  return value;
}
