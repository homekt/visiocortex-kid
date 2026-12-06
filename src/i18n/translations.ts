import type { AgeLevel, GameCategory, GameId, GameMeta, Language, ThemeMode } from '../core/types';

export const GAME_LIST: GameMeta[] = [
  {
    id: 'trace-path',
    category: 'visuomotor',
    accentColor: '#10B981',
    bgTint: 'bg-emerald-50 border-emerald-200',
    stickerEmoji: '🐾',
    theoryTagZh: 'Beery VMI · 連續路徑',
    theoryTagEn: 'Beery VMI · Path Control',
  },
  {
    id: 'cloud-wipe',
    category: 'visuomotor',
    accentColor: '#38BDF8',
    bgTint: 'bg-sky-50 border-sky-200',
    stickerEmoji: '☁️',
    theoryTagZh: 'GCompris · 掃描擦除',
    theoryTagEn: 'GCompris · Wipe & Discover',
  },
  {
    id: 'catch-fruit',
    category: 'visuomotor',
    accentColor: '#F59E0B',
    bgTint: 'bg-amber-50 border-amber-200',
    stickerEmoji: '🧺',
    theoryTagZh: 'PDMS-2 · 動態接物',
    theoryTagEn: 'PDMS-2 · Dynamic Catch',
  },
  {
    id: 'shadow-match',
    category: 'perception',
    accentColor: '#8B5CF6',
    bgTint: 'bg-violet-50 border-violet-200',
    stickerEmoji: '🧩',
    theoryTagZh: 'Frostig · 形狀恆常',
    theoryTagEn: 'Frostig · Form Constancy',
  },
  {
    id: 'peekaboo-bush',
    category: 'perception',
    accentColor: '#22C55E',
    bgTint: 'bg-lime-50 border-lime-200',
    stickerEmoji: '🌿',
    theoryTagZh: 'Frostig · 主題背景區辨',
    theoryTagEn: 'Frostig · Figure-Ground',
  },
  {
    id: 'block-builder',
    category: 'perception',
    accentColor: '#F97316',
    bgTint: 'bg-orange-50 border-orange-200',
    stickerEmoji: '🧱',
    theoryTagZh: 'Beery VMI · 空間建構',
    theoryTagEn: 'Beery VMI · Spatial Copy',
  },
  {
    id: 'sort-basket',
    category: 'executive',
    accentColor: '#06B6D4',
    bgTint: 'bg-cyan-50 border-cyan-200',
    stickerEmoji: '🎨',
    theoryTagZh: 'Diamond EF · 認知彈性',
    theoryTagEn: 'Diamond EF · Flexibility',
  },
  {
    id: 'flip-memory',
    category: 'executive',
    accentColor: '#EC4899',
    bgTint: 'bg-pink-50 border-pink-200',
    stickerEmoji: '🍀',
    theoryTagZh: '空間工作記憶 · 配對',
    theoryTagEn: 'Spatial Working Memory',
  },
  {
    id: 'pattern-train',
    category: 'executive',
    accentColor: '#6366F1',
    bgTint: 'bg-indigo-50 border-indigo-200',
    stickerEmoji: '🚂',
    theoryTagZh: 'Piaget · 序列規律推理',
    theoryTagEn: 'Piaget · Pattern Sequence',
  },
];

export interface GameText {
  title: string;
  subtitle: string;
  parentTip: string;
  cognitiveFocus: string;
  theoryPurpose: string;
}

export interface Translations {
  appName: string;
  appTagline: string;
  parentModeBadge: string;
  theoryBanner: string;
  disclaimer: string;
  ageLabels: Record<AgeLevel, string>;
  categories: Record<GameCategory, string>;
  categorySubtitles: Record<GameCategory, string>;
  starsLabel: string;
  stickersTitle: string;
  noStickersYet: string;
  backHome: string;
  playAgain: string;
  greatJob: string;
  earnedStars: string;
  parentTipLabel: string;
  theoryPurposeLabel: string;
  soundOn: string;
  soundOff: string;
  themeLabels: Record<ThemeMode, string>;
  games: Record<GameId, GameText>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  'zh-TW': {
    appName: 'VisioCortex Kid',
    appTagline: '3～5 歲原生視覺動作統整（VMI）與親子認知遊戲屋',
    parentModeBadge: '專為觸控拖曳設計 · 無文字視覺引導 · 每次 5～10 分鐘',
    theoryBanner: '依據 Beery VMI、Frostig 視知覺、Diamond 執行功能與蒙特梭利錯誤控制原則打造',
    disclaimer:
      '本應用為純教育性質之親子互動遊戲，100% 本機離線運作、零追蹤、無廣告，非醫療器材亦不具臨床診斷或治療用途。',
    ageLabels: {
      1: '3 歲 · 萌芽探索',
      2: '4 歲 · 快樂進階',
      3: '5 歲 · 小小挑戰',
    },
    categories: {
      visuomotor: '✋ 手眼路徑與精細動作',
      perception: '👀 視覺知覺與空間建構',
      executive: '🧠 幼兒執行功能與序列記憶',
    },
    categorySubtitles: {
      visuomotor: '透過手指拖曳、描線、擦拭與接物，培養眼睛引導手部的連續控制力',
      perception: '透過影子配對、局部搜尋與積木複製，建立形狀恆常與空間關係',
      executive: '透過具體物品分類、翻牌配對與規律接龍，練習認知彈性與工作記憶',
    },
    starsLabel: '我的小星星',
    stickersTitle: '貼紙收集冊',
    noStickersYet: '完成遊戲就能收集可愛貼紙喔！',
    backHome: '回首頁',
    playAgain: '再玩一次',
    greatJob: '太棒了！過關囉！',
    earnedStars: '獲得了小星星與專屬貼紙：',
    parentTipLabel: '家長陪玩小撇步',
    theoryPurposeLabel: '訓練原理與目的',
    soundOn: '音效開',
    soundOff: '靜音',
    themeLabels: {
      light: '☀️ 明亮',
      eyecare: '🌿 護眼',
      dark: '🌙 深色',
    },
    games: {
      'trace-path': {
        title: '畫路送小動物回家',
        subtitle: '用手指沿著發光小路，慢慢把小動物帶到終點',
        parentTip: '鼓勵孩子眼睛先看前方彎道再移動手指，不用求快，穩穩走完比速度更重要！',
        cognitiveFocus: '連續手眼協調 · 前庭視覺追蹤 · 筆畫控制前備',
        theoryPurpose: '依據 Beery VMI（視覺動作統整）與 Frostig 眼手協調理論：3～5 歲是手部小肌肉與視覺預測同步發展的關鍵期。透過「連續沿軌拖曳」取代單純點擊，訓練眼睛提前掃描前方路徑並引導手指穩定跟隨，為未來運筆畫圖與書寫打下基礎。',
      },
      'cloud-wipe': {
        title: '雲朵擦擦看',
        subtitle: '動動手指把雲朵擦乾淨，看看誰躲在後面！',
        parentTip: '引導孩子用手掌或手指做「左右／畫圓」擦拭動作，露出局部時可以猜猜看是誰。',
        cognitiveFocus: '腕指範圍控制 · 視覺完形 · 探索動機',
        theoryPurpose: '參考開源教育套件 GCompris 的探索擦除範式與 Frostig 視覺完形（Visual Closure）：幼兒需要透過大範圍來回塗抹控制腕指肌群，並在圖像僅露出局部時於腦中補全整體輪廓，培養空間掃描與整體辨識力。',
      },
      'catch-fruit': {
        title: '接住掉落的小果實',
        subtitle: '左右滑動小籃子，只接指定的香甜水果',
        parentTip: '陪孩子一起注意上方剛出現的目標水果，遇到小石頭或樹葉時提醒他「閃開喔」！',
        cognitiveFocus: '動態視覺追蹤 · 手眼同步 · 選擇性反應抑制',
        theoryPurpose: '結合 PDMS-2 動態視動整合與幼兒反應抑制：物體由上往下移動時，孩子必須即時預判落點並水平調整手部位置，同時抑制「什麼都想接」的衝動、避開干擾物，訓練手眼同步與選擇性專注。',
      },
      'shadow-match': {
        title: '影子配對屋',
        subtitle: '把彩色小動物拖進一模一樣的黑色影子裡',
        parentTip: '5 歲模式影子會旋轉或縮放喔！可引導孩子觀察「長長的耳朵」或「圓圓的尾巴」來配對。',
        cognitiveFocus: '形狀恆常性 · 精準拖放 · 錯誤自我修正',
        theoryPurpose: '依據 Frostig 形狀恆常性（Form Constancy）與蒙特梭利「錯誤控制（Control of Error）」原則：孩子需忽略顏色細節、單純從輪廓與旋轉角度辨識相同物件；放錯時溫柔彈回不扣分，讓孩子透過觀察自行修正。',
      },
      'peekaboo-bush': {
        title: '草叢躲貓貓',
        subtitle: '小動物躲在草叢後面露出一點點，拉開草叢找到牠！',
        parentTip: '先讓孩子觀察露出的耳朵或顏色線索，再動手把草叢往旁撥開，建立主題背景區辨力。',
        cognitiveFocus: '主題背景區辨（Figure-Ground）· 局部推論',
        theoryPurpose: '依據 Frostig 主題背景區辨（Figure-Ground）理論：在充滿遮蔽與干擾的環境中，專注鎖定露出來的局部特徵（耳朵、色彩），再透過「撥開草叢」的具體動作驗證推論，強化視覺搜尋與抗干擾能力。',
      },
      'block-builder': {
        title: '小小積木建築師',
        subtitle: '看看左邊的示範造型，把積木拖到右邊拼出來',
        parentTip: '引導孩子確認「哪一塊在上面、哪一塊在旁邊」，這是空間建構與幾何概念的基礎！',
        cognitiveFocus: '空間關係複製 · 視動整合 · 計畫能力',
        theoryPurpose: '依據 Beery VMI 空間關係複製原理：孩子需在「左邊範本」與「右邊建構區」之間來回切換視線，理解上下左右相對位置與顏色對應，並按步驟完成拼組，培養空間工作記憶與幾何建構能力。',
      },
      'sort-basket': {
        title: '顏色形狀分類籃',
        subtitle: '把散落的寶貝拖進正確的分類籃子裡',
        parentTip: '5 歲模式中途會切換分類規則（先分顏色→改分形狀），陪孩子一起注意籃子圖示變化！',
        cognitiveFocus: '分類邏輯 · 認知彈性（規則切換）· 抑制慣性',
        theoryPurpose: '參考 Diamond (2013) 幼兒執行功能中的「認知彈性（Cognitive Flexibility）」研究（源自維度變換分類任務）：3～4 歲練習按單一特徵分類；5 歲加入中途「規則切換」，訓練孩子放下原本慣性、依新規則重新分類的大腦轉換力。',
      },
      'flip-memory': {
        title: '翻翻記憶草地',
        subtitle: '翻開幸運草，幫一樣的小動物找到好朋友',
        parentTip: '翻開第一張時陪孩子說出「小貓在左上角」，把空間位置和圖像連結起來！',
        cognitiveFocus: '空間工作記憶 · 視覺配對 · 輪流專注',
        theoryPurpose: '訓練具體「空間工作記憶（Spatial Working Memory）」：不同於成人抽象的連續記憶測驗，翻牌配對讓孩子把「看到誰」與「在哪個位置」綁定在一起，並在短暫記憶中提取配對。',
      },
      'pattern-train': {
        title: '點心火車排排隊',
        subtitle: '看看車廂的排列規律，把正確的下一節拖上車！',
        parentTip: '跟孩子一起唸出節奏：「蘋果、香蕉、蘋果、下一個是…？」讓規律變成好玩的節拍。',
        cognitiveFocus: '序列規律推理 · 工作記憶更新 · 因果回饋',
        theoryPurpose: '依據 Piaget 前運思期序列推理與數學前備概念：從 ABAB 交替節奏進階到 AAB／AABB 結構，讓孩子透過視覺與口語節拍找出規律並預測下一項，拖曳接上車廂後的鳴笛動畫也能強化因果學習動機。',
      },
    },
  },
  en: {
    appName: 'VisioCortex Kid',
    appTagline: 'Native Visual-Motor Integration (VMI) & Cognitive Play (Ages 3–5)',
    parentModeBadge: 'Touch-Drag Native · Zero-Reading Visual Cues · 5–10 Min Play',
    theoryBanner: 'Grounded in Beery VMI, Frostig Visual Perception, Diamond EF & Montessori Control of Error',
    disclaimer:
      'Purely educational parent-child interactive play. 100% offline local-first, zero tracking, ad-free. Not a medical device and not intended for clinical diagnosis or treatment.',
    ageLabels: {
      1: 'Age 3 · Gentle Starter',
      2: 'Age 4 · Explorer',
      3: 'Age 5 · Challenger',
    },
    categories: {
      visuomotor: '✋ Visuomotor & Fine Motor Control',
      perception: '👀 Visual Perception & Spatial Building',
      executive: '🧠 Early Executive Function & Memory',
    },
    categorySubtitles: {
      visuomotor: 'Drag, trace, wipe, and catch to build continuous eye-guided hand control',
      perception: 'Match shadows, spot hidden figures, and copy block structures',
      executive: 'Sort by changing rules, flip spatial pairs, and complete rhythmic train patterns',
    },
    starsLabel: 'My Stars',
    stickersTitle: 'Sticker Album',
    noStickersYet: 'Finish a game to collect cute stickers!',
    backHome: 'Home',
    playAgain: 'Play Again',
    greatJob: 'Awesome! You did it!',
    earnedStars: 'You earned stars and a new sticker:',
    parentTipLabel: 'Parent Co-Play Tip',
    theoryPurposeLabel: 'Principle & Purpose',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    themeLabels: {
      light: '☀️ Light',
      eyecare: '🌿 Eye-Care',
      dark: '🌙 Dark',
    },
    games: {
      'trace-path': {
        title: 'Trace the Path Home',
        subtitle: 'Slide your finger steadily along the glowing trail to guide the pet home',
        parentTip: 'Encourage looking ahead at the curves before moving the finger — steady control beats speed!',
        cognitiveFocus: 'Continuous VMI · Pre-writing Path Control',
        theoryPurpose: 'Grounded in Beery VMI & Frostig Eye-Motor Coordination: ages 3–5 are critical for syncing visual prediction with fine finger control. Continuous path tracing builds steady pre-writing motor planning instead of simple tapping.',
      },
      'cloud-wipe': {
        title: 'Cloud Wipe & Peek',
        subtitle: 'Rub away the fluffy clouds to discover who is hiding underneath!',
        parentTip: 'Let your child wipe back and forth or in circles, guessing who it is as parts appear.',
        cognitiveFocus: 'Sweep Motor Control · Visual Closure',
        theoryPurpose: 'Inspired by GCompris wipe-discovery & Frostig Visual Closure: broad sweeping motions strengthen wrist-finger range control while recognizing partially revealed animals trains mental contour completion.',
      },
      'catch-fruit': {
        title: 'Basket Fruit Catcher',
        subtitle: 'Slide the basket left and right to catch only the target fruit',
        parentTip: 'Watch the falling fruit together and remind them to dodge pebbles or leaves!',
        cognitiveFocus: 'Dynamic Tracking · Selective Inhibition',
        theoryPurpose: 'Combines PDMS-2 dynamic visuomotor tracking with impulse inhibition: children predict falling trajectories in real time while resisting the urge to catch distractors.',
      },
      'shadow-match': {
        title: 'Shadow Match House',
        subtitle: 'Drag each colorful friend into its matching dark shadow',
        parentTip: 'At Age 5, shadows may rotate or scale! Point out ear shapes or tails to help match.',
        cognitiveFocus: 'Form Constancy · Control of Error',
        theoryPurpose: 'Based on Frostig Form Constancy & Montessori Control of Error: children identify objects purely by silhouette and rotation invariant shape, self-correcting gently when a mismatch bounces back.',
      },
      'peekaboo-bush': {
        title: 'Peekaboo Bush',
        subtitle: 'Spot the hidden ears or tail and pull the right bush aside!',
        parentTip: 'Ask what clues are peeking out before pulling the bush aside to build figure-ground skills.',
        cognitiveFocus: 'Figure-Ground Discrimination · Part-Whole Cues',
        theoryPurpose: 'Grounded in Frostig Figure-Ground Discrimination: trains children to isolate partial visual cues (ears, colors) against overlapping backgrounds and verify hypotheses by sliding the bush aside.',
      },
      'block-builder': {
        title: 'Little Block Builder',
        subtitle: 'Copy the model on the left by dragging blocks into the grid',
        parentTip: 'Talk about "on top" and "next to" as your child places each block.',
        cognitiveFocus: 'Spatial Relations · Constructional VMI',
        theoryPurpose: 'Based on Beery VMI Spatial Relations: shifting gaze between the model and build grid strengthens spatial working memory, relative position awareness, and step-by-step construction.',
      },
      'sort-basket': {
        title: 'Color & Shape Sorter',
        subtitle: 'Drag each item into the matching basket',
        parentTip: 'At Age 5, the sorting rule switches midway from color to shape — watch the basket icons!',
        cognitiveFocus: 'Categorization · Cognitive Flexibility',
        theoryPurpose: 'Inspired by Diamond (2013) Executive Function research on Cognitive Flexibility: younger kids sort by one concrete rule, while Age 5 practices mid-game rule switching to build mental adaptability.',
      },
      'flip-memory': {
        title: 'Clover Flip Memory',
        subtitle: 'Flip the clovers to reunite matching animal friends',
        parentTip: 'Say the spot aloud when flipping ("Kitty is top-left!") to link image and space.',
        cognitiveFocus: 'Spatial Working Memory · Visual Matching',
        theoryPurpose: 'Trains concrete Spatial Working Memory: children bind "who" and "where" together on the clover grid, strengthening short-term visuospatial recall through playful matching.',
      },
      'pattern-train': {
        title: 'Snack Pattern Train',
        subtitle: 'Spot the rhythm and drag the next car onto the train!',
        parentTip: 'Chant the pattern aloud ("Apple, Banana, Apple...") so the sequence feels like music.',
        cognitiveFocus: 'Sequential Reasoning · Working Memory',
        theoryPurpose: 'Grounded in Piaget preoperational sequential reasoning: progressing from ABAB to AAB/AABB rhythms helps children detect visual-auditory patterns and predict what comes next.',
      },
    },
  },
};
