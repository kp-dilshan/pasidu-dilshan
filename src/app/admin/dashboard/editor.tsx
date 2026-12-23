'use client';
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { adminSchema, detailText, getDetail, keyFields, mediaTypes, recordDetails, publications, safeAsset, type AdminTable } from '@/lib/admin-content';
import { mutate } from './actions';

type Row = Record<string, unknown>;
const identity = (row: Row, table: AdminTable) => keyFields(table).map((key) => String(row[key])).join(':');
const title = (row: Row) => String(row.title ?? row.name ?? row.label ?? row.display_name ?? row.sender_name ?? row.id ?? row.skill_id);
const emptyState = { ok: false, message: '' };

export function Editor({ table, rows }: { table: AdminTable; rows: Row[] }) {
  const [selected, select] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<Row>();
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const row = rows.find((entry) => identity(entry,table) === selected) ?? selectedRecord;
  const visible = rows.filter((entry) => (!filter || (entry.publication ?? entry.status) === filter)
    && [title(entry), entry.id, entry.description, entry.email].some((item) => String(item ?? '').toLowerCase().includes(search.trim().toLowerCase())));
  function choose(key: string, entry?: Row) {
    select(key);
    setSelectedRecord(entry);
    setNotice('');
  }
  return <>{notice && <p role="status">{notice}</p>}<div className="admin-editor">
    <section className="admin-panel"><div className="admin-fields">
      <label>Search<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <label>Status<select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="">All</option>
        {(table === 'inquiries' ? adminSchema(table).fields[0].options ?? [] : publications).map((item) => <option key={item}>{item}</option>)}</select></label>
      {table !== 'inquiries' && <button type="button" onClick={() => choose('new')}>Add record</button>}
      {table === 'site_settings' && !rows.some(({ id }) => id === 'cv') && <button type="button" onClick={() => choose('new:cv')}>Add CV record</button>}
    </div>
    <ul className="admin-records">{visible.map((entry) => <li key={identity(entry,table)}><button type="button" aria-pressed={selected===identity(entry,table)}
      onClick={() => choose(identity(entry,table),entry)}>{title(entry)} <small>{String(entry.publication ?? entry.status ?? '')}</small></button></li>)}</ul>
    {!visible.length && <p>No matching records.</p>}{rows.length === 250 && <p>Showing the first 250 records.</p>}
    </section>
    {row || selected === 'new' || selected === 'new:cv' ? <RecordForm key={selected} table={table} row={row} presetId={selected === 'new:cv' ? 'cv' : ''} onDelete={() => {
      choose('');
      setNotice('Record deleted.');
    }} /> : <p>Select a record to view or edit it.</p>}
  </div></>;
}

function RecordForm({ table, row, presetId, onDelete }: { table: AdminTable; row?: Row; presetId: string; onDelete: () => void }) {
  const [id, setId] = useState(String(row?.id ?? presetId));
  const detail = recordDetails(table,id);
  const protect = table === 'site_settings' && id === 'content-source';
  const [state, action, pending] = useActionState(mutate, emptyState);
  const [deletion, deleteAction, deleting] = useActionState(mutate, emptyState);
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [fields, setFields] = useState<[string,string][]>([]);
  const router = useRouter();
  useEffect(() => { if (state.ok) router.refresh(); }, [state,router]);
  useEffect(() => { if (deletion.ok) { dialog.current?.close(); router.refresh(); } }, [deletion,router]);
  const keys = row ? keyFields(table).map((key) => <input key={key} type="hidden" name={`key_${key}`} value={String(row[key])} />) : null;
  return <section className="admin-panel"><h2>{row ? title(row) : 'New record'}</h2>
    {row && table === 'inquiries' && <div className="admin-message">
      {String(row.sender_name).startsWith('PHASE 08 TEST') && <strong>Test inquiry</strong>}
      <p>{String(row.email)} · {String(row.project_type)}</p>
      {Boolean(row.budget) && <p>Budget · {String(row.budget)}</p>}
      {Boolean(row.timeline) && <p>Timeline · {String(row.timeline)}</p>}
      <p>{String(row.description)}</p>
      <a href={`mailto:${encodeURIComponent(String(row.email))}?subject=${encodeURIComponent('Re: Portfolio inquiry')}`}>Open email reply</a>
    </div>}
    {protect ? <p>Initialization marker managed by the database seed.</p> : <form ref={form} action={action} onSubmit={(event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      startTransition(() => action(values));
    }} className="admin-fields">
      {detail.fields.length > 0 && <input type="hidden" name="structured" value="yes" />}
      <input type="hidden" name="table" value={table} /><input type="hidden" name="editing" value={row ? 'yes' : 'no'} />{keys}
      {!row && keyFields(table).includes('id') && <label>Stable ID<input name="id" required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={id} onChange={(event) => setId(event.target.value)} /></label>}
      {detail.fields.map(({ key,label,type }) => {
        const value = row?.[detail.column];
        const name = 'detail_' + key;
        return <div key={key} className="admin-fields">
          <label>{label}{type === 'boolean' ? <select name={name} defaultValue={String(getDetail(value,key) === true)}><option value="false">No</option><option value="true">Yes</option></select>
            : type === 'lines' || type === 'long' || type === 'localized' ? <textarea name={name} rows={3} defaultValue={detailText(value,key,type)} />
              : <input name={name} defaultValue={detailText(value,key,type)} />}</label>
          {(type === 'localized' || key === 'biography') && <label>{label} (සිංහල)<textarea name={name + '_si'} lang="si" rows={3} defaultValue={detailText(value,key,type,'si')} /></label>}
        </div>;
      })}
      {adminSchema(table).fields.filter((field) => !row || !keyFields(table).includes(field.name)).map((field) => {
        const value = field.type === 'json' ? JSON.stringify(row?.[field.name] ?? {}, null, 2) : String(row?.[field.name] ?? (field.name === 'sort_order' ? 0 : field.options?.[0] ?? ''));
        if (field.type === 'json' && detail.fields.length) return <details key={field.name}><summary>Advanced fields</summary><label>{field.label}<textarea name={field.name} defaultValue={value} rows={9} spellCheck={false} /></label></details>;
        return <label key={field.name}>{field.label}
          {field.options ? <select name={field.name} defaultValue={value} required={field.required}>{field.options.map((option) => <option key={option} value={option}>{option || 'Unrated'}</option>)}</select>
            : field.type === 'json' || field.type === 'long' ? <textarea name={field.name} defaultValue={value} rows={field.type === 'json' ? 10 : 4} required={field.required} spellCheck={field.type !== 'json'} />
              : <input name={field.name} type={field.type === 'url' ? 'text' : field.type ?? 'text'} defaultValue={value} required={field.required} />}
        </label>;
      })}
      <div className="admin-actions"><button disabled={pending}>{pending ? 'Saving…' : 'Save changes'}</button>
        {table !== 'inquiries' && <button type="button" onClick={() => {
          if (!form.current) return;
          setFields([...new FormData(form.current).entries()].filter(([name]) => !name.startsWith('key_') && !['table','editing'].includes(name)).map(([name,value]) => [name,String(value)]));
          preview.current?.showModal();
        }}>Preview</button>}
        {row && <button type="button" onClick={() => dialog.current?.showModal()}>Delete…</button>}
      </div>
      {state.message && <p role={state.ok ? 'status' : 'alert'}>{state.message}</p>}
    </form>}
    <dialog ref={preview} aria-labelledby="admin-preview-heading"><h2 id="admin-preview-heading">Private content preview</h2>
      {table === 'projects' && <article className="admin-panel"><h3>{fields.find(([key]) => key === 'title')?.[1]}</h3><p>{fields.find(([key]) => key === 'summary')?.[1]}</p></article>}
      {table === 'certificates' && fields.some(([key,value]) => key === 'image_url' && safeAsset(value)) && <p><a target="_blank" rel="noreferrer" href={fields.find(([key]) => key === 'image_url')?.[1]}>Preview certificate file</a></p>}
      <dl>{fields.map(([name,value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <form method="dialog"><button>Close</button></form></dialog>
    <dialog ref={dialog} aria-labelledby="admin-delete-heading"><h2 id="admin-delete-heading">Delete record?</h2><p>This permanently removes the selected record.</p>
      <form action={deleteAction}><input type="hidden" name="operation" value="delete" /><input type="hidden" name="editing" value="yes" />
        <input type="hidden" name="table" value={table} />{keys}
        <div className="admin-actions"><button type="button" onClick={() => dialog.current?.close()} autoFocus>Cancel</button><button disabled={deleting}>{deleting ? 'Deleting…' : 'Confirm deletion'}</button></div>
      </form>
      {deletion.message && <p role={deletion.ok ? 'status' : 'alert'}>{deletion.message}</p>}
    </dialog>
    {deletion.ok && <p role="status">{deletion.message} <button type="button" onClick={onDelete}>Close record</button></p>}
  </section>;
}

export function UploadPanel() {
  const [progress,setProgress] = useState<number|null>(null);
  const [message,setMessage] = useState('');
  const [result,setResult] = useState<{url?:string;preview?:string;key:string}>();
  const [preview,setPreview] = useState('');
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  async function mediaRequest(options: object) {
    const response = await fetch('/admin/media', {
      method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(options), signal:AbortSignal.timeout(20000),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? 'Storage request failed.');
    return data;
  }
  const [assetKey,setAssetKey] = useState('');
  const [approveMove,setApproveMove] = useState<'publish' | 'withdraw' | null>(null);
  async function accessPrivate(intent: 'preview' | 'publish' | 'withdraw') {
    setMessage('');
    setResult(undefined);
    setProgress(0);
    try {
      const completed = await mediaRequest({ intent, key:assetKey });
      setResult(completed);
      setMessage(intent === 'publish' ? 'File approved and moved to public storage.'
        : intent === 'withdraw' ? 'File moved to private storage.' : 'Temporary private link is ready.');
      setApproveMove(null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Storage request failed.');
    } finally {
      setProgress(null);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('file');
    setResult(undefined);
    if (!(file instanceof File) || !Object.hasOwn(mediaTypes,file.type) || !file.size || file.size > 25*1024*1024) {
      setMessage('Select an approved image, video or PDF within 25 MiB.');
      return;
    }
    const approved = form.get('approve') === 'yes';
    setMessage('');
    setProgress(0);
    try {
      const { key, signedUrl } = await mediaRequest({ intent:'prepare', mime:file.type, size:file.size, approved });
      await new Promise<void>((resolve,reject) => {
        const request = new XMLHttpRequest();
        request.open('PUT',signedUrl);
        request.timeout = 120000;
        request.setRequestHeader('x-upsert','false');
        request.upload.onprogress = (event) => { if (event.lengthComputable) setProgress(Math.round(100*event.loaded/event.total)); };
        request.onload = () => request.status >= 200 && request.status < 300 ? resolve() : reject(new Error('Storage rejected the upload.'));
        request.onerror = () => reject(new Error('Storage upload failed.'));
        request.ontimeout = () => reject(new Error('Storage upload timed out.'));
        const data = new FormData();
        data.append('cacheControl','3600');
        data.append('',file);
        request.send(data);
      });
      const completed = await mediaRequest({ intent:'verify', key, approved });
      setResult(completed);
      setAssetKey(key);
      setMessage(approved ? 'Approved file uploaded.' : 'Private file uploaded.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Upload failed. Try again.');
    } finally {
      setProgress(null);
    }
  }
  return <section className="admin-panel"><h1>File uploads</h1><form className="admin-fields" onSubmit={submit}>
    <label>Image, video or PDF<input type="file" name="file" accept={Object.keys(mediaTypes).join(',')} required onChange={(event) => {
      const file = event.target.files?.[0];
      setPreview(file?.type.startsWith('image/') ? URL.createObjectURL(file) : '');
    }} /></label>
    {preview && <div className="admin-preview-image" role="img" aria-label="Selected image preview" style={{ backgroundImage: `url(${preview})` }} />}
    <label className="admin-checkbox"><input type="checkbox" name="approve" value="yes" /> Approve public access to this file</label>
    <button disabled={progress !== null}>{progress === null ? 'Upload' : 'Uploading…'}</button>
    {progress !== null && <progress aria-label="Upload progress" max="100" value={progress} />}
    </form>
    <div className="admin-fields admin-media-existing">
      <label>Existing asset key<input value={assetKey} onChange={(event) => setAssetKey(event.target.value)} /></label>
      <div className="admin-actions">
        <button type="button" disabled={!assetKey || progress !== null} onClick={() => accessPrivate('preview')}>Open private preview</button>
        <button type="button" disabled={!assetKey || progress !== null} onClick={() => setApproveMove('publish')}>Publish private file…</button>
        <button type="button" disabled={!assetKey || progress !== null} onClick={() => setApproveMove('withdraw')}>Withdraw public file…</button>
      </div>
      {approveMove && <div role="group" aria-label="Confirm storage change">
        <p>{approveMove === 'publish' ? 'Anyone with the public URL will be able to open this file.' : 'Public pages that reference this file will need a replacement before withdrawing it.'}</p>
        <div className="admin-actions">
          <button type="button" onClick={() => setApproveMove(null)}>Cancel</button>
          <button type="button" disabled={progress !== null} onClick={() => accessPrivate(approveMove)}>Confirm {approveMove === 'publish' ? 'publication' : 'withdrawal'}</button>
        </div>
      </div>}
    </div>
    {message && <p role={result ? 'status' : 'alert'}>{message}</p>}
    {result && <div><code>{result.key}</code>{result.url && safeAsset(result.url) && <label>Public URL<input readOnly value={result.url} /></label>}
      {result.preview && <a href={result.preview} target="_blank" rel="noreferrer">Open temporary private preview</a>}</div>}
  </section>;
}
