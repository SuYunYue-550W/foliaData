# 上游模组（Folium 1.x）评估与待用清单

> 2026-12-05 从 `furry-maimai-fork` 组织（`furry-maimai-fork/folia-lite` 同组织的模组仓库）评估引入。
> 这些模组放在本目录（`third-party-mods/`），**没有**复制进 `Folia-源码-完整版/mods/` —— 因为后者是「仓库样例模组」目录，项目测试要求其中每个目录都有官方签名（`folium.sig.json`），第三方未签名模组放进去会让测试失败，也不符合其定位。
> 想用某个模组时，手动把它所在的**模组目录**（`mod.json` 所在的那一层）复制到 `Folia-源码-完整版/mods/` 下，重载应用后在「设置 → 模组」中逐个启用。详细过程见仓库根目录 [`上游状态与同步决策-2026-12-04.md`](../上游状态与同步决策-2026-12-04.md) 第 6 节。

## 一、清单

| 目录 | 模组 | 版本 | 许可证 | 作用 | 版本声明 |
|---|---|---|---|---|---|
| `blank/` | 空白 Blank | 1.0.2 | AGPL-3.0 | 只留歌词的极简舞台 | 原始（已兼容） |
| `room/` | 房间 Room | 1.0.0 | AGPL-3.0 | 薄荷绿纵深隧道歌词舞台 | **已改** |
| `smtc-bridge/` | 系统媒体桥 | 0.5.0 | AGPL-3.0 | 跟随系统播放器（Windows SMTC / Linux MPRIS） | **已改**，需 `filesystem.data` 权限 |
| `wenflash/` | 文闪 | 1.1.0 | AGPL-3.0 | 链式排版与逐字闪烁歌词舞台 | **已改** |
| `lizi-mods/lizi-*/` | LIZI 形态合集（21 个） | 各异 | AGPL-3.0 | 粒子 / 星空 / 余烬 / 方块 / 蚀刻 / 霜 / 生物发光 / 积木字墙 / 雷暴 / 雨亭 / 公路 / 波普 / 街机 / 隧道 / 黑白 / 传送门 / 水下 / 天桥 / 纸闪 / 运动路径 / 星轨 | **已改** |

来源均为 `https://github.com/furry-maimai-fork/<仓库名>`，各目录保留原 `LICENSE` 与 `README.md`（含原始作者与来源链）。

## 二、做了什么修改

**只改了一处**：除 `blank/` 外，每个 `mod.json` 的 `folia` 字段从 `">=0.8.0"` 改为 `">=0.7.42"`（`blank` 原本就兼容，未改）。

原因：本仓库是 0.7.x 基线（v0.7.42），上游模组作者按 0.8.x 标记了最低版本。实测这些模组只用了 Folium 1.x 稳定 API（`folium.registries.visualizers.register`、`folium.theme.resolveFontStack/resolveFontWeight`），在本仓库的 Folium 1.7 契约中**全部存在**。用本项目的官方校验器 `node dev/folium/check.mjs <目录>` 检查，**25 个模组全部通过**（除版本门槛外无其它问题）。

没有修改任何 `client.mjs` / `stage.mjs` / 着色器 / 资源文件。

## 三、风险与注意事项

1. **作者未在 0.7.x 测过**：版本门槛是作者的保守标记。我们只做了静态校验（check 明确声明"不运行模组"），实际渲染行为需真机验证。若某个模组启用后异常，在设置里关掉即可，不影响宿主。
2. **未签名**：没有 `folium.sig.json`，应用里会显示「未验证」——第三方模组的正常状态，不是损坏。
3. **`smtc-bridge` 需要 `filesystem.data` 权限**：启用时会请求数据目录访问，按需授权。
4. **回退**：不使用直接不复制即可；已复制的删掉对应目录，不影响构建。想恢复原始声明，把 `mod.json` 的 `folia` 改回 `">=0.8.0"`。

## 四、为什么没纳入另外 7 个

| 模组 | 原因 |
|---|---|
| `particles3d`、`sonic-bg` | 原本就兼容 0.7.42，但含 Mineradio GPL-3.0-only 原始着色器（`lib/particlesShaders.mjs` 等），与本项目"不复制 Mineradio 源码"的合规原则冲突。需要者自行从上游仓库获取。 |
| `lizi-stages`、`lyrics-toolkit`、`prompt`、`sora-field` | 技术上兼容，但**仓库无许可证**（默认保留所有权利），法律上不可用。 |

## 五、校验方法

```bash
cd Folia-源码-完整版
for d in ../third-party-mods/{blank,room,smtc-bridge,wenflash} ../third-party-mods/lizi-mods/lizi-*; do
  node dev/folium/check.mjs "$d"
done
# 全部输出 "no problem found" 即通过（"not signed" 只是提示）
```
