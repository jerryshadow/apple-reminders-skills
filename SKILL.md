# Apple Reminders Enhanced

**为 OpenClaw 优化的 Apple Reminders 管理工具，支持中文分类。**

## 功能

- 📋 **分类管理** - 支持自定义提醒列表（工作、生活、游戏、二人世界等）
- ✅ **任务管理** - 创建、完成、删除提醒
- 🔍 **智能查询** - 按列表、按日期筛选提醒
- 📊 **统计视图** - 查看各分类提醒数量

## 使用场景

当用户说以下内容时激活此技能：

- "列出我的提醒"
- "显示生活类提醒"
- "添加提醒"
- "完成提醒"
- "删除提醒"
- "提醒事项" / "reminders" / "待办"

## 预设列表分类

| 列表名 | 用途 | 示例 |
|--------|------|------|
| **Reminders** | 未分类 | 杂项提醒 |
| **公司事务** | 工作 | 项目截止、会议安排 |
| **game** | 游戏 | 游戏任务、活动提醒 |
| **咱俩的待办事项** | 情侣 | 约会、纪念日、聊天 |
| **生活** | 日常 | 买菜、做饭、晒衣服 |

## 使用方法

### 列出提醒

```bash
# 列出所有提醒
reminders list

# 列出特定列表
reminders list --list 生活
reminders list --list 公司事务
reminders list --list game
reminders list --list 咱俩的待办事项

# 列出未完成的提醒
reminders list --pending

# 列出今天的提醒
reminders list --today
```

### 创建提醒

```bash
# 快速创建（默认添加到生活）
reminders add "买菜"

# 指定列表
reminders add "买牛奶" --list 生活
reminders add "提交报告" --list 公司事务
reminders add "完成副本" --list game
reminders add "周末约会" --list 咱俩的待办事项

# 指定日期
reminders add "开会" --list 公司事务 --due tomorrow
reminders add "还信用卡" --list 生活 --due 2024-12-01

# 高级创建
reminders add "买牛奶面包" --list 生活 --due "今天下午5点"
```

### 完成提醒

```bash
# 完成单个提醒
reminders complete 1

# 批量完成
reminders complete 1 2 3

# 完成特定列表的所有
reminders complete --list 生活 --all
```

### 删除提醒

```bash
# 删除提醒
reminders delete 1

# 强制删除（不确认）
reminders delete 1 --force

# 删除特定列表的所有已完成
reminders clean --list 生活
```

### 统计信息

```bash
# 查看各分类统计
reminders stats

# 示例输出:
# 📊 提醒统计
# Reminders: 2 (1 未完成)
# 公司事务: 5 (2 未完成)
# game: 3 (3 未完成)
# 咱俩的待办事项: 8 (5 未完成)
# 生活: 12 (8 未完成)
```

## 快捷命令

| 命令 | 说明 |
|------|------|
| `reminders today` | 今天的所有提醒 |
| `reminders week` | 本周提醒 |
| `reminders overdue` | 过期提醒 |
| `reminders pending` | 未完成提醒 |

## OpenClaw 集成

在 OpenClaw 中可以直接说：

- "列出我今天的生活提醒"
- "在公司事务中添加：准备周报"
- "显示 game 中未完成的提醒"
- "完成提醒事项 1"
- "删除咱俩的待办事项中的第3条"
- "我还有多少提醒没做？"
- "在生活中添加：下午5点晒衣服"

## 配置

在 `TOOLS.md` 中记录：

```markdown
### Apple Reminders

- 默认列表: 生活
- 列表分类:
  - Reminders: 未分类
  - 公司事务: 工作相关
  - game: 游戏相关
  - 咱俩的待办事项: 情侣相关
  - 生活: 日常事务
```

## 注意事项

- 需要 macOS 和 `remindctl` 工具
- 首次使用需要授予提醒事项权限
- 支持中文列表名和提醒内容
