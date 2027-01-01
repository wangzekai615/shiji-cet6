const fs = require('fs');
const vm = require('vm');

const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync('listening-data.js', 'utf8'), context);

const sources = context.window.SHIJI_LISTENING_CATALOG;
if (!Array.isArray(sources) || sources.length < 10) {
  throw new Error('听力素材库至少需要 10 段材料');
}
const sw = fs.readFileSync('sw.js', 'utf8');
const audioPaths = new Set();
for (const source of sources) {
  if (!source.title || !source.text || !source.translation || !Array.isArray(source.questions) || source.questions.length < 2) {
    throw new Error('每段听力必须包含标题、英文文本、中文提示和理解题');
  }
  if (audioPaths.has(source.audio)) throw new Error('录音路径不能重复');
  audioPaths.add(source.audio);
  const audio = fs.readFileSync(source.audio);
  if (audio.toString('ascii', 0, 4) !== 'RIFF' || audio.length < 1000) throw new Error('录音无效：' + source.audio);
  if (!sw.includes("'./" + source.audio + "'")) throw new Error('离线缓存缺少录音：' + source.audio);
  for (const question of source.questions) {
    if (!question.q || !Array.isArray(question.options) || question.options.length < 2 || !Number.isInteger(question.answer) || !question.options[question.answer]) throw new Error('理解题答案无效');
  }
}
function dailyFor(year, month, day) {
  class FixedDate extends Date { constructor(...args) { super(...(args.length ? args : [year, month - 1, day, 12])); } }
  const dailyContext = { window: {}, Date: FixedDate };
  vm.createContext(dailyContext);
  vm.runInContext(fs.readFileSync('listening-data.js', 'utf8'), dailyContext);
  return dailyContext.window;
}
const first = dailyFor(2026, 12, 30);
const same = dailyFor(2026, 12, 30);
const next = dailyFor(2026, 12, 31);
const key = data => data.SHIJI_LISTENING.map(item => item.audio).join(',');
for (const [year, month, day] of [[2026,12,30],[2026,12,31],[2027,1,1],[2028,2,29],[2028,3,1]]) {
  const daily = dailyFor(year, month, day);
  if (daily.SHIJI_LISTENING.length !== 5 || new Set(daily.SHIJI_LISTENING.map(item => item.audio)).size !== 5) throw new Error('每天必须提供五篇不同材料');
}
if (first.SHIJI_LISTENING_DATE !== '2026-12-30' || key(first) !== key(same) || key(first) === key(next)) throw new Error('每日轮换失败');
console.log(`listening contract passed: ${sources.length} offline sources; daily rotation passed`);
