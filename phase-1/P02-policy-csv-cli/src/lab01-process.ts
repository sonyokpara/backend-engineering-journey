import assert from "node:assert/strict";

type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

console.log(`version: ${process.version}`);
console.log(`platform: ${process.platform}`);
console.log("argv:", process.argv);
console.log(`cwd: ${process.cwd()}`);

const userArgs = (argv: readonly string[]): string[] => argv.slice(2);

const USAGE = "Usage: npm start -- <file.csv> [--format table|json]";

const getFileArg = (args: readonly string[]): Result<string> => {
  const file = args.find((a) => !a.startsWith("-"));

  if (!file) {
    return {
      ok: false,
      error: USAGE,
    };
  }

  if (!file.toLowerCase().endsWith(".csv")) {
    return {
      ok: false,
      error: `Expected a .csv file, got "${file}"`,
    };
  }

  return { ok: true, value: file };
};

const EXIT = { ok: 0, fileError: 1, usage: 2 } as const;
type ExitCode = (typeof EXIT)[keyof typeof EXIT];

const exitCodeFor = (r: Result<string>): ExitCode =>
  r.ok ? EXIT.ok : EXIT.usage;

const fakeArgs = [
  "C:\\Program Files\\nodejs\\node.exe",
  "C:\\repo\\src\\app\\main.ts",
  "data/policies.csv",
  "--format",
  "json",
];

assert.deepEqual(userArgs(fakeArgs), ["data/policies.csv", "--format", "json"]);
assert.deepEqual(getFileArg(userArgs(fakeArgs)), {
  ok: true,
  value: "data/policies.csv",
});
assert.deepEqual(getFileArg([]), { ok: false, error: USAGE });
assert.deepEqual(getFileArg(["--verbose"]), { ok: false, error: USAGE });
assert.equal(getFileArg(["notes.txt"]).ok, false);
assert.equal(exitCodeFor(getFileArg([])), 2);
assert.equal(exitCodeFor(getFileArg(["a.CSV"])), 0);
assert.equal(process.exitCode, undefined);

// why process.exitCode = 1 safer than process.exit(1)?
// process.exitCode = 1 is safer because it allows output in flight to get written to the terminal before Node exits with the exit code

console.log("Lab 1 passed");
