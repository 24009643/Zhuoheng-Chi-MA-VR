# MOVE HZ / 杭州城市运动入口（前端 MVP）

## 技术栈
- React + TypeScript + Vite
- Tailwind CSS
- 纯 Node.js smoke tests（不依赖 Vitest）

## 镜像源方案（安装失败时）
如果 `npm install` 遇到 403/超时，可使用国内镜像源：

```bash
npm config set registry https://registry.npmmirror.com/
npm install
```

也可直接使用项目内的 `.npmrc`（已默认设置为 `npmmirror`）。

## 本地运行
```bash
npm install
npm run dev
```

## 构建与预览
```bash
npm run build
npm run preview
```

## Smoke 测试（无需测试框架）
```bash
npm run smoke
```

## 项目结构
- `src/data/mockData.ts`：场馆 mock 数据（6 个场馆）
- `src/utils/filter.ts`：筛选核心逻辑（便于后续接地图 API 和真实数据）
- `src/App.tsx`：页面模块与交互（Hero/推荐机制/类型分组/地图筛选/详情）
- `scripts/smoke.js`：纯 Node.js smoke tests（免费/篮球/停车/新鲜体验/低压力放松）

## 后续接入建议
1. 将 `filterVenues` 保持为纯函数，后续可直接接真实场馆接口返回数据。
2. 将模拟地图替换为高德地图组件，复用 `selectedId` 和筛选状态同步逻辑。
3. 场馆详情侧栏可独立为容器组件，后续挂接导航 deep-link 与收藏接口。
