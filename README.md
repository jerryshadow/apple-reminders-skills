# Apple Reminders Skill for OpenClaw

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/apple-reminders-skills?style=flat-square)
![GitHub forks](https://img.shields.io/github/forks/apple-reminders-skills?style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/apple-reminders-skills?style=flat-square)
![License](https://img.shields.io/github/license/apple-reminders-skills?style=flat-square)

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

- 📋 **Category Management** - Support for custom reminder lists (Work, Life, Gaming, Personal, etc.)
- ✅ **Task Management** - Create, complete, and delete reminders
- 🔍 **Smart Filtering** - Filter by list and date
- 📊 **Statistics View** - View reminder counts by category
- 🇨🇳 **Chinese Support** - Native Chinese list names and content

---

## 🚀 Quick Start

### Prerequisites

- macOS
- [remindctl](https://github.com/steipete/remindctl) - Install via Homebrew: `brew install steipete/tap/remindctl`
- Apple Reminders permission access

### Installation

```bash
# Clone this repository
git clone https://github.com/apple-reminders-skills/apple-reminders-skills.git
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
reminders list --list Personal
reminders list --list Work
reminders list --list Gaming
reminders list --list Family

# List pending only
reminders list --pending

# List today's reminders
reminders list --today
```

### Create Reminders

```bash
# Quick create (defaults to Personal list)
reminders add "Buy groceries"

# Specify list
reminders add "Buy milk" --list Personal
reminders add "Submit report" --list Work
reminders add "Complete quest" --list Gaming
reminders add "Family dinner" --list Family

# Specify date
reminders add "Team meeting" --list Work --due tomorrow
reminders add "Pay bills" --list Personal --due 2024-12-01

# Advanced create
reminders add "Buy milk and bread" --list Personal --due "today 5pm"
```

### Complete Reminders

```bash
# Complete single reminder
reminders complete 1

# Batch complete
reminders complete 1 2 3

# Complete all in a list
reminders complete --list Personal --all
```

### Delete Reminders

```bash
# Delete reminder
reminders delete 1

# Force delete (no confirmation)
reminders delete 1 --force

# Clean all completed in a list
reminders clean --list Personal
```

### Statistics

```bash
# View statistics
reminders stats

# Output example:
# 📊 Statistics
# Personal: 5 (3 pending)
# Work: 8 (4 pending)
# Gaming: 12 (12 pending)
# Family: 3 (2 pending)
```

---

## 📂 List Categories

| List Name | Purpose | Examples |
|-----------|---------|----------|
| **Reminders** | Uncategorized | Miscellaneous |
| **Work** | Professional | Project deadlines, meetings |
| **Gaming** | Gaming | Game tasks, events |
| **Family** | Family | Dinners, activities |
| **Personal** | Daily life | Groceries, cooking, chores |

### Aliases Supported

| Category | Aliases |
|----------|---------|
| Personal | life, living, daily, personal |
| Work | work, professional, company |
| Gaming | game, gaming, games |
| Family | family, home, couples |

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
