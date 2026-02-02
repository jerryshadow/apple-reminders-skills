# Apple Reminders Skill for OpenClaw

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/jerryshadow/apple-reminders-skills?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/jerryshadow/apple-reminders-skills?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/jerryshadow/apple-reminders-skills?style=flat-square)
![License](https://img.shields.io/github/license/jerryshadow/apple-reminders-skills?style=flat-square)

**为 OpenClaw 优化的 Apple Reminders 管理工具，支持中文分类**

[English](./README.md) | [中文](./README_CN.md)

</div>

---

## 📋 目录

- [✨ 特性](#-特性)
- [🚀 快速开始](#-快速开始)
- [📖 使用方法](#-使用方法)
- [📂 列表分类](#-列表分类)
- [🤝 贡献](#-贡献)
- [📄 许可证](#-许可证)

---

## ✨ 特性

- 📋 **分类管理** - 支持自定义提醒列表（工作、生活、游戏、情侣等）
- ✅ **任务管理** - 创建、完成、删除提醒
- 🔍 **智能筛选** - 按列表、按日期筛选提醒
- 📊 **统计视图** - 查看各分类提醒数量
- 🇨🇳 **中文支持** - 原生中文列表名和提醒内容

---

## 🚀 快速开始

### 前置要求

- macOS
- [remindctl](https://github.com/steipete/remindctl) - 通过 Homebrew 安装: `brew install steipete/tap/remindctl`
- Apple Reminders 权限访问

### 安装

```bash
# 克隆本仓库
git clone https://github.com/jerryshadow/apple-reminders-skills.git
cd apple-reminders-skills
```

### 设置权限

```bash
# 授予提醒事项访问权限
remindctl authorize

# 或手动在 系统设置 > 隐私与安全性 > 提醒事项 中设置
```

---

## 📖 使用方法

### 列出提醒

```bash
# 列出所有提醒
reminders list

# 列出特定列表
reminders list --list 生活
reminders list --list 公司事务
reminders list --list game
reminders list --list 咱俩的待办事项

# 只显示未完成
reminders list --pending

# 显示今天的提醒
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

# 完成列表中的所有
reminders complete --list 生活 --all
```

### 删除提醒

```bash
# 删除提醒
reminders delete 1

# 强制删除（不确认）
reminders delete 1 --force

# 清理列表中所有已完成的
reminders clean --list 生活
```

### 统计信息

```bash
# 查看统计
reminders stats

# 输出示例:
# 📊 统计
# Reminders: 2 (1 未完成)
# 公司事务: 5 (2 未完成)
# game: 3 (3 未完成)
# 咱俩的待办事项: 8 (5 未完成)
# 生活: 12 (8 未完成)
```

---

## 📂 列表分类

| 列表名称 | 用途 | 示例 |
|----------|------|------|
| **Reminders** | 未分类 | 杂项提醒 |
| **公司事务** | 工作 | 项目截止、会议安排 |
| **game** | 游戏 | 游戏任务、活动提醒 |
| **咱俩的待办事项** | 情侣 | 约会、纪念日、聊天 |
| **生活** | 日常 | 买菜、做饭、晒衣服 |

### 支持的别名

| 分类 | 别名 |
|------|------|
| 生活 | life, living, daily |
| 公司事务 | company, work |
| game | game, gaming |
| 咱俩的待办事项 | couple, love |

---

## 🤝 贡献

欢迎贡献！请阅读贡献指南了解如何参与项目。

### 如何贡献

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建一个 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](./LICENSE) 文件。

---

## 🙏 致谢

- [OpenClaw](https://openclaw.ai/) - 你的私人 AI 助理
- [remindctl](https://github.com/steipete/remindctl) - Apple Reminders CLI 工具
- [Apple](https://www.apple.com/) - Apple Reminders API

---

<div align="center">

**如果这个项目对你有帮助，请给我们一个 ⭐ Star！**

</div>
