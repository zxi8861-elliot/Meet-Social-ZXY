# Meet Social ZXY · 需求与原型仓库

这里集中管理 Meet Social 的多个产品需求。每个需求拥有独立目录，文档、原型和相关素材放在一起；不同需求可以引用彼此，不需要合并为同一个应用。

## 需求目录

| 需求 | 内容 | 状态 |
| --- | --- | --- |
| [Creative OS 工作流工具](requirements/creative-os-tools/) | 将画布工作流封装成工具、使用与管理结果 | 交互原型与需求交接，待正式评审 |
| [Creative OS 画布资产库与生产引用](requirements/creative-os-asset-library/) | 素材分类、文件夹及品牌色／字体／Logo 的创作引用 | 交互原型与需求说明，待评审 |

## 今后如何添加需求

1. 在 `requirements/` 新建一个简短英文目录，例如 `requirements/campaign-dashboard/`。目录名用于稳定链接，中文标题写在 README 中。
2. 参考 [需求目录模板](templates/需求目录模板.md)，按需添加 `README.md`、`docs/`、`prototype/` 和 `assets/`。没有原型的需求不需要 `prototype/`。
3. 在上方表格增加入口。每项需求可有独立的技术栈、启动方法和版本；关联需求在各自 README 中互相链接。
4. 用 Git 提交变化，提交记录用于追溯修改。问题、建议和讨论可用 GitHub Issues，并在标题或标签中注明对应需求；需要时用分支或 Pull Request 做评审。

本仓库公开，任何人都可阅读。上传新内容前确认公司和素材所有者允许公开；凭据、真实客户数据、未获授权的素材和内部敏感信息不要放入公开仓库。
