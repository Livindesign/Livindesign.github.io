import type { EncryptedPrivateVault, PrivateContactPayload } from '../types/portfolio'

const ADMIN_SESSION_KEY = 'yl_admin_session_ok_v2'

// 默认初始化管理口令的 SHA-256（建议登录后在 Studio -> 安全与发布中立即修改为个人口令，或直接使用 GitHub PAT 服务端鉴权）
export const DEFAULT_ADMIN_HASH =
  'afdf40f202a8e1bc524485f37dd24e42b71ab199bf5e166722652586875f255f'

function bytesToBase64(bytes: Uint8Array): string {
  let bin = ''
  bytes.forEach((b) => {
    bin += String.fromCharCode(b)
  })
  return btoa(bin)
}

function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i)
  }
  return out
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const hashBuf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

/**
 * 通过 GitHub API 真实校验 Token 是否拥有指定仓库的 push 写权限（真正服务端级鉴权）。
 */
export async function verifyGitHubWriteAccess(
  owner: string,
  repo: string,
  token: string
): Promise<{ ok: boolean; user?: string; reason?: string }> {
  if (!token.trim()) return { ok: false, reason: '请输入 GitHub Personal Access Token' }
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        Authorization: `Bearer ${token.trim()}`,
        Accept: 'application/vnd.github+json',
      },
    })
    if (!res.ok) {
      return { ok: false, reason: `GitHub 鉴权未通过 (HTTP ${res.status})` }
    }
    const json = (await res.json()) as {
      permissions?: { push?: boolean; admin?: boolean }
      owner?: { login?: string }
    }
    if (json.permissions?.push || json.permissions?.admin) {
      return { ok: true, user: json.owner?.login || owner }
    }
    return { ok: false, reason: '该 Token 缺少该仓库的写入权限 (Contents: Write)' }
  } catch {
    return { ok: false, reason: '网络连接 GitHub 失败，请检查网络环境' }
  }
}

export function isAdminUnlocked(): boolean {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1'
}

export function setAdminUnlocked(ok: boolean): void {
  if (ok) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY)
  }
}

async function deriveAesKey(passcode: string, salt: Uint8Array): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passcode),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  )
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  )
}

/**
 * 用面试官访问码对私密联系信息与简历链接进行 AES-GCM 256 位加密。
 */
export async function encryptPrivateVault(
  payload: PrivateContactPayload,
  passcode: string,
  hint?: { zh: string; en: string }
): Promise<EncryptedPrivateVault> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const key = await deriveAesKey(passcode.trim(), salt)
  const encoded = new TextEncoder().encode(JSON.stringify(payload))
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    encoded
  )
  return {
    enabled: true,
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(encrypted)),
    hint,
  }
}

/**
 * 面试官输入访问码后，在本地浏览器解密查看联系方式和私密简历。
 */
export async function decryptPrivateVault(
  vault: EncryptedPrivateVault,
  passcode: string
): Promise<PrivateContactPayload> {
  if (!vault.enabled || !vault.ciphertext || !vault.salt || !vault.iv) {
    throw new Error('暂未开启面试码资料包')
  }
  const salt = base64ToBytes(vault.salt)
  const iv = base64ToBytes(vault.iv)
  const cipherBytes = base64ToBytes(vault.ciphertext)
  const key = await deriveAesKey(passcode.trim(), salt)
  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    cipherBytes as BufferSource
  )
  return JSON.parse(new TextDecoder().decode(decrypted)) as PrivateContactPayload
}
