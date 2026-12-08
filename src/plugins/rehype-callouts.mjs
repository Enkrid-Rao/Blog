/**
 * GitHub 风格的提示块：把
 *
 *   > [!THEOREM] 定理 1（费马小定理）
 *   > 若 $p$ 是素数……
 *
 * 转换成
 *
 *   <div class="callout" data-callout="theorem">
 *     <p class="callout__title">…</p>
 *     <div class="callout__body">…</div>
 *   </div>
 *
 * 只处理 blockquote 的第一个段落；没有 `[!TYPE]` 标记的引用保持原样。
 */

const TYPES = new Set([
  'note',
  'tip',
  'important',
  'warning',
  'caution',
  'theorem',
  'lemma',
  'corollary',
  'definition',
  'proof',
  'example',
  'remark',
]);

const LABELS = {
  note: '说明',
  tip: '提示',
  important: '重要',
  warning: '注意',
  caution: '警告',
  theorem: '定理',
  lemma: '引理',
  corollary: '推论',
  definition: '定义',
  proof: '证明',
  example: '例',
  remark: '备注',
};

const MARKER = /^[ \t]*\[!([A-Za-z]+)\][ \t]*/;

function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children };
}

function text(value) {
  return { type: 'text', value };
}

function hasContent(nodes) {
  return nodes.some((node) => {
    if (node.type === 'text') return node.value.trim().length > 0;
    return true;
  });
}

function trimTitle(nodes) {
  const copy = nodes.map((node) =>
    node.type === 'text' ? { ...node } : node
  );
  while (copy.length) {
    const first = copy[0];
    if (first.type === 'text') {
      first.value = first.value.replace(/^\s+/, '');
      if (!first.value) {
        copy.shift();
        continue;
      }
    }
    break;
  }
  while (copy.length) {
    const last = copy[copy.length - 1];
    if (last.type === 'text') {
      last.value = last.value.replace(/\s+$/, '');
      if (!last.value) {
        copy.pop();
        continue;
      }
    }
    break;
  }
  return copy;
}

function splitParagraph(children) {
  const title = [];
  const body = [];
  let split = false;

  for (const node of children) {
    if (!split && node.type === 'text') {
      const index = node.value.indexOf('\n');
      if (index >= 0) {
        const before = node.value.slice(0, index);
        const after = node.value.slice(index + 1);
        if (before) title.push({ ...node, value: before });
        if (after) body.push({ ...node, value: after });
        split = true;
        continue;
      }
    }

    if (split) body.push(node);
    else title.push(node);
  }

  return { title, body, split };
}

function transformBlockquote(node) {
  if (!node.children?.length) return null;

  // remark-rehype 会在 blockquote 里留下表示换行的空白文本节点。
  const blocks = node.children.filter(
    (child) => !(child.type === 'text' && child.value.trim() === '')
  );

  const first = blocks[0];
  if (first?.type !== 'element' || first.tagName !== 'p') return null;

  const markerNode = first.children?.[0];
  if (markerNode?.type !== 'text') return null;

  const match = MARKER.exec(markerNode.value);
  if (!match) return null;

  const type = match[1].toLowerCase();
  if (!TYPES.has(type)) return null;

  markerNode.value = markerNode.value.slice(match[0].length);

  // 第一行是标题，同一段里换行之后的内容才是正文。
  // 如果标题行后有空行，第一段只有标题，正文从 blockquote 的下一段开始。
  const split = splitParagraph(first.children);
  const titleChildren = trimTitle(split.title);

  const heading = element(
    'span',
    { className: ['callout__heading'] },
    titleChildren.length ? titleChildren : [text(LABELS[type])]
  );

  const title = element(
    'p',
    { className: ['callout__title'] },
    [element('span', { className: ['callout__mark'], ariaHidden: 'true' }, []), heading]
  );

  const bodyChildren = [];
  if (hasContent(split.body)) {
    bodyChildren.push(element('p', {}, split.body));
  }
  bodyChildren.push(...blocks.slice(1));

  const body = element('div', { className: ['callout__body'] }, bodyChildren);

  return element(
    'div',
    {
      className: ['callout', `callout--${type}`],
      dataCallout: type,
    },
    [title, body]
  );
}

function walk(node) {
  if (!node.children) return;

  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];

    if (child.type === 'element' && child.tagName === 'blockquote') {
      const replacement = transformBlockquote(child);
      if (replacement) {
        node.children[i] = replacement;
        continue;
      }
    }

    walk(child);
  }
}

export default function rehypeCallouts() {
  return (tree) => walk(tree);
}
