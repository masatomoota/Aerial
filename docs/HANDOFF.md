## 2026-12-14　Apple Aerial / tvOS 27.3

- Videos の種類選択と情報エディターに同梱データの全種類を表示する。TV & Movies は Ted Lasso、Foundation、Prehistoric Planet: Ice Age の3本。従来の Longji Rice Terraces は Apple の現行分類に合わせて landscape に変更。
- 全158本の内訳は landscape 82、cityscape 30、space 22、underwater 21、tv_movies 3。新3本には AVC がなく、H.264 指定時は 1080p HEVC を使う。
- Node.js のテスト 3 件成功。画面処理を模した試験でジャンル追加・解除と既存の選択保持も確認。Windows 実機での再生・配布パッケージの検証は未実施。今回は PR のみで、マージと実機配備は保留。
- [ドラフト PR #2](https://github.com/masatomoota/aerial-windows-time-offset-unofficial/pull/2) に反映。追加検証は Windows で既存プロファイルを読み、TV & Movies の選択・解除、HEVC 再生、再起動後の選択保持を確認する。
