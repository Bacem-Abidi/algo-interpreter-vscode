import * as path from "path";
import * as fs from "fs";
import * as cp from "child_process";
import * as vscode from "vscode";
import {
  LanguageClient,
  LanguageClientOptions,
  ServerOptions,
  TransportKind,
} from "vscode-languageclient/node";

let client: LanguageClient | undefined;
let outputChannel: vscode.OutputChannel;

export async function activate(context: vscode.ExtensionContext) {
  outputChannel = vscode.window.createOutputChannel("AT#");
  outputChannel.appendLine(`AT# extension activating…`);

  // --- 1. Register commands FIRST so they work even if the LSP fails ---
  context.subscriptions.push(
    vscode.commands.registerCommand("atsharp.run", async () => {
      const file = vscode.window.activeTextEditor?.document.uri.fsPath;
      if (!file) {
        vscode.window.showErrorMessage("Aucun fichier AT# actif.");
        return;
      }
      await runAlgo(file, [], context);
    }),

    vscode.commands.registerCommand("atsharp.check", async () => {
      const file = vscode.window.activeTextEditor?.document.uri.fsPath;
      if (!file) return;
      await runAlgo(file, ["--check"], context);
    }),

    vscode.commands.registerCommand("atsharp.transpile", async () => {
      const file = vscode.window.activeTextEditor?.document.uri.fsPath;
      if (!file) return;
      const target = await vscode.window.showQuickPick(["C", "Python"], {
        placeHolder: "Langage cible",
      });
      if (!target) return;
      await runAlgo(file, ["--transpile", target.toLowerCase()], context);
    }),
  );
  outputChannel.appendLine(`Commands registered.`);

  // --- 2. Then start the LSP, best-effort ---
  try {
    const exe =
      process.platform === "win32" ? "atsharp-lsp.exe" : "atsharp-lsp";
    const serverPath = context.asAbsolutePath(path.join("bin", exe));
    outputChannel.appendLine(`LSP path: ${serverPath}`);

    if (!fs.existsSync(serverPath)) {
      outputChannel.appendLine(
        `⚠ atsharp-lsp introuvable à ${serverPath}. ` +
          `Les diagnostics/hover/autocomplete ne fonctionneront pas, ` +
          `mais l'exécution reste disponible.`,
      );
      return;
    }

    const serverOptions: ServerOptions = {
      run: { command: serverPath, transport: TransportKind.stdio },
      debug: { command: serverPath, transport: TransportKind.stdio },
    };

    const clientOptions: LanguageClientOptions = {
      documentSelector: [{ scheme: "file", language: "atsharp" }],
      synchronize: {
        fileEvents: vscode.workspace.createFileSystemWatcher("**/*.algo"),
      },
      outputChannel,
    };

    client = new LanguageClient(
      "atsharp-lsp",
      "AT# Language Server",
      serverOptions,
      clientOptions,
    );
    await client.start();
    outputChannel.appendLine(`LSP started.`);
  } catch (e) {
    outputChannel.appendLine(`⚠ LSP failed to start: ${e}`);
    // Do NOT re-throw — commands are already registered and usable.
  }
}

async function runAlgo(
  file: string,
  extraArgs: string[],
  context: vscode.ExtensionContext,
) {
  const cfg = vscode.workspace.getConfiguration("atsharp");
  const configured = cfg.get<string>("path");

  const bin = resolveBinary(configured, context);
  if (!bin) {
    const action = await vscode.window.showErrorMessage(
      "Binaire `atsharp` introuvable. Installez-le avec `cargo install --path .`, ou renseignez `atsharp.path` dans les paramètres.",
      "Ouvrir les paramètres",
    );
    if (action) {
      vscode.commands.executeCommand(
        "workbench.action.openSettings",
        "atsharp.path",
      );
    }
    return;
  }

  const terminal = vscode.window.createTerminal("AT# — Exécution");
  terminal.show();
  terminal.sendText(
    `"${bin}" "${file}" ${extraArgs.map((a) => `"${a}"`).join(" ")}`,
  );
}

function resolveBinary(
  configured: string | undefined,
  context: vscode.ExtensionContext,
): string | null {
  const exe = process.platform === "win32" ? "atsharp.exe" : "atsharp";
  const candidates: string[] = [];

  // 1. Explicit user setting
  if (configured) candidates.push(configured);

  // 2. Bundled binary inside the extension (auto-installed with the VSIX)
  candidates.push(context.asAbsolutePath(path.join("bin", exe)));

  // 3. Global cargo install
  candidates.push(path.join(process.env.HOME ?? "", ".cargo", "bin", exe));

  // 4. Project-local build (dev convenience)
  const ws = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
  if (ws) {
    candidates.push(path.join(ws, "target", "release", exe));
    candidates.push(path.join(ws, "target", "debug", exe));
  }

  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

export async function deactivate() {
  await client?.stop();
}
