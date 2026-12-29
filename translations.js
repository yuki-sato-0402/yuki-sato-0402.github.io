// Internationalization Dictionary (Japanese & English)
const translations = {
  ja: {
    page_title: "Yuki Sato | Portfolio - Music × Technology",
    meta_desc: "Yuki Sato の就活用ポートフォリオサイト。「音楽 × 技術」を一貫したテーマに、C++/JUCEによるVST3/AUプラグイン開発、音響信号処理(DSP)、RAVEやGANSynth等の深層学習音響合成モデルのリアルタイム実装を手掛けています。",
    nav_brand_badge: "Music × Tech",
    nav_featured: "Featured",
    nav_all: "All Projects",
    nav_skills: "Skills",
    nav_about: "About",
    nav_contact: "Contact",
    nav_github: "GitHub Profile",

    hero_title: 'Yuki Sato <span class="gradient-text">Portfolio</span>',
    hero_desc: 'これまで「音楽 × 技術」をテーマに、<strong>オーディオプラグイン</strong>、<strong>機械学習を応用したシステム</strong>、<strong>Raspberry Pi Picoを用いたDSPユニットやMIDIコントローラー</strong>などの個人開発を行ってきました。こちらのサイトでは、私がこれまでに開発してきたプロジェクトの概要や、技術的な強み・スキルセットをまとめています。',
    hero_meta_location: "Japan",
    hero_meta_stack: "JUCE(C++) / Max Msp(RNBO) / Python",
    hero_meta_projects: "17 Audio Projects (VST3 / AU / HW)",

    filter_label: "Filter by Technology",
    filter_all: "All Projects",
    filter_featured: "⭐️ Featured",

    featured_subtitle: "Core Achievements",
    featured_title: "Featured Projects",
    view_all_link: "View all {count} projects →",

    other_subtitle: "Archive &amp; Experiments",
    other_title: "All Works",
    other_total: "Total {count} Repositories",

    skills_subtitle: "Technical Competence",
    skills_title: "Skills &amp; Technology Stack",
    skills_lang_title: "Languages &amp; Frameworks",
    skills_dsp_title: "DSP &amp; Acoustics",
    skills_ml_title: "Machine Learning",
    skills_video_demo_title: "数理実装デモ (YouTube)",
    skills_video_demo_desc: "gen~環境でFIR filterやマクローリン展開を実装した様子を公開中",
    skills_btn_fir: "FIR filter 実装",
    skills_btn_maclaurin: "マクローリン展開 実装",
    skills_modal_fir: "gen~ FIR filter 実装",
    skills_modal_maclaurin: "gen~ マクローリン展開 実装",

    skills_languages_items: [
      "<strong>C++ (JUCE)</strong>: VST3 / AU / Standalone プラグイン開発",
      "<strong>Python</strong>: 機械学習モデル開発・データセット作成・音響信号前処理パイプライン",
      "<strong>ONNX (ONNX Runtime)</strong>: 学習済みモデルのC++ネイティブ推論統合",
      "<strong>anira</strong>: オーディオアプリケーション内でニューラルネットワーク推論を簡単かつ安全にリアルタイムに統合できるように設計された高性能ライブラリ（※RAVE for MIDI Synthesizerでのみ使用）",
      "<strong>Max/MSP (RNBO)</strong>: Max/MSPのgen~でDSP開発・音響デザインを行い、RNBOというアドオン機能を使ってC++エクスポートを行う"
    ],
    skills_dsp_items: [
      "<strong>スペクトル解析</strong>: FFTでは前後フレームの位相差から瞬時周波数を検出",
      "<strong>フィルタバンク</strong>: 定Q（Constant-Q）フィルタバンクを用いた鍵盤単位でのエネルギー検出",
      "<strong>音響合成</strong>: フーリエ級数展開を用いた、サイン波の集合による三角波や矩形波、ノコギリ波の再現／グラニュラー合成",
      "<strong>非線形音響</strong>: 信号の上昇・下降に応じてフィードバック係数を動的に変更する非対称歪み・Wavefolding",
      "<strong>空間音響</strong>: シュレーダー・リバーブ（並列コムフィルタ＋直列オールパスフィルタ）"
    ],
    skills_ml_items: [
      "<strong>RAVE (IRCAM)</strong>: VAE（変分オートエンコーダー）をベースとしたリアルタイム音響モデルのTorchScript推論",
      "<strong>GANSynth (Magenta)</strong>: GAN（敵対的生成ネットワーク）をベースとした音響合成モデルのONNX推論 &amp; Mel-to-Linear逆変換ハイブリッド実装",
      "<strong>LSTM</strong>: 音楽理論（和声度数）を条件付け情報として埋め込んだメロディ生成・DAW同期セッション",
      "<strong>CNN</strong>: 音声ピッチ検出・フレーム単位での88鍵音高クラス分類"
    ],

    about_subtitle: "Philosophy",
    about_title: "About Me",
    about_card_title: "音楽家としての感性と、理論を具現化する探究心",
    about_p1: "私はこれまで、一貫して<strong>「音楽の演奏・制作体験をテクノロジーでいかに拡張できるか」</strong>を探究し、15本以上の音響プロジェクトを個人開発してきました。",
    about_p2: "私自身、音楽大学で作曲やサウンドデザインを専門的に学んできたバックグラウンドがあり、根底にあるのは常に「表現者・音楽家としての視点」です。音楽は感性や直感が息づく芸術だからこそ、芸術サイドの感覚と、それを具現化するエンジニアサイドの視点の双方を理解し、両者の架け橋になれることを大切にしています。",
    about_p3: "ものづくりにおいては、単に既存のライブラリやツールをなぞるのではなく、<strong>「なぜこの数理モデルで音が変化するのか」という音響物理・信号処理（DSP）の根本原理を深く学び、それをどのようにオリジナルのシステムへ組み込むのか</strong>というプロセスを徹底して追求してきました。",
    about_p4: "音響数理や機械学習といった様々な理論を活用しながら、<strong>「自分らしい表現の幅を広げ、音楽的な課題に対して自分なりの答えを見出していくこと」</strong>を何よりも大切にしています。演奏者や制作者の直感に寄り添い、感性と技術が自然に調和するような心地よいものづくりに、今後も自分らしく向き合っていきたいと考えています。",

    contact_title: "Contact &amp; Links",
    contact_lead: "プロジェクトや技術についてのご質問、ご相談などはお気軽にメールまたは各種リンクよりご連絡ください。",
    contact_email: "yuki.sato.2001@gmail.com",
    contact_linktree: "Linktree",
    contact_github: "GitHub Profile",

    footer_github: "GitHub Profile",
    footer_featured: "Featured",
    footer_all: "All Works",
    footer_skills: "Skills",
    footer_about: "About",
    footer_contact: "Contact",
    footer_copy: "&copy; 2026 Yuki Sato. Hosted on GitHub Pages.",

    modal_title_default: "Demonstration Video",
    btn_github_repo: "GitHub Repo",
    btn_demo_video: "Demo Video",
    btn_download: "Download",
    btn_colab: "Colab",
    label_overview: "【概要】",
    label_why_special: "【実装のポイント &amp; 解決した課題】",
    label_tech_highlights: "Technical Highlights",
    no_featured_msg: "該当する代表作プロジェクトはありません。",
    show_all_btn: "すべてのプロジェクトを表示",
    no_other_msg: "該当するプロジェクトはありません",
    showing_featured_only: "代表作のみを表示しています"
  },
  en: {
    page_title: "Yuki Sato | Portfolio - Music × Technology",
    meta_desc: "Portfolio of Yuki Sato. Exploring the intersection of 'Music × Technology' through C++/JUCE audio plugin development, Digital Signal Processing (DSP), and real-time neural audio synthesis (RAVE, GANSynth).",
    nav_brand_badge: "Music × Tech",
    nav_featured: "Featured",
    nav_all: "All Projects",
    nav_skills: "Skills",
    nav_about: "About",
    nav_contact: "Contact",
    nav_github: "GitHub Profile",

    hero_title: 'Yuki Sato <span class="gradient-text">Portfolio</span>',
    hero_desc: 'Under the unifying theme of "Music × Technology", I have personally developed <strong>audio plugins</strong>, <strong>machine-learning-driven music systems</strong>, and <strong>hardware DSP units and MIDI controllers using Raspberry Pi Pico</strong>. This site highlights overviews of my projects, technical strengths, and core skill sets.',
    hero_meta_location: "Japan",
    hero_meta_stack: "JUCE(C++) / Max Msp(RNBO) / Python",
    hero_meta_projects: "17 Audio Projects (VST3 / AU / HW)",

    filter_label: "Filter by Technology",
    filter_all: "All Projects",
    filter_featured: "⭐️ Featured",

    featured_subtitle: "Core Achievements",
    featured_title: "Featured Projects",
    view_all_link: "View all {count} projects →",

    other_subtitle: "Archive &amp; Experiments",
    other_title: "All Works",
    other_total: "Total {count} Repositories",

    skills_subtitle: "Technical Competence",
    skills_title: "Skills &amp; Technology Stack",
    skills_lang_title: "Languages &amp; Frameworks",
    skills_dsp_title: "DSP &amp; Acoustics",
    skills_ml_title: "Machine Learning",
    skills_video_demo_title: "Math Prototyping Demos (YouTube)",
    skills_video_demo_desc: "Video demonstrations implementing FIR filters and Maclaurin expansions inside gen~",
    skills_btn_fir: "FIR Filter Implementation",
    skills_btn_maclaurin: "Maclaurin Series Implementation",
    skills_modal_fir: "gen~ FIR filter Implementation",
    skills_modal_maclaurin: "gen~ Maclaurin Series Implementation",

    skills_languages_items: [
      "<strong>C++ (JUCE)</strong>: VST3 / AU / Standalone audio plugin &amp; software development",
      "<strong>Python</strong>: ML model training, custom dataset creation, and acoustic DSP pipelines",
      "<strong>ONNX (ONNX Runtime)</strong>: Native C++ inference integration for trained neural models",
      "<strong>anira</strong>: High-performance C++ library for safe, real-time neural network inference in audio plugins (utilized in RAVE for MIDI Synthesizer)",
      "<strong>Max/MSP (RNBO)</strong>: Prototyping DSP and sound design in gen~, exported to optimized C++ via RNBO"
    ],
    skills_dsp_items: [
      "<strong>Spectral Analysis</strong>: Instantaneous frequency detection via phase difference across consecutive FFT frames",
      "<strong>Filterbanks</strong>: Constant-Q filterbank design for per-key energy detection across keyboard ranges",
      "<strong>Sound Synthesis</strong>: Fourier series additive reproduction of square, triangle, and sawtooth waves / granular synthesis",
      "<strong>Non-linear Acoustics</strong>: Asymmetric distortion and wavefolding that dynamically modifies feedback coefficients according to whether the signal is rising or falling",
      "<strong>Spatial Acoustics</strong>: Schroeder reverberators (parallel comb filters and cascaded all-pass networks)"
    ],
    skills_ml_items: [
      "<strong>RAVE (IRCAM)</strong>: Real-time neural audio inference using TorchScript VAE (Variational Autoencoder)",
      "<strong>GANSynth (Magenta)</strong>: Sound synthesis model based on GAN (Generative Adversarial Network) with ONNX runtime inference &amp; hybrid Mel-to-linear iFFT time-domain reconstruction",
      "<strong>LSTM</strong>: Conditioned melody generation using functional harmony degrees with real-time DAW synchronization",
      "<strong>CNN</strong>: Frame-wise pitch detection and classification across 88 keys (MIDI 21–108)"
    ],

    about_subtitle: "Philosophy",
    about_title: "About Me",
    about_card_title: "Musician's Sensibility &amp; Passion to Embody Theory",
    about_p1: "Throughout my work, I have consistently explored the question: <strong>'How can technology expand the expressive experience of musical performance and creation?'</strong> Driven by this passion, I have personally created over 15 audio and software projects.",
    about_p2: "Having formally studied music composition and sound design at a music university, my foundation is always anchored in the perspective of a musical artist. Because music is an art form driven by intuition and emotional nuance, I value understanding both the artistic sensibility and the engineering precision required to realize it—bridging the gap between musical imagination and technical implementation.",
    about_p3: "In software creation, I never settle for simply wrapping existing libraries. Instead, I thoroughly investigate the core physical and mathematical principles of Digital Signal Processing (DSP)—asking <strong>'Why does this mathematical model alter the sound in this specific way?'</strong>—and then architect original systems around those insights.",
    about_p4: "By leveraging mathematical acoustics and machine learning, what I value most is <strong>'expanding my own palette of expression and discovering personal solutions to musical challenges in my own way.'</strong> Staying close to the intuition of performers and creators, I want to continue pursuing thoughtful development where sensibility and technology harmonize naturally, staying true to my own creative voice.",

    contact_title: "Contact &amp; Links",
    contact_lead: "For inquiries, feedback, or collaboration regarding my projects and technology, please feel free to reach out via email or the links below.",
    contact_email: "yuki.sato.2001@gmail.com",
    contact_linktree: "Linktree",
    contact_github: "GitHub Profile",

    footer_github: "GitHub Profile",
    footer_featured: "Featured",
    footer_all: "All Works",
    footer_skills: "Skills",
    footer_about: "About",
    footer_contact: "Contact",
    footer_copy: "&copy; 2026 Yuki Sato. Hosted on GitHub Pages.",

    modal_title_default: "Demonstration Video",
    btn_github_repo: "GitHub Repo",
    btn_demo_video: "Demo Video",
    btn_download: "Download",
    btn_colab: "Colab",
    label_overview: "[Overview]",
    label_why_special: "[Key Implementation &amp; Challenges Solved]",
    label_tech_highlights: "Technical Highlights",
    no_featured_msg: "No featured projects match this filter.",
    show_all_btn: "Show all projects",
    no_other_msg: "No projects match this filter.",
    showing_featured_only: "Showing featured projects only"
  }
};
