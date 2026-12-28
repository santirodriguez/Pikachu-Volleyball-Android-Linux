'use strict';

const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const site =
  'https://santirodriguez.github.io/Pikachu-Volleyball-Android-Linux/';
const pages = {
  en: [
    'en_US',
    'Play Pikachu Volleyball in your browser',
    'Play the 1997 classic against the computer or share a keyboard with a friend. You can also play offline on Android and Linux.',
    'Pikachu jumps for a spike on the beach.',
  ],
  'es-AR': [
    'es_AR',
    'Jugá a Pikachu Volleyball en tu navegador',
    'Volvé al clásico de 1997. Jugá contra la compu o compartí el teclado con un amigo. También podés jugar sin conexión en Android y Linux.',
    'Pikachu salta para rematar en la playa.',
  ],
  ca: [
    'ca_ES',
    'Juga a Pikachu Volleyball al navegador',
    'Torna al clàssic del 1997. Juga contra l’ordinador o comparteix el teclat amb un amic. També pots jugar sense connexió a Android i Linux.',
    'En Pikachu salta per rematar a la platja.',
  ],
  ko: [
    'ko_KR',
    '브라우저에서 즐기는 피카츄 배구',
    '1997년의 추억을 담은 피카츄 배구. 컴퓨터와 대결하거나 키보드 하나로 친구와 함께 즐기세요. Android와 Linux에서는 오프라인으로도 플레이할 수 있어요.',
    '해변에서 스파이크를 하려고 뛰어오르는 피카츄.',
  ],
  ja: [
    'ja_JP',
    'ブラウザーで遊べるピカチュウバレーボール',
    '1997年の懐かしいゲームで、コンピューターと対戦したり、キーボードを共有して友だちと遊んだりできます。Android 版と Linux 版はオフラインでも遊べます。',
    'ビーチでスパイクを打つためにジャンプするピカチュウ。',
  ],
  zh: [
    'zh_TW',
    '在瀏覽器玩皮卡丘打排球',
    '重溫 1997 年的經典遊戲！可以挑戰電腦，也可以和朋友共用一把鍵盤對戰。Android 和 Linux 版還能離線遊玩。',
    '皮卡丘在沙灘上跳起來扣球。',
  ],
};

function annotate(html, lang, suffix, redirect = false) {
  const [locale, title, description, alt] = pages[lang];
  const url = (code) => site + code.toLowerCase() + '/' + suffix;
  const canonical = url(lang);
  const alternates = Object.keys(pages)
    .concat('x-default')
    .map(
      (code) =>
        `<link rel="alternate" hreflang="${code}" href="${url(
          code === 'x-default' ? 'en' : code
        )}">`
    );
  // History pages already have their own translated headings and descriptions.
  const original = redirect
    ? html.match(/<title>[^<]+<\/title>/)
    : html.match(
        /<title>([^<]+)<\/title><meta name="description" content="([^"]+)">/
      );
  if (!original) throw new Error('Missing page metadata for ' + canonical);
  const heading = suffix ? original[1] : title;
  const summary = suffix ? original[2] : description;
  const tags = [
    `<title>${heading}</title><meta name="description" content="${summary}">`,
    `<link rel="canonical" href="${canonical}">`,
    ...alternates,
    ...Object.entries({
      type: 'website',
      site_name: 'Pikachu Volleyball',
      locale,
      url: canonical,
      title: heading,
      description: summary,
      image: site + 'social-preview.png',
      'image:width': 1280,
      'image:height': 640,
      'image:alt': alt,
    }).map(([key, value]) => `<meta property="og:${key}" content="${value}">`),
    '<meta name="twitter:card" content="summary_large_image">',
  ];
  return html.replace(original[0], () => tags.join(''));
}

module.exports = class PagesMetadata {
  apply(compiler) {
    const name = 'PagesMetadata';
    const {
      Compilation,
      sources: { RawSource },
    } = compiler.webpack;
    compiler.hooks.thisCompilation.tap(name, (compilation) => {
      // Run after HTML minification and before Workbox hashes each page.
      compilation.hooks.processAssets.tap(
        { name, stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE + 1 },
        () => {
          const urls = [];
          for (const lang of Object.keys(pages)) {
            for (const suffix of ['', 'update-history/']) {
              const path = lang.toLowerCase() + '/' + suffix;
              const file = path + 'index.html';
              const html = compilation
                .getAsset(file)
                .source.source()
                .toString();
              compilation.updateAsset(
                file,
                new RawSource(annotate(html, lang, suffix))
              );
              urls.push(`<url><loc>${site}${path}</loc></url>`);
            }
          }
          const root = compilation
            .getAsset('index.html')
            .source.source()
            .toString();
          const redirect = root.replace(/<link rel="canonical"[^>]+>/, '');
          compilation.updateAsset(
            'index.html',
            new RawSource(annotate(redirect, 'en', '', true))
          );
          compilation.emitAsset(
            'sitemap.xml',
            new RawSource(
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/1.0">\n' +
                urls.join('\n') +
                '\n</urlset>\n'
            )
          );
          const image = join(compiler.context, 'docs/social-preview.png');
          compilation.fileDependencies.add(image);
          compilation.emitAsset(
            'social-preview.png',
            new RawSource(readFileSync(image))
          );
        }
      );
    });
  }
};
