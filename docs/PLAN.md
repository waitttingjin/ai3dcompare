# AI 3D Compare 九十天执行计划

域名：`ai3dcompare.com`  
站点语言：英文  
首发工具：Meshy AI、Tripo AI  
后续扩展：Rodin、Luma 及其他重计算 AI 3D 生成器  
托管：Cloudflare Pages 静态站点（`dist/`）

## 定位

做重计算 AI 3D 生成器的**真实成本与上手对比**，而不是泛泛的功能清单。

核心承诺：

- 把网格、贴图、绑定、API 美元价拆开算，避免只看“生成一次多少积分”。
- 所有页面和计算器读取同一份核验快照：`data/pricing-snapshot.json`。
- 每页标注 `Last verified` 日期；价格变动先改快照，再改文案。
- 联盟链接可配置，结论跟成本走，不跟佣金走。

首发覆盖：

- Meshy 7.5 网页端积分、套餐与免费绑定。
- Tripo H3.1 / H3.5 工作室积分与 API 美元价。

## MVP 页面

内容页（先做对比与定价，计算器放在首页）：

1. `/` 首页：英雄区、AI 3D 模型成本计算器、核验对照表、指南入口
2. `/meshy-ai-pricing` Meshy 定价与真实积分成本
3. `/tripo-ai-pricing` Tripo 套餐、积分与 API 价格
4. `/meshy-vs-tripo` Meshy vs Tripo 成本、贴图、绑定与工作流结论

合规页：

5. `/about`
6. `/contact`（`hello@ai3dcompare.com`）
7. `/privacy`
8. `/affiliate-disclosure`

上线后按每周 2 页扩展，目标在 90 天内把“8 页 MVP + 合规页”扩成可检索的工具对比库。扩展页优先写：积分怎么花、绑定成本、API vs 网页端、免费档限制、团队席位。

## 变现与中国大陆回款路径

联盟项目：

- **Tripo AI（Impact）**：最高首月 60% + 随后 11 个月 20%。
- **Meshy**：连续 12 个月 20%。必须在 Meshy 联盟后台确认 PayPal / 实际打款方式后再把回款写进现金流预期。

回款链路：

1. Impact / Meshy 联盟后台产生佣金
2. 结算到 **Payoneer 美国收款账户（ACH）**
3. 再从 Payoneer 提现人民币到中国银行卡

税务：需要提交 **W-8BEN**。未完成税务表之前，不把联盟收入计入可提现预期。

站点披露：所有联盟按钮使用 `rel="sponsored noopener"`，并在 `/affiliate-disclosure` 说明佣金关系。

## 九十天时间线

### 第 1 周：MVP 上线

- 完成 8 个页面、计算器、`sitemap.xml`、`robots.txt`
- Cloudflare Pages 绑定 `ai3dcompare.com`
- 核验 Meshy / Tripo 价格快照
- 联盟链接先用可配置占位，拿到追踪链后只改 `src/config/affiliates.ts`

### 第 2 周：收录与收款基础设施

- Google Search Console、Bing Webmaster Tools 验证并提交 sitemap
- 开通 Payoneer，提交 W-8BEN，确认美国 ACH 收款账户
- 申请 Impact（Tripo）并确认 Meshy 打款方式
- 检查移动端计算器、对照表、联盟按钮

### 第 3–12 周：每周 2 页扩张

- 每周固定发布 2 个新页面
- 优先补：Meshy 积分消耗、Tripo API 成本、绑定/贴图工作流、免费档限制
- 有核验数据后再写 Rodin、Luma 单页，不提前编价格
- 每页继续使用同一快照与 Last verified 徽章

### 第 90 天：止损 / 加码检查

同时看四件事：

1. 收录与核心词展示（Meshy pricing、Tripo pricing、Meshy vs Tripo）
2. 自然点击与计算器使用
3. 联盟点击、试用、已批准佣金
4. 内容产能是否还能稳定每周 2 页

若收录弱、无点击、联盟未接通：收缩到维护已有 8 页，停止扩工具。  
若核心页有展示且佣金路径跑通：加码 Rodin / Luma 与工作流成本页。

## 每周新 SaaS 联盟发现 SOP

每周固定做一次，控制在可重复的检查清单：

1. 列出本周新出现或明显更新的 AI 3D / 重计算生成工具（新品、模型大版本、定价改版）。
2. 查官网定价页、积分表、API 文档，只记录能核对的数字。
3. 查是否有公开联盟：Impact、官方 affiliate、PartnerStack 或其他可结算网络。
4. 记录佣金结构、Cookie 周期、结算货币、是否支持 Payoneer / ACH。
5. 判断是否符合本站定位：重计算、按积分或美元计价、创作者会反复比价。
6. 能核验且有联盟或强搜索需求：排进下周 2 页名额。
7. 不能核验：只记观察名单，不写价格页。
8. 把结果补进内部清单：工具名、核验日期、联盟状态、下一动作。

禁止事项：

- 不编造价格、积分或佣金。
- 不在未核验时写“最便宜”“无限生成”这类结论。
- 不把网页端免费项和 API 收费项混成同一个数字。
