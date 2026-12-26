# 叙场 · Inkstage

打开[叙事编辑器](https://limengfanqq.github.io/inkstage-demo/)，或直接走进一篇故事。每篇有四个结局，键盘上的 1 和 2 可以做选择。

| 短篇 | 开场 |
| --- | --- |
| [雾渡夜航](https://limengfanqq.github.io/inkstage-demo/?read=1&story=river) | 昨夜你在纸船底写了八个字，「别让明夜的我过江」。 |
| [日蚀电台](https://limengfanqq.github.io/inkstage-demo/?read=1&story=orbit) | 日蚀号已经失联三年。一顶头盔撞上了你的舷窗。 |
| [晴屿书店](https://limengfanqq.github.io/inkstage-demo/?read=1&story=book) | 橘猫叼来的借书卡，落款是明天。 |

![雾渡夜航原创场景](river.webp)

## 试试一次只改一个细节

选一条分支，再输入「角色名改为青色」。比较修改前后的剧情和状态数值，然后撤销。也可以在桌面切换 390 × 844 画幅，试填六位读数。

「导入 JSON」内有一份可编辑的故事设定。编辑器可根据关键词推荐界面，支持角色卡、带跳转的故事节点和白名单内的单字段修改。页面在浏览器本地处理作品，读者可以在刷新前导出样式与剧情数据。导出不含版本记录与阅读进度。

## 演示边界

插画、剧本和程序均以 AI 辅助创作。演示版使用预设插画与本机规则，不向外部模型发送故事，不提供实时插画生成。此仓库展示浏览器运行文件。

在[讨论区](https://github.com/limengfanqq/inkstage-demo/issues)反馈具体的界面、设备和复现步骤，也欢迎交流想做的互动场景。讨论内容公开，请勿提交未授权的剧本、联系方式、密钥或其他私密信息。

## 给开发者的本地检查器

[检查代码](check-story.mjs)和[测试用例](check-story.test.mjs)可以独立阅读与运行。下载仓库后，在 Node.js 18 或更新版本下试运行。命令不会联网。

```sh
node --test check-story.test.mjs
node check-story.mjs example.json
node check-story.mjs --json broken.json
```

示例从节点 0 开始，选项的 `to` 使用从 0 开始的数组下标。末班船里可以反复等信，也可以打开信封走到结局，所以检查会通过。故障样例中，节点 2 的第二个选项跳到并不存在的 9。节点 1 和 2 进得去却走不到结局，节点 4 从未被接入，因此共报告 4 处问题。可先将 9 改为 4，再复测。

返回码 0 表示检查通过，1 表示有待核对的分支，2 表示输入或调用错误。只检查显式跳转结构。含物品条件、概率和复杂数值门槛的路线需要另测。
