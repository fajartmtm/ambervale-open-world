/**
 * Ambervale — The Sundial Valley
 * TypeScript entrypoint for launching or embedding the standalone game from ./index.html.
 */

export const GAME_ENTRY = "./index.html";

export interface AmbervaleState {
  started: boolean;
  region: string;
  x: number;
  y: number;
  coins: number;
  day: number;
  time: number;
  weather: string;
  questIndex: number;
  questStep: number;
  orreryAwakened: boolean;
  inventory: Record<string, number>;
  upgrades: Record<string, boolean>;
  landmarks: number;
  activeModal: string | null;
  hasDialogue: boolean;
}

export interface AmbervaleAPI {
  startNew(): void;
  getState(): AmbervaleState;
  getNpcPos(id: string): { x: number; y: number } | null;
  teleport(x: number, y: number): void;
  setTime(hour: number): void;
  setWeather(weather: string): void;
  setLantern(on: boolean): void;
  openPanel(name: string): void;
  interact(): void;
  save(): void;
  load(): boolean;
  addItem(id: string, qty: number): void;
}

export interface LaunchOptions {
  /** DOM container to mount the game iframe into (browser mode). */
  container?: HTMLElement | null;
  /** Automatically invoke startNew() once the game loads (browser mode). */
  autoStart?: boolean;
  /** Local HTTP server port (Node/server mode). Defaults to 8080. */
  port?: number;
}

interface AmbervaleWindow extends Window {
  AMBERVALE?: AmbervaleAPI;
}

/**
 * Mounts ./index.html inside a full-size iframe in browser environments,
 * or returns the existing window.AMBERVALE API if already running inside index.html.
 */
export function mountGameInBrowser(options: LaunchOptions = {}): Promise<AmbervaleAPI | null> {
  const win = globalThis as unknown as AmbervaleWindow;

  if (win.AMBERVALE) {
    if (options.autoStart) {
      win.AMBERVALE.startNew();
    }
    return Promise.resolve(win.AMBERVALE);
  }

  const doc = globalThis.document;
  if (!doc) {
    return Promise.resolve(null);
  }

  const target = options.container ?? doc.body;
  const iframe = doc.createElement("iframe");
  iframe.src = GAME_ENTRY;
  iframe.title = "Ambervale — The Sundial Valley";
  iframe.style.border = "0";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.display = "block";
  iframe.allow = "autoplay; fullscreen";

  return new Promise((resolve) => {
    iframe.addEventListener("load", () => {
      const api = (iframe.contentWindow as AmbervaleWindow | null)?.AMBERVALE ?? null;
      if (api && options.autoStart) {
        api.startNew();
      }
      resolve(api);
    });
    target.appendChild(iframe);
  });
}

/**
 * Starts a zero-dependency local HTTP server serving ./index.html and static assets
 * when executed in a server-side TypeScript/JavaScript runtime (Node.js / Bun / Deno).
 */
export async function serveGame(port = 8080): Promise<{ url: string; close: () => void }> {
  const [http, fs, path, url] = await Promise.all([
    import("node:http"),
    import("node:fs"),
    import("node:path"),
    import("node:url"),
  ]);

  const rootDir = path.dirname(url.fileURLToPath(import.meta.url));
  const mimeTypes: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".ts": "text/typescript; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".md": "text/markdown; charset=utf-8",
  };

  const server = http.createServer((req, res) => {
    const reqPath = (req.url ?? "/").split("?")[0];
    const relPath = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
    const filePath = path.resolve(rootDir, relPath);

    if (!filePath.startsWith(rootDir)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": mimeTypes[ext] ?? "application/octet-stream" });
      res.end(data);
    });
  });

  await new Promise<void>((resolve) => server.listen(port, resolve));
  const addr = server.address();
  const actualPort = typeof addr === "object" && addr ? addr.port : port;
  const gameUrl = `http://localhost:${actualPort}/`;
  console.log(`Ambervale — The Sundial Valley running at ${gameUrl} (serving ${GAME_ENTRY})`);

  return {
    url: gameUrl,
    close: () => server.close(),
  };
}

/**
 * Universal entrypoint: launches index.html in the browser or serves it locally in Node.
 */
export async function launchGame(options: LaunchOptions = {}): Promise<AmbervaleAPI | { url: string; close: () => void } | null> {
  if (typeof globalThis.window !== "undefined" && typeof globalThis.document !== "undefined") {
    return mountGameInBrowser(options);
  }
  const envPort = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.PORT;
  const port = options.port ?? (envPort ? Number(envPort) : 8080);
  return serveGame(port);
}

// Auto-launch when run directly as a script in Node/Bun/Deno.
const proc = (globalThis as { process?: { argv?: string[] } }).process;
if (proc?.argv?.[1] && proc.argv[1].endsWith("main.ts")) {
  void launchGame();
}

export default launchGame;
