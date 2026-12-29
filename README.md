# yuki-sato-0402.github.io

> **Yuki Sato Portfolio - Music × Technology**  
> 音楽大学出身の視点と音響信号処理（DSP）・機械学習・プラグイン開発（C++ / JUCE / RNBO）の技術を融合させた、個人開発オーディオソフトウェアの就活用ポートフォリオサイトです。

🌐 **Live Website**: [https://yuki-sato-0402.github.io/](https://yuki-sato-0402.github.io/)

---

## 📌 サイトの構成と特徴

1. **日本語 / 英語のバイリンガル対応（Bilingual Switcher）**:
   - ヘッダー右上の `JP / EN` トグルにより、ページ全体を瞬時に言語切り替え可能。
   - プロジェクトの概要、実装のポイントや直面した課題、技術スタック、自己紹介まで全編の日英翻訳を完備。
   - 選択言語は `localStorage` に保持されます。

2. **クリーン＆カジュアルなUIデザイン**:
   - 雑貨店やアパレルブランドを思わせる、オフホワイト基調のミニマルで余白を意識したデザイン。
   - テック感を前面に出しすぎず、読みやすさと心地よさを重視したタイポグラフィとレイアウト。

3. **インタラクティブ技術タグフィルター**:
   - `[ All Projects ]` `[ ⭐️ Featured ]` `[ DSP ]` `[ JUCE(C++) ]` `[ Machine Learning ]` `[ Max Msp(RNBO) ]` `[ Python ]` `[ Hardware ]`
   - 各プロジェクトに付与された技術タグをクリックすることで、該当する作品をリアルタイムに絞り込み可能。

4. **Featured Projects (代表作4選)**:
   - [RNBO RP2350 Bridge](https://github.com/yuki-sato-0402/RNBO_RP2350_Bridge) — Max/MSP (RNBO / gen~) で構築したDSPパッチをC++エクスポートし、Raspberry Pi Pico 2 (RP2350) 実機上でそのままリアルタイム駆動するベアメタル音響基盤
   - [RNBO Sinusoidal Resynthesis](https://github.com/yuki-sato-0402/RNBO_SinusoidalResynthesis) — 入力音声の上位15ピークをリアルタイム追従し正弦波加算合成（N平均律スナップ / ノイズ実験デモあり）
   - [GANSynth for MIDI Synthesizer](https://github.com/yuki-sato-0402/GANSynth_for_MIDISynthesizer) — TensorFlowモデルをONNX変換し、Mel-to-Linear逆変換をハイブリッド実装したオンデマンド音響生成シンセ
   - [RAVE for MIDI Synthesizer](https://github.com/yuki-sato-0402/RAVE_for_MIDISynthesizer) — IRCAMのニューラル音響モデル「RAVE」を内蔵発振器で駆動し単体MIDI音源化（anira統合 / VST3 / AU）

5. **All Works (全17プロジェクト アーカイブ)**:
   - Trading Fours with LSTM（ジャズ即興4小節交代セッション）、88鍵Constant-Qフィルタバンク、Raspberry Pi Pico連携SysExコントローラー、フーリエ級数展開シンセ、変拍子メトリックモジュレーション入力ツール、非対称オーバードライブ、リングモジュレーター、シュレーダーリバーブ、CNNピッチ分類器など、多彩な17作品を網羅。

6. **インライン動画モーダル**:
   - 外部サイトへ離脱することなく、サイト内でYouTubeの動作デモや数理実装動画（FIRフィルタ、マクローリン展開）を直接視聴可能。

7. **Contact & Links**:
   - メール（`yuki.sato.2001@gmail.com`）、Linktree、GitHub Profileへのダイレクトリンクを設置。

---

## 📂 ディレクトリ構成

- `index.html` — セマンティックなHTMLマークアップと各セクション構造
- `style.css` — オフホワイト基調のクリーン・ライフスタイルUIスタイルシート
- `projects.js` — 全17プロジェクトのメタデータ（日本語 / 英語データ完全対応）
- `translations.js` — サイト全体の文言を管理する日英国際化辞書
- `script.js` — 言語切り替え、技術タグフィルター、YouTube動画モーダル等の動的制御
