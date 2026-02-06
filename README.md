# Odoo 19 开发技能库 (Odoo 19 Development Skills)

Odoo 19 开发权威指南与资源库。本项目旨在汇集构建高质量企业级 Odoo 应用所需的最佳实践、规范文档及代码模板。

## 📚 核心指南 (Key Resources)

详细开发规范请查阅 [SKILL.md](./SKILL.md)，核心内容概览：

*   **环境与基础**:
    *   Python 3.10+ & PostgreSQL 14+
    *   [标准模块结构](./SKILL.md#12-项目结构-standard-structure)与文件组织
*   **后端开发 (Python)**:
    *   ORM 最佳实践 (避免直接 SQL, 批量操作)
    *   新版 API 装饰器 (`@api.model`, `@api.depends`)
*   **前端开发 (OWL 2.0)**:
    *   基于 Class 的组件化开发
    *   常用 Hooks (`useState`, `useService`, `onWillStart`)
    *   [组件示例](./templates/owl_component.js)
*   **视图与报表**:
    *   XML 视图命名规范
    *   QWeb 报表生成 (PDF)
*   **自动化测试**:
    *   `TransactionCase` 测试用例编写

## 📂 快速上手模板 (Templates)

`templates/` 目录提供了标准化的代码片段，可直接复用于新模块开发：

| 文件名 | 用途描述 | 关键技术点 |
| :--- | :--- | :--- |
| [`manifest.py`](./templates/manifest.py) | 模块声明文件 | 依赖定义, 资源加载 |
| [`model.py`](./templates/model.py) | 业务模型定义 | `models.Model`, 字段定义, 装饰器 |
| [`owl_component.js`](./templates/owl_component.js) | OWL 前端组件逻辑 | `Component`, `useState`, `registry` |
| [`owl_component.xml`](./templates/owl_component.xml) | OWL 组件模板 | `t-name`, `t-if`, `t-foreach`, CSS类名规范 |
| [`view_form.xml`](./templates/view_form.xml) | Form 表单视图 | `<header>`, `<sheet>`, `<notebook>` |
| [`view_tree.xml`](./templates/view_tree.xml) | Tree 列表视图 | 字段定义, 装饰器 |
| [`view_search.xml`](./templates/view_search.xml) | Search 搜索视图 | `<field>`, `<filter>`, `<group>` |
| [`view_kanban.xml`](./templates/view_kanban.xml) | Kanban 看板视图 | 卡片结构, 模板定义 |
| [`report.xml`](./templates/report.xml) | 打印报表定义 | `ir.actions.report`, QWeb 模板 |

## 💡 开发原则 (Principles)

我们在开发过程中遵循以下核心原则：

1.  **简洁驱动 (KISS)**: 拒绝过度设计，崇尚高效可维护。
2.  **事实为本**: 代码编写基于项目现状，严禁幻觉。
3.  **遵循规范**: 严格遵守 Odoo 19 编码标准与命名约定。

## 🚀 如何使用

1.  **阅读指南**: 在开始开发前，仔细阅读 `SKILL.md` 了解最新规范。
2.  **复制模板**: 根据需求复制 `templates/` 下的对应文件到你的模块目录。
3.  **修改适配**: 替换模板中的占位符（如 `my_module`, `my.model`）特征字符串为实际名称。

---
*Happy Odoo Coding!*
