import assert from 'node:assert/strict';
import { test } from 'node:test';
import { extractSection, renderPage, rewriteLink } from './pull-docs.mjs';

test('a section runs to the next heading of its level, and a ## in a code block is not a heading; its headings move up a level', () => {
  const md = '# T\n## A\none\n### Sub\n```sh\n## comment\n```\ntwo\n## B\nthree';
  assert.equal(extractSection(md, 'A'), 'one\n## Sub\n```sh\n## comment\n```\ntwo');
  assert.equal(extractSection(md, 'B'), 'three');
});

test('a renamed section stops the build', () => {
  assert.throws(() => extractSection('## New name\ntext', 'Old name'), /wasn't found/);
});

test('links go to this site when it has the page, and to GitHub when it does not', () => {
  assert.equal(rewriteLink('../README.md#lan-discovery-browse-lan-games', 'docs/multiple-fsms.md'), '/get-started/connect/#show-up-in-browse-lan-games');
  assert.equal(rewriteLink('docs/API.md', 'README.md'), '/reference/api/');
  assert.equal(rewriteLink('#rolling-back', 'UPGRADING.md'), '/reference/upgrading/#rolling-back');
  assert.equal(rewriteLink('../CONTRIBUTING.md#architecture', 'docs/API.md'), 'https://github.com/BrennanWoodbury/factorio-stack-manager/blob/main/CONTRIBUTING.md#architecture');
  assert.equal(rewriteLink('https://example.com/x', 'README.md'), 'https://example.com/x');
});

test('a whole file loses its own title, and links in code blocks are left alone', () => {
  const out = renderPage({ slug: 'x', file: 'docs/API.md', title: 'X', description: 'D' }, '# Old\n\n[a](API.md)\n```\n[b](API.md)\n```');
  assert.ok(!out.includes('# Old'));
  assert.ok(out.includes('[a](/reference/api/)'));
  assert.ok(out.includes('[b](API.md)'));
});
