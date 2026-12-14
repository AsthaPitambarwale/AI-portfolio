/** Prepares an image picked from the visitor's computer so it can be committed into the repo. */

export interface StagedImage {
  publicPath: string; // path inside the website, e.g. /assets/projects/my-shot-k3j2.webp
  base64: string; // file content, ready for the GitHub API
  dataUrl: string; // for the preview in the admin page
  bytes: number;
}

const MAX_INPUT = 10 * 1024 * 1024; // 10 MB picked file
const MAX_OUTPUT = 3 * 1024 * 1024; // 3 MB committed to the repo
const MAX_WIDTH = 1400; // plenty for a project card

const slug = (name: string) =>
  name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "project";

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("Could not read the image."));
    r.readAsDataURL(blob);
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

/** Resize big screenshots to a web-friendly size (WebP/JPEG); GIF and SVG are kept as they are. */
export async function prepareImage(file: File): Promise<StagedImage> {
  if (!/^image\/(png|jpeg|webp|gif|svg\+xml)$/.test(file.type)) throw new Error("Please choose a PNG, JPG, WebP, GIF or SVG image.");
  if (file.size > MAX_INPUT) throw new Error("That image is larger than 10 MB. Please choose a smaller one.");

  let blob: Blob = file;
  let ext = file.type === "image/svg+xml" ? "svg" : file.type.split("/")[1].replace("jpeg", "jpg");

  if (/^image\/(png|jpeg|webp)$/.test(file.type)) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_WIDTH / bitmap.width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const webp = await canvasToBlob(canvas, "image/webp", 0.86);
    const out = webp && webp.type === "image/webp" ? webp : await canvasToBlob(canvas, "image/jpeg", 0.86);
    if (out && out.size < file.size * 1.1) {
      blob = out;
      ext = out.type === "image/webp" ? "webp" : "jpg";
    }
  }
  if (blob.size > MAX_OUTPUT) throw new Error("The image is still larger than 3 MB after optimising. Please choose a smaller one.");

  const dataUrl = await readAsDataUrl(blob);
  return {
    publicPath: `/assets/projects/${slug(file.name)}-${Date.now().toString(36)}.${ext}`,
    base64: dataUrl.split(",")[1] ?? "",
    dataUrl,
    bytes: blob.size,
  };
}
