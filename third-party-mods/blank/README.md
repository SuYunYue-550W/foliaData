# 空白 Blank

Folia / Folium 的「空白」歌词样式：不渲染任何歌词元素，只保留宿主的背景 / 视频层（净屏）。给只想看画面的人，也是样式列表的兜底项。

- 模组 id：`blank`
- 版本：1.0.2
- 作者：furry-maimai-fork（https://github.com/furry-maimai-fork）
- 权限：无。纯渲染端，不联网，不读写宿主数据。
- 入口：`client.mjs`；在 `folium.registries.visualizers` 注册歌词样式 `blank`。

## 安装

把仓库根目录（`mod.json` 所在目录）拖进 Folia 的模组面板安装。启用后，在 Folia 的歌词样式列表里选择「空白」。

## 来源与许可

本模组是 **Folia 社区版** 中「空白」歌词样式的移植，并改写成 Folium 模组入口：

| 来源 | 作者 / 维护者 | 许可证 | 地址 |
| --- | --- | --- | --- |
| Folia 社区版：React / TypeScript 实现（`src/components/visualizer/blank/VisualizerBlank.tsx`、`entry.tsx`） | Folia-CE 社区版贡献者；该部分提交作者为 maimai993 | AGPL-3.0 | https://github.com/Folia-CE/folia-sonnet |
| 本模组：Folium 歌词样式挂载 | furry-maimai-fork | AGPL-3.0 | https://github.com/furry-maimai-fork/blank |

本模组整体以 **GNU Affero General Public License v3.0** 发布，许可证全文见 [LICENSE](LICENSE)。原始版权归 Folia 社区版贡献者所有。

Folia 社区版中 `blank` 部分的提交作者为 `maimai993`，与本模组提交者为同一人；`mod.json` 的 `author` 因而使用提交账号 `furry-maimai-fork`，不再使用社区版项目名 `Folia-CE`。

## 说明

- 纯渲染端：没有 `main` 入口，不声明任何 permission、`embedOrigins` 或 `experimental`。
- 不依赖歌词数据、音频分析或 WebGL；挂载一个空壳，`hostLayers` 保留背景 / 视频层并关闭字幕。
- 代码结构：`client.mjs` 注册歌词样式与 `hostLayers`。
