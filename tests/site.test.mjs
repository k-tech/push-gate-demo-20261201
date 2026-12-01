import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
const meta=JSON.parse(readFileSync(new URL('../site/version.json',import.meta.url),'utf8'));
test('页面有中文标题并可作为网页打开',()=>{assert.match(html,/<!doctype html>/i);assert.match(html,/<title>版本信笺/);});
test('访客看到的版本与版本文件一致',()=>{assert.ok(Number.isSafeInteger(meta.version)&&meta.version>0);assert.ok(html.includes(`<h1>第 ${meta.version} 版</h1>`));});
test('访客能看到本版说明',()=>{assert.ok(html.includes('<h2>本版说明</h2>'),'页面缺少“本版说明”栏目');});
