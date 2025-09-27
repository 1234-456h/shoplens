import archiver from "archiver";
import { PassThrough } from "stream";

export const runtime = "nodejs"; // ensure Node.js APIs are available
export const dynamic = "force-dynamic"; // always generate fresh archive

export async function GET() {
  const root = process.cwd();

  const archive = archiver("zip", { zlib: { level: 9 } });
  const passThrough = new PassThrough();

  // Pipe archiver to passthrough
  archive.pipe(passThrough);

  // Add files via glob while excluding heavy/dev folders
  archive.glob("**/*", {
    cwd: root,
    dot: true,
    ignore: [
      "node_modules/**",
      ".next/**",
      ".git/**",
      ".vercel/**",
      "**/.DS_Store",
      "**/*.log",
      "**/.env*",
      "**/.turbo/**",
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
    ],
  });

  // Finalize archive (async)
  void archive.finalize();

  // Convert Node stream to Web ReadableStream for Response
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      passThrough.on("data", (chunk) => {
        controller.enqueue(new Uint8Array(chunk));
      });
      passThrough.on("end", () => controller.close());
      passThrough.on("error", (err) => controller.error(err));
    },
    cancel() {
      passThrough.destroy();
    },
  });

  const headers = new Headers({
    "Content-Type": "application/zip",
    "Content-Disposition": `attachment; filename=shoplens-source.zip`,
    "Cache-Control": "no-store",
  });

  return new Response(stream, { headers });
}