// Obsidian 첨부파일(content/attachments)을 사이트에서 보이도록 public/attachments 로 복사한다.
// npm run dev / npm run build 전에 자동으로 실행된다.
import fs from "fs";
import path from "path";

const src = path.join(process.cwd(), "content", "attachments");
const dest = path.join(process.cwd(), "public", "attachments");

fs.rmSync(dest, { recursive: true, force: true });
if (fs.existsSync(src)) {
  fs.cpSync(src, dest, { recursive: true });
  console.log(`attachments: ${fs.readdirSync(dest).length}개 복사`);
}
