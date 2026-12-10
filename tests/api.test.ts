import { describe, expect, it } from 'vitest';
import { POST as download } from '../api/download.js';
import { POST as preview } from '../api/preview.js';
import { preset } from '../src/shared/presets.js';

const req = (path: string, body: unknown) =>
  new Request(`http://localhost${path}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });

describe('prévia', () => {
  it('sempre sai com marca d’água e noindex', async () => {
    const res = await preview(req('/api/preview', preset('barbearia')));
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('o site baixado sai sem esta marca');
    expect(html).toContain('noindex');
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('não deixa injetar código por cor, texto ou imagem', async () => {
    const c = preset('barbearia');
    c.theme.primary = 'red;}</style><script>alert(1)</script>';
    c.brand.name = '<script>alert(2)</script>';
    c.brand.heroImage = 'javascript:alert(3)';
    c.sections.gallery.items[0].image = '" onerror="alert(4)';
    const html = await (await preview(req('/api/preview', c))).text();
    expect(html).not.toContain('<script>alert');
    expect(html).not.toContain('javascript:alert');
    expect(html).not.toContain('onerror="alert');
    expect(html).toContain('--p:#f5a524');
  });

  it('descarta imagens embutidas e aceita marcadores', async () => {
    const c = preset('academia');
    c.brand.heroImage = 'data:image/png;base64,AAAA';
    c.sections.gallery.items[0].image = '__img_0__';
    const html = await (await preview(req('/api/preview', c))).text();
    expect(html).not.toContain('data:image/png;base64,AAAA');
    expect(html).toContain('__img_0__');
  });

  it('liga os efeitos de movimento só quando a opção está marcada', async () => {
    const on = await (await preview(req('/api/preview', preset('academia')))).text();
    expect(on).toMatch(/<html[^>]*data-motion/);
    const c = preset('academia');
    c.theme.glow = false;
    const off = await (await preview(req('/api/preview', c))).text();
    expect(off).not.toMatch(/<html[^>]*data-motion/);
  });

  it('recusa nicho inválido, JSON quebrado e pedido grande demais', async () => {
    expect((await preview(req('/api/preview', { niche: 'cassino' }))).status).toBe(400);
    expect((await preview(req('/api/preview', '{oops'))).status).toBe(400);
    expect((await preview(req('/api/preview', { niche: 'barbearia', brand: { name: 'x'.repeat(600_000) } }))).status).toBe(413);
  });
});

describe('download', () => {
  it('fica fechado sem login', async () => {
    const res = await download(req('/api/download', {}));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe('login_required');
  });
});
