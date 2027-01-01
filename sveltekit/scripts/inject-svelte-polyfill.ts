import fs from "node:fs/promises";

const POLYFILL = `
'use strict';

if (!this.globalThis) { this.globalThis = this }

/*! @license MIT, Copyright 2018  Alfredo Mungo <alfredo.mungo@protonmail.ch> */
if (!Object.fromEntries) {
  Object.defineProperty(Object, 'fromEntries', {
    value(entries) {
      if (!entries || !entries[Symbol.iterator]) { throw new Error('Object.fromEntries() requires a single iterable argument'); }

      const o = {};
      Object.keys(entries).forEach((key) => {
        const [k, v] = entries[key];
        o[k] = v;
      });
      return o;
    },
  });
}

if (!RegExp.escape) {
  RegExp.escape = s => String(s).replace(/[\\\\^$.*+?()[\\]{}|/]/g, '\\\\$&').replace(/-/g, '\\\\x2d');
}

if (!String.prototype.replaceAll) {
  String.prototype.replaceAll = function replaceAll (pattern, replacement) {
    const regex = pattern instanceof RegExp ? pattern : new RegExp(RegExp.escape(pattern), "g");
    if (!regex.flags.includes('g')) {
      throw new Error('replaceAll must be called with a global regex');
    }
    return this.replace(regex, replacement);
  }
}

if (!window.queueMicrotask) {
  window.queueMicrotask = callback => Promise.resolve().then(callback);
}
`;

for (const file of await fs.readdir("./build", { recursive: true })) {
	if (!file.endsWith(".html")) continue;

	const path = `./build/${file}`;
	const html = await fs.readFile(path, "utf8");

	await fs.writeFile(
		path,
		html.replace("<script", `<script>${POLYFILL}</script><script`),
	);
}
