# Apple Reminders Skill for OpenClaw

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/apple-reminders-skills?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/apple-reminders-skills?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/apple-reminders-skills?style=flat-square)
![License](https://img.shields.io/github/license/apple-reminders-skills?style=flat-square)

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

- 📋 **分类管理** - 支持自定义提醒列表（工作、生活、游戏、家庭等）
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
git clone https://github.com/apple-reminders-skills/apple-reminders-skills.git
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
reminders list --list 个人
reminders list --list 工作
reminders list --list 游戏
reminders list --list 家庭

# 只显示未完成
reminders list --pending

# 显示今天的提醒
reminders list --today
```

### 创建提醒

```bash
# 快速创建（默认添加到个人）
reminders add "买菜"

# 指定列表
reminders add "买牛奶" --list 个人
reminders add "提交报告" --list 工作
reminders add "完成副本" --list 游戏
reminders add "家庭聚餐" --list 家庭

# 指定日期
reminders add "开会" --list 工作 --due tomorrow
reminders add "还信用卡" --list 个人 --due 2024-12-01

# 高级创建
reminders add "买牛奶面包" --list 个人 --due "今天下午5点"
```

### 完成提醒

```bash
# 完成单个提醒
reminders complete 1

# 批量完成
reminders complete 1 2 3

# 完成列表中的所有
reminders complete --list 个人 --all
```

### 删除提醒

```bash
# 删除提醒
reminders delete 1

# 强制删除（不确认）
reminders delete 1 --force

# 清理列表中所有已完成的
reminders clean --list 个人
```

### 统计信息

```bash
# 查看统计
reminders stats

# 输出示例:
# 📊 统计
# 个人: 5 (3 未完成)
# 工作: 8 (4 未完成)
# 游戏: 12 (12 未完成)
# 家庭: 3 (2 未完成)
```

---

## 📂 列表分类

| 列表名称 | 用途 | 示例 |
|----------|------|------|
| **Reminders** | 未分类 | 杂项提醒 |
| **工作** | 职业相关 | 项目截止、会议安排 |
| **游戏** | 游戏相关 | 游戏任务、活动提醒 |
| **家庭** | 家庭相关 | 聚餐、活动安排 |
| **个人** | 日常生活 | 买菜、做饭、晒衣服 |

### 支持的别名

| 分类 | 别名 |
|------|------|
| 个人 | life, living, daily, personal |
| 工作 | work, professional, company |
| 游戏 | game, gaming, games |
| 家庭 | family, home, couples |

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
