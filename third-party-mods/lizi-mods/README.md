<p align="center">
  <img src="assets/hero.jpg" alt="Folia × LIZI：21 个歌词形态，全部搬进 Folia" width="100%">
</p>

# Folia × LIZI 形态搬运（21 个独立模组）

把 [LIZI / liziair](https://github.com/woshi32s/liziair) 的 21 个可视化形态搬成 Folia 的 Folium 歌词样式。每个形态是一个**独立模组**，可以单独启用、单独卸载。

原版形态的 HTML/JS 原样放在每个模组的 `stage.mjs` 里，`client.mjs` 用 `sandbox="allow-scripts"` 的 iframe 挂载它，再把 Folia 的歌词时钟、逐行歌词、音频频段和低音起拍通过原版的 `init / tick / beat / live` 消息喂进去。

| 形态 | 模组 | 背景 |
| --- | --- | --- |
| 001 粒子歌词 | `lizi-001-particles` | 去黑底（screen 叠加） |
| 002 星际歌词 | `lizi-002-starfield` | 去黑底 |
| 010 余烬 | `lizi-010-embers` | 去黑底 |
| 031 CSS 立方体 | `lizi-031-cube` | 去黑底 |
| 067 电蚀刻痕 | `lizi-067-etch` | 去黑底 |
| 083 霜花结晶 | `lizi-083-frost` | 去黑底 |
| 099 生物荧光 | `lizi-099-bioluma` | 去黑底 |
| 510 积木字墙 | `lizi-510-blockwall` | 去黑底 |
| 542 雷暴云砧 | `lizi-542-thunderhead` | 去黑底（整幅场景） |
| 552 烟雨江南 | `lizi-552-rainpavilion` | 去黑底（整幅场景） |
| 559 落日公路 | `lizi-559-highway` | 保留场景背景 |
| 561 波普网点 | `lizi-561-popart` | 去黑底（整幅场景） |
| 563 体素街机 | `lizi-563-arcade` | 保留场景背景 |
| 582 隧道远光 | `lizi-582-tunnel` | 去黑底（整幅场景） |
| 604 黑色电影 | `lizi-604-noir` | 去黑底（整幅场景） |
| 614 非欧传送门 | `lizi-614-portal` | 去黑底（整幅场景） |
| 617 水底教室 | `lizi-617-underwater` | 去黑底（整幅场景） |
| 621 末日高架 | `lizi-621-overpass` | 去黑底（整幅场景） |
| 628 纸页快闪（优化版） | `lizi-628-paperflash` | 自带纸张背景 |
| 629 运动路径 | `lizi-629-motionpath` | 去黑底 |
| 631 星轨跟拍 | `lizi-631-startrack` | 去黑底 |

预览图都是形态在 LIZI 里实际运行的截图（1280×720），直接取每个目录下的 `preview.jpg`。

## 预览

每个形态的预览图就是对应模组目录里的 `preview.jpg`（1280×720，形态实际运行截图）。

<table>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-001-particles"><img src="lizi-001-particles/preview.jpg" width="360" alt="001 粒子歌词"></a><br>
      <sub><b>001 粒子歌词</b><br><code>lizi-001-particles</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-002-starfield"><img src="lizi-002-starfield/preview.jpg" width="360" alt="002 星际歌词"></a><br>
      <sub><b>002 星际歌词</b><br><code>lizi-002-starfield</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-010-embers"><img src="lizi-010-embers/preview.jpg" width="360" alt="010 余烬"></a><br>
      <sub><b>010 余烬</b><br><code>lizi-010-embers</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-031-cube"><img src="lizi-031-cube/preview.jpg" width="360" alt="031 CSS 立方体"></a><br>
      <sub><b>031 CSS 立方体</b><br><code>lizi-031-cube</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-067-etch"><img src="lizi-067-etch/preview.jpg" width="360" alt="067 电蚀刻痕"></a><br>
      <sub><b>067 电蚀刻痕</b><br><code>lizi-067-etch</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-083-frost"><img src="lizi-083-frost/preview.jpg" width="360" alt="083 霜花结晶"></a><br>
      <sub><b>083 霜花结晶</b><br><code>lizi-083-frost</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-099-bioluma"><img src="lizi-099-bioluma/preview.jpg" width="360" alt="099 生物荧光"></a><br>
      <sub><b>099 生物荧光</b><br><code>lizi-099-bioluma</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-510-blockwall"><img src="lizi-510-blockwall/preview.jpg" width="360" alt="510 积木字墙"></a><br>
      <sub><b>510 积木字墙</b><br><code>lizi-510-blockwall</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-542-thunderhead"><img src="lizi-542-thunderhead/preview.jpg" width="360" alt="542 雷暴云砧"></a><br>
      <sub><b>542 雷暴云砧</b><br><code>lizi-542-thunderhead</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-552-rainpavilion"><img src="lizi-552-rainpavilion/preview.jpg" width="360" alt="552 烟雨江南"></a><br>
      <sub><b>552 烟雨江南</b><br><code>lizi-552-rainpavilion</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-559-highway"><img src="lizi-559-highway/preview.jpg" width="360" alt="559 落日公路"></a><br>
      <sub><b>559 落日公路</b><br><code>lizi-559-highway</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-561-popart"><img src="lizi-561-popart/preview.jpg" width="360" alt="561 波普网点"></a><br>
      <sub><b>561 波普网点</b><br><code>lizi-561-popart</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-563-arcade"><img src="lizi-563-arcade/preview.jpg" width="360" alt="563 体素街机"></a><br>
      <sub><b>563 体素街机</b><br><code>lizi-563-arcade</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-582-tunnel"><img src="lizi-582-tunnel/preview.jpg" width="360" alt="582 隧道远光"></a><br>
      <sub><b>582 隧道远光</b><br><code>lizi-582-tunnel</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-604-noir"><img src="lizi-604-noir/preview.jpg" width="360" alt="604 黑色电影"></a><br>
      <sub><b>604 黑色电影</b><br><code>lizi-604-noir</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-614-portal"><img src="lizi-614-portal/preview.jpg" width="360" alt="614 非欧传送门"></a><br>
      <sub><b>614 非欧传送门</b><br><code>lizi-614-portal</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-617-underwater"><img src="lizi-617-underwater/preview.jpg" width="360" alt="617 水底教室"></a><br>
      <sub><b>617 水底教室</b><br><code>lizi-617-underwater</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-621-overpass"><img src="lizi-621-overpass/preview.jpg" width="360" alt="621 末日高架"></a><br>
      <sub><b>621 末日高架</b><br><code>lizi-621-overpass</code></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <a href="lizi-628-paperflash"><img src="lizi-628-paperflash/preview.jpg" width="360" alt="628 纸页快闪（优化版）"></a><br>
      <sub><b>628 纸页快闪（优化版）</b><br><code>lizi-628-paperflash</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-629-motionpath"><img src="lizi-629-motionpath/preview.jpg" width="360" alt="629 运动路径"></a><br>
      <sub><b>629 运动路径</b><br><code>lizi-629-motionpath</code></sub>
    </td>
    <td align="center" width="33%">
      <a href="lizi-631-startrack"><img src="lizi-631-startrack/preview.jpg" width="360" alt="631 星轨跟拍"></a><br>
      <sub><b>631 星轨跟拍</b><br><code>lizi-631-startrack</code></sub>
    </td>
  </tr>
</table>

## 安装

1. 把模组文件夹（每个 `lizi-*` 目录，`mod.json` 所在的那一层）整个放进 Folia 的用户模组目录 `mods/`：
   - Windows：`%APPDATA%\Folia\mods\`（或 `%APPDATA%\folia\mods\`）
2. 在 Folia 里「设置 → 模组 → 重载」，逐个启用并在确认窗口确认。
3. 播放页 → 歌词样式 / 歌词动画 → 选对应形态名。

每个模组只有两个设置：不透明度、强调色（强调色会重新发一次 `init`）。

## 628 纸页快闪（优化版）

原版内部固定 1440×900、DPR 最高 2，每帧做虚化 / 运动模糊 / 胶片 / 颗粒，实测约 1fps。这个版本：

- DPR 固定 1、关闭虚化/运动模糊/颗粒、页数 5→2；
- 保留原版正文报纸排版，中心词只比正文大约 18%，四周保留正文；
- 背景正文每 0.2 秒随机更换约一半，中心词那一行不动；
- 1280×720 实测约 38fps。

## 许可

桥接代码以 **GNU Affero General Public License v3.0** 发布（各目录 `LICENSE`）。

> **上游授权**：LIZI 作者（woshi32s）已在 QQ 群（1132061192）明确同意：可以把 LIZI 形态做成 Folia 的插件/模组并在 GitHub 公开，**标注来源即可**；并已同意上架 Folia 官方模组市场。原版形态代码来自 https://github.com/woshi32s/liziair 。
>
> LIZI 仓库本身没有 LICENSE 文件（`package.json` 写的是 MIT，README 又写仅限个人学习/非营利）。本仓库按作者本次授权公开：每个模组保留来源与作者标注，可以提交到官方市场；桥接代码仍以 AGPL-3.0 发布。

Copyright (C) 2026 furry-maimai-fork。
