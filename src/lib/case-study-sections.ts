// Sätteri hast plugin for case-study markdown.
// Markdown renders flat (h2, p, h3, p, ...). This wraps it so CSS can lay it out:
//
//   <section class="cs-section">          one per "## Heading"
//     <h2>…</h2>
//     <div class="cs-body">                everything up to the next "##"
//       <div class="cs-sub">…</div>        one per "### Heading" (Hard parts cards)
//     </div>
//   </section>
//
// A section with "###" subheadings also gets the class "cs-has-subs".
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

type Plugin = Exclude<NonNullable<SatteriProcessorOptions['hastPlugins']>[number], readonly unknown[] | Function | null | undefined | false>;
// Loose node shape: the plugin only reads `type`, `tagName` and builds plain elements.
type Node = { type: string; tagName?: string; children?: Node[]; properties?: Record<string, unknown> };

const isTag = (node: Node, tag: string) => node.type === 'element' && node.tagName === tag;

const el = (tagName: string, className: string[], children: Node[]): Node => ({
  type: 'element',
  tagName,
  properties: { className },
  children,
});

function groupSubs(nodes: Node[]) {
  const children: Node[] = [];
  let current: Node | null = null;
  for (const node of nodes) {
    if (isTag(node, 'h3')) {
      current = el('div', ['cs-sub'], [node]);
      children.push(current);
    } else if (current) {
      current.children!.push(node);
    } else {
      children.push(node);
    }
  }
  return { children, hasSubs: current !== null };
}

export const caseStudySections = {
  name: 'case-study-sections',
  after(root, ctx) {
    const nodes = root.children as unknown as Node[];
    if (!nodes.some((n) => isTag(n, 'h2'))) return;

    const out: Node[] = [];
    let heading: Node | null = null;
    let body: Node[] = [];
    const flush = () => {
      if (!heading) return;
      const { children, hasSubs } = groupSubs(body);
      out.push(
        el('section', hasSubs ? ['cs-section', 'cs-has-subs'] : ['cs-section'], [heading, el('div', ['cs-body'], children)]),
      );
    };

    for (const node of nodes) {
      if (isTag(node, 'h2')) {
        flush();
        heading = node;
        body = [];
      } else if (heading) {
        // Skip whitespace-only text between blocks
        if (!(node.type === 'text' && !String((node as { value?: string }).value ?? '').trim())) body.push(node);
      } else {
        out.push(node); // anything before the first "##" stays as is
      }
    }
    flush();
    ctx.setField(root, 'children', out as never);
  },
} satisfies Plugin;
