#!/usr/bin/env node
'use strict'

// 技能库命令行：列出、查看、校验、接入项目。技能本身由代理在对话中加载，这里只做机械操作。
const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.resolve(__dirname, '..')
const SKILLS = path.join(ROOT, 'skills')
const README = path.join(ROOT, 'README.md')
const MAX_SKILL_CODEPOINTS = 3000
const NAME_RE = /^[a-z0-9][a-z0-9-]{0,31}$/

function fail(message) {
  console.error(`错误：${message}`)
  process.exit(1)
}

function readSkill(name) {
  const dir = path.join(SKILLS, name)
  const file = path.join(dir, 'SKILL.md')
  if (!fs.existsSync(file)) return null
  const text = fs.readFileSync(file, 'utf8')
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text)
  const meta = {}
  if (match) {
    for (const line of match[1].split('\n')) {
      const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line)
      if (kv) meta[kv[1]] = kv[2].trim()
    }
  }
  return { name, dir, file, text, meta, codepoints: [...text].length }
}

function skillNames() {
  if (!fs.existsSync(SKILLS)) return []
  return fs
    .readdirSync(SKILLS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

function cmdList() {
  const names = skillNames()
  if (names.length === 0) {
    console.log('尚未添加技能')
    return
  }
  for (const name of names) {
    const skill = readSkill(name)
    if (!skill) {
      console.log(`${name}  （缺少 SKILL.md）`)
      continue
    }
    const description = (skill.meta.description || '（缺少 description）').slice(0, 60)
    console.log(`${name.padEnd(28)} ${String(skill.codepoints).padStart(5)} 码点  ${description}`)
  }
}

function cmdShow(name) {
  const skill = readSkill(name)
  if (!skill) fail(`找不到技能 ${name}（${path.join(SKILLS, name, 'SKILL.md')}）`)
  console.log(`# ${skill.file}`)
  console.log(skill.text.trimEnd())
}

function cmdPath(name) {
  const skill = readSkill(name)
  if (!skill) fail(`找不到技能 ${name}`)
  console.log(skill.dir)
}

function cmdCheck() {
  const errors = []
  const readme = fs.existsSync(README) ? fs.readFileSync(README, 'utf8') : ''
  const names = skillNames()
  if (names.length === 0) errors.push('skills/ 下没有任何技能')

  for (const name of names) {
    const skill = readSkill(name)
    if (!skill) {
      errors.push(`${name}: 缺少 SKILL.md`)
      continue
    }
    if (!NAME_RE.test(name)) errors.push(`${name}: 目录名不符合小写字母/数字/连字符、≤32 字符`)
    if (skill.meta.name !== name) errors.push(`${name}: frontmatter 的 name 与目录名不一致（${skill.meta.name || '缺失'}）`)
    if (!skill.meta.description) errors.push(`${name}: 缺少 description`)
    if (skill.codepoints > MAX_SKILL_CODEPOINTS) {
      errors.push(`${name}: ${skill.codepoints} 码点，超过 ${MAX_SKILL_CODEPOINTS}（细节应放 references/）`)
    }
    if (!readme.includes(`skills/${name}`)) errors.push(`${name}: 未在 README 技能清单登记`)
  }

  if (errors.length > 0) {
    console.error(`校验失败，${errors.length} 处问题：`)
    for (const error of errors) console.error(`  - ${error}`)
    process.exit(1)
  }
  console.log(`校验通过：${names.length} 个技能`)
}

function cmdLink(name, projectRoot) {
  if (!projectRoot) fail('用法：skill link <技能名> <项目根目录>')
  const skill = readSkill(name)
  if (!skill) fail(`找不到技能 ${name}`)
  const project = path.resolve(projectRoot)
  if (!fs.existsSync(project)) fail(`项目根目录不存在：${project}`)
  const targetDir = path.join(project, '.agents', 'skills')
  fs.mkdirSync(targetDir, { recursive: true })
  const target = path.join(targetDir, name)
  if (fs.existsSync(target) || isSymlink(target)) {
    fail(`目标已存在：${target}（先 unlink 或手动删除）`)
  }
  fs.symlinkSync(skill.dir, target, 'dir')
  console.log(`已接入：${target} -> ${skill.dir}`)
  console.log('提示：新开会话后技能才会出现在目录里。')
}

function cmdUnlink(name, projectRoot) {
  if (!projectRoot) fail('用法：skill unlink <技能名> <项目根目录>')
  const target = path.join(path.resolve(projectRoot), '.agents', 'skills', name)
  if (!isSymlink(target)) {
    if (fs.existsSync(target)) fail(`${target} 不是符号链接，拒绝删除`)
    fail(`没有找到链接：${target}`)
  }
  const real = fs.realpathSync(target)
  if (!real.startsWith(SKILLS + path.sep)) fail(`链接未指向本仓：${real}`)
  fs.unlinkSync(target)
  console.log(`已移除：${target}`)
}

function isSymlink(target) {
  try {
    return fs.lstatSync(target).isSymbolicLink()
  } catch {
    return false
  }
}

function usage() {
  console.log(`用法：node scripts/skill.js <命令> [参数]

  list                          列出技能（名称、码点、描述）
  show <技能名>                 打印技能正文
  path <技能名>                 打印技能目录绝对路径
  check                         校验 frontmatter、命名、篇幅与 README 登记
  link <技能名> <项目根目录>     把技能链接到项目的 .agents/skills/
  unlink <技能名> <项目根目录>   移除该链接

技能本身由代理在对话中加载；本命令只做列出、校验与接入。`)
}

const [command, ...rest] = process.argv.slice(2)
switch (command) {
  case 'list':
    cmdList()
    break
  case 'show':
    cmdShow(rest[0] || fail('用法：skill show <技能名>'))
    break
  case 'path':
    cmdPath(rest[0] || fail('用法：skill path <技能名>'))
    break
  case 'check':
    cmdCheck()
    break
  case 'link':
    cmdLink(rest[0] || fail('用法：skill link <技能名> <项目根目录>'), rest[1])
    break
  case 'unlink':
    cmdUnlink(rest[0] || fail('用法：skill unlink <技能名> <项目根目录>'), rest[1])
    break
  case undefined:
  case '-h':
  case '--help':
  case 'help':
    usage()
    break
  default:
    fail(`未知命令：${command}`)
}
