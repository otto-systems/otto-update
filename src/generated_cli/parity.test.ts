import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  generatedCliCommands,
  runGeneratedCliCommand
} from "./index.js";

const maestroDomainCommands = [
  "maestro.registry.register",
  "maestro.registry.discover",
  "maestro.registry.list",
  "maestro.registry.get",
  "maestro.registry.health",
  "maestro.registry.activate",
  "maestro.registry.deprecate",
  "maestro.registry.retire",
  "maestro.prompt.create",
  "maestro.prompt.update",
  "maestro.prompt.list",
  "maestro.prompt.get",
  "maestro.prompt.render",
  "maestro.prompt.share",
  "maestro.prompt.deprecate",
  "maestro.prompt.archive",
  "maestro.context.create",
  "maestro.context.update",
  "maestro.context.list",
  "maestro.context.get",
  "maestro.context.serialize",
  "maestro.context.preview-with-prompt",
  "maestro.context.share",
  "maestro.context.deprecate",
  "maestro.context.archive",
  "maestro.workbench.create",
  "maestro.workbench.update",
  "maestro.workbench.list",
  "maestro.workbench.get",
  "maestro.workbench.compose",
  "maestro.workbench.archive",
  "maestro.profile.create",
  "maestro.profile.update",
  "maestro.profile.list",
  "maestro.profile.get",
  "maestro.profile.sandbox"
];

describe("generated Maestro CLI parity", () => {
  let runtimeRoot: string;

  beforeAll(async () => {
    runtimeRoot = await fs.mkdtemp(path.join(os.tmpdir(), "otto-generated-cli-"));
    process.env.OTTO_MAESTRO_ROOT = path.resolve(
      process.cwd(),
      "..",
      "Maestro"
    );
    process.env.OTTO_MAESTRO_RUNTIME_ROOT = runtimeRoot;
  });

  afterAll(() => {
    delete process.env.OTTO_MAESTRO_RUNTIME_ROOT;
    delete process.env.OTTO_MAESTRO_ROOT;
  });

  it("generates every Maestro domain CLI command name", () => {
    for (const commandName of maestroDomainCommands) {
      expect(generatedCliCommands).toContain(commandName);
    }
  });

  it("executes a Maestro command through the generated CLI path", async () => {
    const health = await runGeneratedCliCommand("maestro.registry.health", {});
    expect(health).toEqual({
      total: 0,
      byLifecycle: {},
      byHealth: {}
    });
  });
});
