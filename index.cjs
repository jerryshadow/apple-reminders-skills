#!/usr/bin/env node

/**
 * Apple Reminders Enhanced CLI for OpenClaw
 * 
 * Enhanced reminder management with Chinese list support
 * 
 * Usage:
 *   node reminders.js <command> [options]
 * 
 * Commands:
 *   list              List reminders
 *   add               Create new reminder
 *   complete          Complete reminder(s)
 *   delete            Delete reminder
 *   clean             Clean completed reminders
 *   stats             Show statistics
 */

const { execSync } = require('child_process');

// Configuration
const LISTS = {
  'reminders': 'Reminders',
  'company': '公司事务',
  'work': '公司事务',
  'game': 'game',
  'gaming': 'game',
  'couple': '咱俩的待办事项',
  'love': '咱俩的待办事项',
  'life': '生活',
  'living': '生活',
  'daily': '生活'
};

// Colors
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  blue: '\x1b[34m'
};

function colorize(text, color) {
  return `${color}${text}${colors.reset}`;
}

function getListName(input) {
  const normalized = input.toLowerCase().replace(/[-_ ]/g, '');
  return LISTS[normalized] || input;
}

function parseDueDate(due) {
  if (!due) return null;
  
  const now = new Date();
  const lower = due.toLowerCase();
  
  if (lower === 'today') return now.toISOString().split('T')[0];
  if (lower === 'tomorrow') {
    now.setDate(now.getDate() + 1);
    return now.toISOString().split('T')[0];
  }
  if (lower === 'yesterday') {
    now.setDate(now.getDate() - 1);
    return now.toISOString().split('T')[0];
  }
  
  // Try to parse as date
  const parsed = new Date(due);
  if (!isNaN(parsed.getTime())) {
    return parsed.toISOString().split('T')[0];
  }
  
  return due;
}

async function listReminders(options = {}) {
  let cmd = 'remindctl all --plain';
  
  if (options.json) {
    cmd = 'remindctl all --json';
  }
  
  try {
    const output = execSync(cmd, { encoding: 'utf-8' });
    const lines = output.trim().split('\n').filter(l => l);
    
    if (options.list) {
      const listName = getListName(options.list);
      console.log(colorize(`\n📋 ${listName} 列表\n`, colors.bright + colors.cyan));
    } else {
      console.log(colorize('\n📋 所有提醒事项\n', colors.bright + colors.cyan));
    }
    
    // Group by list
    const byList = {};
    const listMapping = {
      'Reminders': 'Reminders',
      '公司事务': '公司事务',
      'game': 'game',
      '咱俩的待办事项': '咱俩的待办事项',
      '生活': '生活'
    };
    
    lines.forEach((line, index) => {
      // Parse line: [id] [status] title [list] — date
      const match = line.match(/^\[(\d+)\]\s*(\[.\])\s*(.+?)\s*\[(.+?)\]\s*[-—]\s*(.+)$/);
      if (match) {
        const [, id, status, title, list, date] = match;
        if (!byList[list]) byList[list] = [];
        byList[list].push({ id: parseInt(id), status, title, date });
      }
    });
    
    // Filter by list if specified
    const targetLists = options.list ? [getListName(options.list)] : Object.keys(listMapping);
    
    targetLists.forEach(listName => {
      if (byList[listName]) {
        const reminders = byList[listName];
        const pending = reminders.filter(r => r.status === '[ ]');
        const completed = reminders.filter(r => r.status !== '[ ]');
        
        if (options.pending && pending.length === 0) return;
        
        const icon = listName === '生活' ? '🏠' : 
                    listName === '公司事务' ? '💼' : 
                    listName === 'game' ? '🎮' : 
                    listName === '咱俩的待办事项' ? '💕' : '📝';
        
        console.log(`${icon} ${colorize(listName, colors.bright)} (${pending.length} 未完成)`);
        console.log(colorize('─'.repeat(50), colors.dim));
        
        reminders.forEach((r, i) => {
          if (options.pending && r.status === '[x]') return;
          
          const checkbox = r.status === '[x]' ? colorize('☑', colors.green) : colorize('☐', colors.yellow);
          const dateStr = r.date !== 'no due date' ? ` — ${r.date}` : '';
          const prefix = r.status === '[x]' ? colorize('  ', colors.dim) : `  ${i + 1}.`;
          
          console.log(`${prefix} ${checkbox} ${r.title}${colorize(dateStr, colors.dim)}`);
          console.log(colorize(`     🆔 ID: ${r.id}`, colors.dim));
        });
        console.log('');
      }
    });
    
    // Stats
    const totalPending = lines.filter(l => l.includes('[ ]')).length;
    const total = lines.length;
    console.log(colorize(`📊 总计: ${totalPending} / ${total} 未完成`, colors.cyan));
    
  } catch (e) {
    console.log(colorize('暂无提醒事项', colors.yellow));
  }
}

async function showStats() {
  console.log(colorize('\n📊 提醒统计\n', colors.bright + colors.cyan));
  
  const lists = ['Reminders', '公司事务', 'game', '咱俩的待办事项', '生活'];
  
  lists.forEach(listName => {
    const icon = listName === '生活' ? '🏠' : 
                listName === '公司事务' ? '💼' : 
                listName === 'game' ? '🎮' : 
                listName === '咱俩的待办事项' ? '💕' : '📝';
    
    console.log(`${icon} ${listName}: 待实现`);
  });
}

async function addReminder(options = {}) {
  if (!options.text) {
    console.log(colorize('请输入提醒内容', colors.red));
    return;
  }
  
  const listName = getListName(options.list || 'life');
  const dueDate = parseDueDate(options.due);
  
  let cmd = `remindctl add "${options.text}" --list "${listName}"`;
  if (dueDate) {
    cmd += ` --due "${dueDate}"`;
  }
  
  try {
    execSync(cmd, { encoding: 'utf-8' });
    console.log(colorize('\n✅ 提醒已创建！', colors.green));
    console.log(`📝 内容: ${options.text}`);
    console.log(`📋 列表: ${listName}`);
    if (dueDate) console.log(`📅 日期: ${dueDate}`);
  } catch (e) {
    console.error(colorize(`❌ 创建失败: ${e.message}`, colors.red));
  }
}

async function completeReminder(ids) {
  if (!ids.length) {
    console.log(colorize('请提供要完成的提醒ID', colors.red));
    return;
  }
  
  try {
    const cmd = `remindctl complete ${ids.join(' ')}`;
    execSync(cmd, { encoding: 'utf-8' });
    console.log(colorize(`\n✅ 已完成 ${ids.length} 条提醒`, colors.green));
  } catch (e) {
    console.error(colorize(`❌ 操作失败: ${e.message}`, colors.red));
  }
}

async function deleteReminder(id, force = false) {
  try {
    const cmd = force ? `remindctl delete ${id} --force` : `remindctl delete ${id}`;
    execSync(cmd, { encoding: 'utf-8' });
    console.log(colorize('\n✅ 提醒已删除', colors.green));
  } catch (e) {
    console.error(colorize(`❌ 删除失败: ${e.message}`, colors.red));
  }
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  // Parse options
  const options = { list: null, due: null, text: null, pending: false, json: false };
  const ids = [];
  
  let i = 1;
  while (i < args.length) {
    const arg = args[i];
    const next = args[i + 1];
    
    if (arg === '--list' || arg === '-l') {
      options.list = next;
      i += 2;
    } else if (arg === '--due' || arg === '-d') {
      options.due = next;
      i += 2;
    } else if (arg === '--text' || arg === '-t') {
      options.text = next;
      i += 2;
    } else if (arg === '--pending' || arg === '-p') {
      options.pending = true;
      i += 1;
    } else if (arg === '--json') {
      options.json = true;
      i += 1;
    } else if (arg === '--force' || arg === '-f') {
      i += 1;
    } else if (!['list', 'add', 'complete', 'delete', 'clean', 'stats'].includes(command)) {
      ids.push(arg);
      i += 1;
    } else {
      i += 1;
    }
  }
  
  try {
    switch (command) {
      case 'list':
      case 'ls':
        await listReminders(options);
        break;
        
      case 'stats':
      case 'stat':
        await showStats();
        break;
        
      case 'add':
      case 'create':
        await addReminder(options);
        break;
        
      case 'complete':
      case 'done':
        await completeReminder(ids);
        break;
        
      case 'delete':
      case 'remove':
        if (ids[0]) {
          await deleteReminder(ids[0], args.includes('--force'));
        } else {
          console.log(colorize('请提供提醒ID', colors.red));
        }
        break;
        
      case 'clean':
        console.log(colorize('清理功能开发中...', colors.yellow));
        break;
        
      default:
        console.log(`
${colorize('Apple Reminders Enhanced', colors.bright + colors.cyan)}

${colorize('用法:', colors.bright)}
  reminders <命令> [选项]

${colorize('命令:', colors.bright)}
  ${colorize('list', colors.cyan)}         列出提醒
  ${colorize('add', colors.cyan)}          添加提醒
  ${colorize('complete', colors.cyan)}     完成提醒
  ${colorize('delete', colors.cyan)}       删除提醒
  ${colorize('stats', colors.cyan)}        统计信息

${colorize('示例:', colors.bright)}
  reminders list
  reminders list --list 生活
  reminders add "买菜" --list 生活 --due tomorrow
  reminders complete 1 2 3
  reminders delete 1 --force

${colorize('分类列表:', colors.bright)}
  🏠 生活         - 日常事务
  💼 公司事务     - 工作相关
  🎮 game         - 游戏相关
  💕 咱俩的待办事项 - 情侣相关
  📝 Reminders    - 未分类
`);
    }
  } catch (error) {
    console.error(colorize(`\n❌ 错误: ${error.message}`, colors.red));
    process.exit(1);
  }
}

main();
