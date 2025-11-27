#!/usr/bin/env node
import { subscribe } from '@parcel/watcher';
import { existsSync, mkdirSync, copyFileSync } from 'fs';
import path from 'path';

const srcFile = path.resolve('src/graphql/types/Cart/Cart.graphql');
const destDir = path.resolve('dist/graphql/types/Cart');
const destFile = path.join(destDir, 'Cart.graphql');

function copy() {
  if (!existsSync(destDir)) {
    mkdirSync(destDir, { recursive: true });
  }
  try {
    copyFileSync(srcFile, destFile);
    console.log(`[watch-graphql] Copied ${srcFile} -> ${destFile}`);
  } catch (e) {
    console.error('[watch-graphql] Copy failed:', e.message);
  }
}

// Initial copy
copy();

// Watch for changes
subscribe(path.dirname(srcFile), (err, events) => {
  if (err) {
    console.error('[watch-graphql] Watch error', err);
    return;
  }
  const changed = events.some(ev => ev.type !== 'delete' && ev.path.endsWith('Cart.graphql'));
  if (changed) {
    copy();
  }
});
