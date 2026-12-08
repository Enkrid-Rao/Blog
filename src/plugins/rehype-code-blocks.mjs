/**
 * 给代码块套一层带语言标签与复制按钮的容器。
 *
 * Astro 的 Shiki 在用户 rehype 插件之前运行，所以这里拿到的 `pre` 已经
 * 带有高亮结果；语言名由 astro.config 里的 transformer 写入 `data-language`。
 */

const LANGUAGE_NAMES = {
  cpp: 'C++',
  c: 'C',
  cs: 'C#',
  js: 'JavaScript',
  jsx: 'JSX',
  ts: 'TypeScript',
  tsx: 'TSX',
  py: 'Python',
  python: 'Python',
  java: 'Java',
  rust: 'Rust',
  go: 'Go',
  sh: 'Shell',
  bash: 'Bash',
  zsh: 'Zsh',
  powershell: 'PowerShell',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
  yaml: 'YAML',
  md: 'Markdown',
  markdown: 'Markdown',
  sql: 'SQL',
  tex: 'TeX',
  latex: 'LaTeX',
  text: 'Text',
};

function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children };
}

function text(value) {
  return { type: 'text', value };
}

function readLanguage(pre) {
  const props = pre.properties ?? {};
  const fromPre = props.dataLanguage ?? props['data-language'];
  if (typeof fromPre === 'string') return fromPre;

  const code = pre.children?.find(
    (child) => child.type === 'element' && child.tagName === 'code'
  );
  const classes = code?.properties?.className;
  if (Array.isArray(classes)) {
    for (const name of classes) {
      if (typeof name === 'string' && name.startsWith('language-')) {
        return name.slice('language-'.length);
      }
    }
  }

  return '';
}

function isMathBlock(pre) {
  const code = pre.children?.find(
    (child) => child.type === 'element' && child.tagName === 'code'
  );
  const classes = code?.properties?.className;
  if (!Array.isArray(classes)) return false;
  return classes.includes('language-math') || classes.includes('math-display');
}

function transformPre(pre) {
  if (isMathBlock(pre)) return pre;

  const language = readLanguage(pre);
  const label = LANGUAGE_NAMES[language] ?? language;

  const head = element('div', { className: ['code-block__head'] }, [
    element(
      'span',
      { className: ['code-block__lang'] },
      [text(label || '代码')]
    ),
    element(
      'button',
      {
        type: 'button',
        className: ['code-block__copy'],
        dataCopy: '',
        'aria-label': '复制代码',
      },
      [text('复制')]
    ),
  ]);

  return element(
    'div',
    {
      className: ['code-block'],
      ...(language ? { 'data-language': language } : {}),
    },
    [head, pre]
  );
}

function walk(node) {
  if (!node.children) return;

  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];

    if (child.type === 'element' && child.tagName === 'pre') {
      node.children[i] = transformPre(child);
      continue;
    }

    walk(child);
  }
}

export default function rehypeCodeBlocks() {
  return (tree) => walk(tree);
}
