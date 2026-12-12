/* Simplified Chinese: the messages of en/decoy.ts. */
import type english from '../en/decoy'
import type { Translation } from '../messages'

/* The disguises' pages (as.html: src/disguise.ts, decoys/): their own small catalog, loaded without
   the rest of the app. Nothing here may name pawbs or hint at it: the page must pass for a plain
   calculator, notes or timer. */
export default {
  // The kinds of disguise (services/disguise): the name of one installed without a name of its own.
  'decoy.kind.calculator': '计算器',
  'decoy.kind.notes': '备忘录',
  'decoy.kind.timer': '计时器',

  // A disguise's page offering to install itself (disguise.ts). {name}: the disguise's name.
  'decoy.install.offer': '在此设备上安装“{name}”',
  'decoy.install.ios': '轻点“共享”，再选择“添加到主屏幕”',
  'decoy.install.install': '安装',
  'decoy.install.ok': '好',
  'decoy.install.notNow': '以后再说',

  // The calculator disguise (decoys/calculator): its keys as screen readers name them, and the
  // result of a division by zero.
  'decoy.calculator.divide': '除以',
  'decoy.calculator.times': '乘以',
  'decoy.calculator.minus': '减',
  'decoy.calculator.plus': '加',
  'decoy.calculator.plusMinus': '正负号',
  'decoy.calculator.delete': '删除',
  'decoy.calculator.clear': '清除',
  'decoy.calculator.error': '错误',
  // The decimal sign, on its key and in the numbers shown.
  'decoy.calculator.point': '.',

  // The notes disguise (decoys/notes).
  'decoy.notes.search': '搜索备忘录',
  'decoy.notes.noMatch': '没有匹配的备忘录',
  'decoy.notes.none': '还没有备忘录。点按 + 新建一条。',
  // A note with nothing on its first line.
  'decoy.notes.untitled': '无标题',
  'decoy.notes.new': '新建备忘录',
  // The buttons of an open note, as screen readers name them.
  'decoy.notes.back': '返回',
  'decoy.notes.delete': '删除',
  // The empty note's field.
  'decoy.notes.note': '内容',

  // The timer disguise (decoys/timer).
  'decoy.timer.time': '时长（分钟和秒）',
  // A preset duration: "5 min".
  'decoy.timer.minutes': '{n} 分钟',
  'decoy.timer.reset': '重置',
  'decoy.timer.start': '开始',
  'decoy.timer.pause': '暂停',
} satisfies Translation<typeof english>
