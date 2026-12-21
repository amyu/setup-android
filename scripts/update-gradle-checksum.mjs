import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";

const file = "sample-android-project/gradle/wrapper/gradle-wrapper.properties";
const properties = await readFile(file, "utf8");
const url = properties.match(/^distributionUrl=(.+)$/m)?.[1].replace("\\:", ":") ?? "";
assert.match(
  url,
  /^https:\/\/services\.gradle\.org\/distributions\/gradle-\d+\.\d+(?:\.\d+)?-bin\.zip$/,
  "Expected an official Gradle binary distribution",
);

const pin = /^distributionSha256Sum=[a-f0-9]{64}$/m;
assert.match(properties, pin, "Missing Gradle distribution checksum");
const response = await fetch(`${url}.sha256`);
assert.ok(response.ok, `Gradle checksum download returned HTTP ${response.status}`);
const checksum = (await response.text()).trim();
assert.match(checksum, /^[a-f0-9]{64}$/, "Invalid Gradle distribution checksum");
await writeFile(file, properties.replace(pin, `distributionSha256Sum=${checksum}`));
