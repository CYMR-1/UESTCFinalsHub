import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SRC_ROOT = path.resolve(__dirname, '..', 'src');
const SVG_RAW_SUFFIX_RE = /\.svg\?raw$/i;

/**
 * 判断模块 URL 是否指向需要按原始文本加载的 .svg?raw 资源
 */
function isSvgRawUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.pathname.toLowerCase().endsWith('.svg') && parsed.search === '?raw';
  } catch {
    return false;
  }
}

/**
 * 构造带有 ?raw 查询参数的规范 file:// URL（兼容 Windows 盘符与路径别名）
 */
function toSvgRawFileUrl(filePath) {
  const fileUrl = pathToFileURL(filePath);
  fileUrl.search = '?raw';
  return fileUrl.href;
}

/**
 * Node ESM resolve 钩子：拦截 .svg?raw 导入，避免 Node 尝试将其解析为未知资源类型
 */
export async function resolve(specifier, context, nextResolve) {
  if (!SVG_RAW_SUFFIX_RE.test(specifier)) {
    return nextResolve(specifier, context);
  }

  // 支持 @/ 路径别名，映射到仓库根目录下的 src/
  if (specifier.startsWith('@/')) {
    const relativePath = specifier.slice(2, -4);
    const absPath = path.resolve(SRC_ROOT, relativePath);
    return {
      url: toSvgRawFileUrl(absPath),
      format: 'module',
      shortCircuit: true,
    };
  }

  // 已是完整 file:// URL 时直接短接
  if (specifier.startsWith('file://')) {
    return {
      url: specifier,
      format: 'module',
      shortCircuit: true,
    };
  }

  // 兼容 Windows/POSIX 绝对路径
  const rawPath = specifier.slice(0, -4);
  if (path.isAbsolute(rawPath)) {
    return {
      url: toSvgRawFileUrl(rawPath),
      format: 'module',
      shortCircuit: true,
    };
  }

  // 相对路径依据调用方 parentURL 解析，兼容 Windows file:///C:/... 基准 URL
  if (context.parentURL) {
    const resolvedUrl = new URL(specifier, context.parentURL);
    return {
      url: resolvedUrl.href,
      format: 'module',
      shortCircuit: true,
    };
  }

  return nextResolve(specifier, context);
}

/**
 * 将 .svg?raw 模块 URL 转换为本地文件系统路径（兼容 file:// 与 tsx 透传的 Windows 盘符 URL）
 */
function toSvgFilePath(url) {
  const cleanUrl = new URL(url);
  cleanUrl.search = '';
  cleanUrl.hash = '';
  if (cleanUrl.protocol === 'file:') {
    return fileURLToPath(cleanUrl);
  }
  // 兼容 Windows 环境下 tsx 透传的 c:\... 形式 URL
  if (/^[a-zA-Z]:$/.test(cleanUrl.protocol)) {
    return path.normalize(`${cleanUrl.protocol}${decodeURIComponent(cleanUrl.pathname)}`);
  }
  return fileURLToPath(cleanUrl);
}

/**
 * Node ESM load 钩子：以 UTF-8 读取目标 .svg 文件并封装为默认导出字符串的 ES 模块
 */
export async function load(url, context, nextLoad) {
  if (!isSvgRawUrl(url)) {
    return nextLoad(url, context);
  }

  const filePath = toSvgFilePath(url);
  const svg = await readFile(filePath, 'utf8');

  return {
    format: 'module',
    shortCircuit: true,
    source: `export default ${JSON.stringify(svg)};`,
  };
}
