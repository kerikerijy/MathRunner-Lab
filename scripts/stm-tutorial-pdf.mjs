// スタディますたーの手順書を PDF にする(2026-12-25)。
// 使い方: npm run tutorial-pdf (先に npm run build が要る)
// astro preview でビルド済みのサイトを手元に出し、Mac の Google Chrome の印刷(headless)で
// 手順書ごとに public/stm_guide/pdf/<slug>.pdf を作る。ページを直したら作り直してコミットする。
// 手順書の一覧は src/data/stmTutorials.ts の slug を読む(ここに一覧を書き写さない)。
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 4329;
const src = fs.readFileSync(path.join(root, 'src/data/stmTutorials.ts'), 'utf-8');
const slugs = [...src.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
if (slugs.length === 0) throw new Error('手順書の slug が読めませんでした');
const outDir = path.join(root, 'public/stm_guide/pdf');
fs.mkdirSync(outDir, { recursive: true });

const preview = spawn('npx', ['astro', 'preview', '--port', String(port)], { cwd: root, stdio: 'ignore' });
try {
    // サーバーが立つまで待つ
    const base = `http://localhost:${port}/MathRunner-Lab`;
    for (let i = 0; ; i++) {
        try { if ((await fetch(`${base}/`)).ok) break; } catch {}
        if (i > 60) throw new Error('astro preview が立ちませんでした');
        await new Promise((r) => setTimeout(r, 500));
    }
    for (const slug of slugs) {
        const out = path.join(outDir, `${slug}.pdf`);
        execFileSync(chrome, [
            '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
            '--virtual-time-budget=5000', '--run-all-compositor-stages-before-draw',
            `--print-to-pdf=${out}`, `${base}/studymaster-tutorial/${slug}/`,
        ], { stdio: 'ignore' });
        console.log(`✓ ${slug}.pdf (${Math.round(fs.statSync(out).size / 1024)} KB)`);
    }
} finally {
    preview.kill();
}
