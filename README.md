# Apple Reminders Skill for OpenClaw

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/jerryshadow/apple-reminders-skills?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/jerryshadow/apple-reminders-skills?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/jerryshadow/apple-reminders-skills?style=flat-square)
![License](https://img.shields.io/github/license/jerryshadow/apple-reminders-skills?style=flat-square)

**Enhanced Apple Reminders management for OpenClaw with Chinese list support**

[English](./README.md) | [中文](./README_CN.md)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📖 Usage](#-usage)
- [📂 List Categories](#-list-categories)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## ✨ Features

- 📋 **Category Management** - Support for custom reminder lists (Work, Life, Gaming, Couple, etc.)
- ✅ **Task Management** - Create, complete, and delete reminders
- 🔍 **Smart Filtering** - Filter by list and date
- 📊 **Statistics View** - View reminder counts by category
- 🇨�⃣ **Chinese Support** - Native Chinese list names and content

---

## 🚀 Quick Start

### Prerequisites

- macOS
- [remindctl](https://github.com/steipete/remindctl) - Install via Homebrew: `brew install steipete/tap/remindctl`
- Apple Reminders permission access

### Installation

```bash
# Clone this repository
git clone https://github.com/jerryshadow/apple-reminders-skills.git
cd apple-reminders-skills
```

### Set Up Permissions

```bash
# Grant Reminders access
remindctl authorize

# Or manually in System Settings > Privacy & Security > Reminders
```

---

## 📖 Usage

### List Reminders

```bash
# List all reminders
reminders list

# List specific list
reminders list --list 生活
reminders list --list 公司事务
reminders list --list game
reminders list --list 咱俩的待办事项

# List pending only
reminders list --pending

# List today's reminders
reminders list --today
```

### Create Reminders

```bash
# Quick create (defaults to Life list)
reminders add "Buy groceries"

# Specify list
reminders add "Buy milk" --list 生活
reminders add "Submit report" --list 公司事务
reminders add "Complete quest" --list game
reminders add "Weekend date" --list 咱俩的待办事项

# Specify date
reminders add "Meeting" --list 公司事务 --due tomorrow
reminders add "Pay bills" --list 生活 --due 2024-12-01

# Advanced create
reminders add "Buy milk and bread" --list 生活 --due "today 5pm"
```

### Complete Reminders

```bash
# Complete single reminder
reminders complete 1

# Batch complete
reminders complete 1 2 3

# Complete all in a list
reminders complete --list 生活 --all
```

### Delete Reminders

```bash
# Delete reminder
reminders delete 1

# Force delete (no confirmation)
reminders delete 1 --force

# Clean all completed in a list
reminders clean --list 生活
```

### Statistics

```bash
# View statistics
reminders stats

# Output example:
# 📊 Statistics
# Reminders: 2 (1 pending)
# 公司事务: 5 (2 pending)
# game: 3 (3 pending)
# 咱俩的待办事项: 8 (5 pending)
# 生活: 12 (8 pending)
```

---

## 📂 List Categories

| List Name | Purpose | Examples |
|-----------|---------|----------|
| **Reminders** | Uncategorized | Miscellaneous |
| **公司事务** | Work | Project deadlines, meetings |
| **game** | Gaming | Game tasks, events |
| **咱俩的待办事项** | Couple | Dates, anniversaries |
| **生活** | Daily life | Groceries, cooking, chores |

### Aliases Supported

| Category | Aliases |
|----------|---------|
| 生活 | life, living, daily |
| 公司事务 | company, work |
| game | game, gaming |
| 咱俩的待办事项 | couple, love |

---

## 🤝 Contributing

Contributions are welcome! Please read our contributing guide for details.

### How to Contribute

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Create a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- [OpenClaw](https://openclaw.ai/) - Your personal AI assistant
- [remindctl](https://github.com/steipete/remindctl) - Apple Reminders CLI tool
- [Apple](https://www.apple.com/) - Apple Reminders API

---

<div align="center">

**If this project helped you, please give us a ⭐ Star!**

</div>
