import assert from 'node:assert/strict';
import test from 'node:test';
import { adminValues, isAdminTable, safeAsset } from '../src/lib/admin-content.ts';

function form(data) {
  const input = new FormData();
  for (const [name,value] of Object.entries(data)) input.set(name,value);
  return input;
}

test('owner form allowlists tables and restricts inquiry updates to status', () => {
  assert.equal(isAdminTable('inquiry_rate_windows'), false);
  assert.equal(isAdminTable('inquiries'), true);
  assert.deepEqual(adminValues('inquiries',form({status:'in_review',email:'other@example.test'}),true),{status:'in_review'});
  assert.throws(() => adminValues('inquiries',form({status:'invalid'}),true));
});

test('project editor preserves verified links, rejects retired routes and protects private URLs', () => {
  const input = form({id:'local-project',slug:'local-project',title:'Local project',category_id:'web-development',
    summary:'Approved project',content:JSON.stringify({links:[{label:'View on Behance',url:'https://behance.net/example'}]}),
    publication:'draft',structured:'yes',detail_featured:'true',detail_repository:'https://github.com/example/project',
    detail_sections:'Overview\nSynthetic description',detail_tags:'Automation\nIoT'});
  const result = adminValues('projects',input,false);
  assert.equal(result.content.featured,true);
  assert.equal(result.content.links.length,2);
  assert.deepEqual(result.content.sections,[{title:'Overview',text:'Synthetic description'}]);
  assert.deepEqual(result.content.tags,['Automation','IoT']);
  input.set('slug','portfolio-website');
  assert.throws(() => adminValues('projects',input,false),/retired/);
  input.set('slug','web-development');
  assert.throws(() => adminValues('projects',input,false),/reserved/);
  assert.equal(safeAsset('https://my-test.supabase.co/storage/v1/object/sign/portfolio-private/private.pdf?token=test'),false);
  assert.equal(safeAsset('/images/projects/example.webp'),true);
  assert.equal(safeAsset('//example.test/assets/file.pdf'),false);
});

test('bilingual profile details retain unrelated verified content', () => {
  const values = adminValues('profiles',form({
    key_id:'pasidu-dilshan',full_name:'Example Owner',display_name:'Example',publication:'published',
    content:JSON.stringify({academic:{degree:'Engineering'},socialLinks:[{platform:'GitHub',url:'https://github.com/example'}]}),
    structured:'yes',detail_biography:'First paragraph.\n\nSecond paragraph.',detail_biography_si:'පළමු කොටස.\n\nදෙවැනි කොටස.',
    'detail_academic.degree':'Engineering',detail_professionalTitle:'Engineer',detail_professionalTitle_si:'ඉංජිනේරු',
    detail_email:'owner@example.test',
  }),true);
  assert.equal(values.content.socialLinks.length,1);
  assert.equal(values.content.professionalTitle.si,'ඉංජිනේරු');
  assert.equal(values.content.biography[1].si,'දෙවැනි කොටස.');
});