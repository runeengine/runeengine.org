import type { Text } from '.';

export default {
  title: 'Rune: ゲームとインタラクティブアプリのための、mod で作るエンジン',
  description:
    'Rune は、Bevy と WebAssembly の mod で作る、ゲームとインタラクティブアプリのためのエンジンです。',
  nav: { label: 'メイン', docs: 'ドキュメント(英語)', other: 'English' },
  hero: {
    heading: 'ゲームもアプリも、mod の組み合わせで作るエンジン',
    lead: 'Rune は Bevy の上に作られたエンジンです。作るものはすべて WebAssembly の mod の集まりなので、エンジンを再ビルドせずに共有し、バージョンを管理し、組み合わせられます。',
  },
  install: {
    heading: '`rune` コマンドをインストール',
    unix: 'Linux と macOS',
    windows: 'Windows',
    system: 'OS',
    copy: 'コピー',
    copied: 'コピーしました',
    platforms: '対応環境とソースからのビルド(英語)',
  },
  early: 'Rune はまだ 0.0.x です。バージョンが変わると、あらゆるものが変わる可能性があります。',
  project: {
    heading: 'プロジェクトには、使う mod を書く',
    body: 'Rune のプロジェクトは、`rune.toml` を置いたディレクトリです。mod は WebAssembly コンポーネントで、ディレクトリかレジストリから読み込みます。',
    run: 'あとは `rune run` を実行すると、次の順に進みます。',
    steps: [
      '足りない mod をダウンロードする。',
      'インストール済みのランタイムから、プロジェクトに合う最新のものを選ぶ。',
      'ウィンドウ付き、またはヘッドレスで起動する。',
    ],
    link: 'プロジェクトの実行方法(英語)',
  },
  status: {
    works: '今できること',
    worksItems: [
      'ディレクトリやレジストリの mod を使ったプロジェクトの実行',
      '複数バージョンのランタイムの共存と、プロジェクトごとの自動選択',
      'mod のパッケージマネージャー `scribe`',
      '自分でホストできる mod レジストリ',
    ],
    notYet: 'これから',
    notYetItems: [
      'プロジェクト全体を1つのファイル(rpak)にまとめる機能',
      'rpak を共有するレジストリと、実行するアプリ',
    ],
  },
  footer: { license: 'MIT または Apache 2.0 のどちらかを選べるライセンスです。' },
} satisfies Text;
