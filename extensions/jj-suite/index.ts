import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Text } from "@mariozechner/pi-tui";
import { Type } from "@sinclair/typebox";
import sharedExtension from "pi-jj-shared/extension";
import workspacesExtension from "pi-jj-workspaces";
import agentsExtension from "pi-jj-agents";
import dashboardExtension from "pi-jj-dashboard";
import reviewExtension from "pi-jj-review";

const PACKAGE_NAMES = [
  "pi-jj-shared",
  "pi-jj-workspaces",
  "pi-jj-agents",
  "pi-jj-dashboard",
  "pi-jj-review",
] as const;

function renderPackages(): string {
  return ["# pi-jj-suite packages", "", ...PACKAGE_NAMES.map((name) => `- ${name}`)].join("\n");
}

export default function jjSuiteExtension(pi: ExtensionAPI) {
  sharedExtension(pi);
  workspacesExtension(pi);
  agentsExtension(pi);
  dashboardExtension(pi);
  reviewExtension(pi);

  pi.registerCommand("jj-suite-packages", {
    description: "List the suite packages activated by pi-jj-suite",
    handler: async (_args, ctx) => {
      ctx.ui.setEditorText(renderPackages());
      ctx.ui.notify(`Loaded ${PACKAGE_NAMES.length} suite packages`, "info");
    },
  });

  pi.registerTool({
    name: "jj_suite_packages",
    label: "JJ Suite Packages",
    description: "List the pi-jj-suite packages activated by the meta-package.",
    promptSnippet: "List the suite packages activated by pi-jj-suite.",
    parameters: Type.Object({}),
    async execute() {
      return {
        content: [{ type: "text", text: renderPackages() }],
        details: { packages: [...PACKAGE_NAMES] },
      };
    },
    renderCall(_args, theme) {
      return new Text(`${theme.fg("toolTitle", theme.bold("jj_suite_packages"))}\n${theme.fg("dim", PACKAGE_NAMES.join(", "))}`, 0, 0);
    },
  });
}
