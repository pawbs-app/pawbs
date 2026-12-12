/* Simplified Chinese: the messages of en/lock.ts. */
import type english from '../en/lock'
import type { Translation } from '../messages'

/* The lock screen, encrypted data, disguises. */
export default {
  // The lock screen (LockScreen).
  'lock.screen.locked': '已锁定',
  'lock.screen.unlockPasskey': '使用通行密钥解锁',
  // Between the passkey button and the password or recovery code field.
  'lock.screen.or': '或',
  'lock.screen.unlocking': '正在解锁…',
  'lock.screen.unlock': '解锁',
  'lock.screen.hideRecovery': '隐藏恢复码',
  'lock.screen.cantUnlock': '无法解锁？',
  // {methods}: the ways to unlock that are set (lock.screen.way*, listed with lock.screen.ways2 / ways3).
  'lock.screen.eraseHint': 'pawbs 可用{methods}打开。没有它们，任何人都无法打开此设备上的数据，只能清除数据（收藏、历史记录、关注、设置、登录信息）后从头开始。',
  'lock.screen.wayPasskey': '通行密钥',
  'lock.screen.wayPassword': '密码',
  'lock.screen.wayRecovery': '恢复码',
  // Two or three of the ways above, in this order.
  'lock.screen.ways2': '{a}或{b}',
  'lock.screen.ways3': '{a}、{b}或{c}',
  'lock.screen.erase': '清除并重新开始',
  // {error}: what went wrong, as the browser or the system words it.
  'lock.screen.failed': '无法解锁 pawbs：{error}',

  // Ways to unlock, on the lock screen and in Settings › Privacy.
  'lock.unlock.waitingPasskey': '正在等待通行密钥…',
  'lock.unlock.passkeyNotUsed': '未使用通行密钥。',
  'lock.unlock.recoveryCode': '恢复码',
  'lock.unlock.usePassword': '使用密码',
  'lock.unlock.useRecovery': '使用恢复码',

  // Why the encrypted data did not open, or a passkey could not be made (services/vault).
  'lock.vault.notUnlocked': '未能解锁 pawbs。',
  'lock.vault.noPrf': '此浏览器或此通行密钥无法加密（缺少 PRF 扩展）。改用密码，或改用存放在别处的通行密钥（手机、密码管理器、安全密钥）。',
  'lock.vault.wrongPassword': '密码错误。',
  'lock.vault.wrongCode': '恢复码错误。',
  'lock.vault.wrongPasskey': '此通行密钥无法解锁 pawbs。',
  'lock.vault.noPassword': '未设置密码。',
  'lock.vault.noCode': '未设置恢复码。',
  'lock.vault.passkeyNotUsed': '没有使用任何通行密钥。',
  'lock.vault.passkeyNotMade': '未创建通行密钥。',
  'lock.vault.noPasskey': '未设置通行密钥。',
  'lock.vault.otherPasskey': '此通行密钥不属于 pawbs。',

  // How each kind of disguise is opened with its code (shown after “To open pawbs:” in Settings ›
  // Privacy › Disguise). The kinds' names are in decoy.ts.
  'lock.kind.calculatorHow': '输入暗码，再按 =',
  'lock.kind.notesHow': '保存一条首行为暗语的备忘录',
  'lock.kind.timerHow': '点按时间，输入暗码（1234 即 12:34），然后开始计时',
} satisfies Translation<typeof english>
