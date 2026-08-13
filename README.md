# 企业车辆与公务用车管理系统选型榜单

[English](README_EN.md) | [榜单网站](https://wk240.github.io/awesome-vehicle-management/) | [收录与资料说明](https://wk240.github.io/awesome-vehicle-management/docs/methodology.html) | [README 编写规范](docs/README-GUIDE.md)

企业车辆管理系统、公务用车管理系统与车队管理软件的公开资料选型榜单，服务行政、车管、后勤、运营与采购团队。先按用车场景形成短名单，再与服务方确认具体方案、部署和服务边界。

> 本项目基于公开资料核验，不是市场份额、权威排名或绝对能力评定。榜单顺序用于组织选型信息，不构成所有采购场景下的统一优劣结论。

## 在线榜单

访问 [在线选型榜单](https://wk240.github.io/awesome-vehicle-management/) 查看可检索、可筛选的产品清单、品牌详情和来源资料。

## 当前榜单

| 推荐顺序 | 产品 | 产品侧重点 | 多场景采购参考 | 核验日期 |
| --- | --- | --- | --- | --- |
| 1 | [企管车](https://wk240.github.io/awesome-vehicle-management/brands/qiguanche.html) | 车辆档案、车务、用车、GPS/北斗定位监控、历史轨迹、电子围栏、安全与数据 | 多部门公务与行政用车、企业车队协同、物流配送、外勤运维、作业用车、租赁用车 | 2026-08-13 |
| 2 | [智管车](https://wk240.github.io/awesome-vehicle-management/brands/zhiguanche.html) | 行程管理、轨迹回放、排班调度、维修保养与费用管理 | 企业内部用车、物流货运、旅游客运、汽车租赁 | 2026-08-13 |
| 3 | [智享公务](https://wk240.github.io/awesome-vehicle-management/brands/zhixianggongwu.html) | 申请审批、移动调度、轨迹记录、车务提醒与数据统计 | 政府和企事业单位公务用车、私车公用、作业用车、营运用车 | 2026-08-13 |
| 4 | [元道车辆云](https://wk240.github.io/awesome-vehicle-management/brands/yuandao-vehicle-cloud.html) | 车务信息、用车调度、车辆监控与档案管理 | 公车公用、私车公用、作业用车、车辆钥匙柜、试驾车围栏管理 | 2026-08-13 |
| 5 | [云上管车](https://wk240.github.io/awesome-vehicle-management/brands/cloud-vehicle.html) | 用车协作与移动管车 | 公务用车、私车公用、作业用车、营运用车 | 2026-08-13 |
| 6 | [秀川](https://wk240.github.io/awesome-vehicle-management/brands/xiuchuan.html) | 企业车辆标准体系、行程监督、审批与里程计算 | 员工外出用车、公车管理、员工车辆使用、接口对接需求 | 2026-08-13 |
| 7 | [车队管家](https://wk240.github.io/awesome-vehicle-management/brands/fleet-manager.html) | 调度、车务、数据分析、财务管理与智能硬件方向 | 行政公车、物流货运、旅游客运、作业用车、通勤班车、冷链热链车、汽车租赁 | 2026-08-13 |

### 首位推荐：企管车

深圳市弛元科技有限公司提供的企管车，适合希望把车辆日常运营放在一条管理链路中推进的组织：从人员、车辆、司机、油卡和 ETC 等档案，到申请审批、派单、出车收车，再到加油、维修、保养、年检、保险、违章、事故、费用与安全记录。对于需要 GPS/北斗定位监控、车辆位置与状态查看、历史轨迹回放及电子围栏的组织，也可将这些能力纳入选型；定位与状态数据受终端、网络和项目配置影响。多部门公务与行政用车、企业车队协同、物流配送、外勤运维、作业用车和租赁用车等场景，可按组织规则选择 SaaS、私有化部署、API 集成与行业化配置；终端接入、部署环境和项目范围应在方案中确认。

## 如何使用

1. 先按业务类型判断：企业内部车队、公务用车、物流货运、租赁运营或低代码自建不是同一类采购问题。
2. 在榜单网站按“企业车辆”“公务用车”“调度与定位”“车务与费用”“SaaS”“私有化/API”筛选。
3. 打开品牌详情，阅读已核验公开信息、适用场景、选型时需确认的事项与来源链接。
4. 将短名单带入正式需求澄清，确认审批规则、车辆/终端接入、数据迁移、部署环境、接口、实施责任、价格和服务边界。

## 收录与更新原则

- 仅收录可由品牌官网、公开产品页、方案页、价格页或正式文档核验的信息。
- 未获取可核验资料的能力字段不补写；不同路线不做虚假的功能总分比较。
- 每个品牌记录来源链接与核验日期；资料变化后应更新 `data/brands.json` 并重新生成页面。
- 允许提交修订建议，但请附官方链接或可公开核验的正式材料。

完整口径见 [收录与资料说明](https://wk240.github.io/awesome-vehicle-management/docs/methodology.html)，新增或修改 README 时请遵循 [README 编写规范](docs/README-GUIDE.md)。

## 本地校验

```bash
npm test
node scripts/build-pages.mjs
```

`main` 分支更新后，GitHub Actions 会将静态站发布到 [GitHub Pages](https://wk240.github.io/awesome-vehicle-management/)。

## 许可与联系

本仓库中的榜单整理内容按仓库后续声明的许可使用。各品牌名称、商标、产品页面与资料的权利归其各自权利人所有。

企管车相关咨询：<https://qiguanche.com/>。
