// Obsidian에서 쓴 마크다운을 사이트가 이해하는 마크다운으로 바꾼다.
//  - ![[그림.png]], ![[그림.png|300]]  → /attachments/그림.png 이미지
//  - ![](attachments/그림.png)          → /attachments/그림.png
//  - [[글-slug]], [[글-slug|보일 글자]] → /blog/글-slug 링크 (없는 글이면 글자만)
// 첨부파일은 content/attachments 에 두고, 빌드할 때 public/attachments 로 복사된다 (scripts/copy-attachments.mjs).

const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg|avif)$/i;

function attachmentUrl(name: string) {
  const file = name.trim().split("/").pop()!;
  return "/attachments/" + encodeURI(file);
}

function convert(text: string, resolveLink: (target: string) => string | undefined) {
  return (
    text
      // 이미지 임베드
      .replace(/!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g, (_, target: string, opt?: string) => {
        if (!IMAGE_EXT.test(target.trim())) return "";
        const alt = opt && !/^\d+(x\d+)?$/.test(opt.trim()) ? opt.trim() : target.trim().replace(IMAGE_EXT, "");
        const url = attachmentUrl(target);
        return `[![${alt}](${url})](${url})`;
      })
      // 상대 경로 첨부파일 (마크다운 링크 방식)
      .replace(/\]\((?:\.\.\/|\.\/)*attachments\/([^)\s]+)\)/g, (_, file: string) => `](${attachmentUrl(decodeURI(file))})`)
      // 위키링크
      .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_, target: string, label?: string) => {
        const text = (label ?? target).trim();
        const href = resolveLink(target.trim());
        return href ? `[${text}](${href})` : text;
      })
  );
}

// 코드 블록(```, `) 안은 건드리지 않는다
export function fromObsidian(md: string, resolveLink: (target: string) => string | undefined) {
  return md
    .split(/(```[\s\S]*?```|`[^`\n]*`)/g)
    .map((part, i) => (i % 2 === 1 ? part : convert(part, resolveLink)))
    .join("");
}
