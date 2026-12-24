// スタディますたーの手順書(やりたいこと別のチュートリアル)の一覧。2026-12-25 ジュンと決定。
// 一覧のページ・各手順書のページ・PDF を作るスクリプト(scripts/stm-tutorial-pdf.mjs)が、みんなここを読む。
// 手順書を足す時は、ここに1行足して src/pages/studymaster-tutorial/<slug>.astro を作る。
// PDF は public/stm_guide/pdf/<slug>.pdf(npm run tutorial-pdf で作り直す。ページを直したら作り直す)。

export type StmAudience = 'student' | 'teacher';

export interface StmTutorial {
    /** 番号(S1・T1 など)。一覧と PDF の見出しに出す */
    code: string;
    /** URL とファイル名に使う */
    slug: string;
    audience: StmAudience;
    title: string;
    /** 一覧に出す一行の説明 */
    summary: string;
    /** かかる時間の目安 */
    time: string;
    /** 用意するもの・前もって済ませておくこと */
    needs: string;
}

export const stmTutorials: StmTutorial[] = [
    {
        code: 'S1',
        slug: 'student-first-week',
        audience: 'student',
        title: 'はじめての1週間',
        summary: 'アプリを入れてクラスに入り、毎日記録して、週末にふりかえるまで',
        time: '1日目に10分、あとは毎日1〜2分',
        needs: 'iPhone か iPad・先生から聞いた参加コード(クラスに入る時)',
    },
    {
        code: 'S2',
        slug: 'student-day',
        audience: 'student',
        title: '1日の流れ',
        summary: '朝に計画を見て、勉強はタイマーで、寝る前に記録を終える',
        time: '1日に合わせて2〜3分',
        needs: '「はじめての1週間」の1日目が済んでいること',
    },
    {
        code: 'S3',
        slug: 'student-exam',
        audience: 'student',
        title: '定期考査を1回やりきる(ミッション)',
        summary: 'ミッションが届いた日から、準備・試験・振り返り・次の考査まで',
        time: '最初に10〜15分、準備の期間は毎日1分、振り返りに10分',
        needs: '先生から配られたミッション(一人で使う人は自分で作る)',
    },
    {
        code: 'S4',
        slug: 'student-kakari',
        audience: 'student',
        title: 'スタます係の仕事',
        summary: '先生が授業で出した課題・小テストをアプリに入れて、クラスに提案する',
        time: '1件1分',
        needs: 'クラスに入っていて、先生の許可が出ていること',
    },
    {
        code: 'T1',
        slug: 'teacher-year-start',
        audience: 'teacher',
        title: '年度初めの準備',
        summary: 'クラスを作って生徒を迎え、時間割と行事を配り、スタます係を決めるまで',
        time: '30分〜1時間(CSV を用意してあれば短くなります)',
        needs: 'iCloud にサインインした自分の iPhone か iPad・名簿(出席番号と名前)・時間割',
    },
    {
        code: 'T2',
        slug: 'teacher-weekly',
        audience: 'teacher',
        title: '毎週の運用',
        summary: '課題・小テスト・連絡を配り、生徒からの提案を受け、時間割変更を配る',
        time: '1件1分',
        needs: '「年度初めの準備」が済んでいること',
    },
    {
        code: 'T3',
        slug: 'teacher-exam',
        audience: 'teacher',
        title: '定期考査を1回回す(ミッション)',
        summary: 'ミッションを配り、課題をつなぎ、試験の時間割を配って、振り返りを集めるまで',
        time: '配る時に10〜15分',
        needs: '試験の科目と日程・試験の日の時間割',
    },
];

export const stmBase = '/MathRunner-Lab';

export function tutorialURL(t: StmTutorial): string {
    return `${stmBase}/studymaster-tutorial/${t.slug}/`;
}

export function tutorialPDF(t: StmTutorial): string {
    return `${stmBase}/stm_guide/pdf/${t.slug}.pdf`;
}

export function tutorialBySlug(slug: string): StmTutorial {
    const found = stmTutorials.find((t) => t.slug === slug);
    if (!found) throw new Error(`手順書がありません: ${slug}`);
    return found;
}
