import type { AgeLevel, GameId, GameMeta, Language } from '../core/types';

export const GAME_LIST: GameMeta[] = [
  { id: 'animal-hunt', category: 'spatial', accentColor: '#FF8A5B', bgTint: 'bg-orange-50 border-orange-200', stickerEmoji: '🦁' },
  { id: 'bubble-chase', category: 'spatial', accentColor: '#38BDF8', bgTint: 'bg-sky-50 border-sky-200', stickerEmoji: '🫧' },
  { id: 'path-home', category: 'spatial', accentColor: '#34D399', bgTint: 'bg-emerald-50 border-emerald-200', stickerEmoji: '🐾' },
  { id: 'day-night', category: 'attention', accentColor: '#A78BFA', bgTint: 'bg-violet-50 border-violet-200', stickerEmoji: '🌙' },
  { id: 'fish-direction', category: 'attention', accentColor: '#06B6D4', bgTint: 'bg-cyan-50 border-cyan-200', stickerEmoji: '🐠' },
  { id: 'snack-match', category: 'attention', accentColor: '#F59E0B', bgTint: 'bg-amber-50 border-amber-200', stickerEmoji: '🍓' },
  { id: 'memory-train', category: 'memory', accentColor: '#EC4899', bgTint: 'bg-pink-50 border-pink-200', stickerEmoji: '🚂' },
  { id: 'singing-lily', category: 'memory', accentColor: '#10B981', bgTint: 'bg-teal-50 border-teal-200', stickerEmoji: '🐸' },
  { id: 'story-train', category: 'memory', accentColor: '#6366F1', bgTint: 'bg-indigo-50 border-indigo-200', stickerEmoji: '📖' },
];

export interface GameText {
  title: string;
  subtitle: string;
  parentTip: string;
  cognitiveFocus: string;
}

export interface Translations {
  appName: string;
  appTagline: string;
  parentModeBadge: string;
  disclaimer: string;
  ageLabels: Record<AgeLevel, string>;
  categories: {
    spatial: string;
    attention: string;
    memory: string;
  };
  starsLabel: string;
  stickersTitle: string;
  noStickersYet: string;
  backHome: string;
  playAgain: string;
  greatJob: string;
  earnedStars: string;
  parentTipLabel: string;
  soundOn: string;
  soundOff: string;
  games: Record<GameId, GameText>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  'zh-TW': {
    appName: 'VisioCortex Kid',
    appTagline: '3～5 歲親子認知與手眼協調遊戲屋',
    parentModeBadge: '建議家長陪同共玩 · 每次 5～10 分鐘',
    disclaimer: '本應用為純教育性質之親子互動遊戲，100% 本機離線運作、零追蹤、無廣告，非醫療器材亦不具臨床診斷或治療用途。',
    ageLabels: {
      1: '3 歲 · 萌芽探索',
      2: '4 歲 · 快樂進階',
      3: '5 歲 · 小小挑戰',
    },
    categories: {
      spatial: '空間與視覺搜尋',
      attention: '專注與反應控制',
      memory: '記憶與故事序列',
    },
    starsLabel: '我的小星星',
    stickersTitle: '貼紙收集冊',
    noStickersYet: '完成遊戲就能收集可愛貼紙喔！',
    backHome: '回首頁',
    playAgain: '再玩一次',
    greatJob: '太棒了！過關囉！',
    earnedStars: '獲得了小星星與專屬貼紙：',
    parentTipLabel: '家長陪玩小撇步',
    soundOn: '音效開',
    soundOff: '靜音',
    games: {
      'animal-hunt': {
        title: '動物尋寶大冒險',
        subtitle: '找找看指定的小動物或水果在哪裡',
        parentTip: '引導孩子「從左到右、從上到下」一排排看，找到後大聲唸出名字再點下去！',
        cognitiveFocus: '視覺掃視 · 圖形辨識 · 精準點擊',
      },
      'bubble-chase': {
        title: '泡泡追追樂',
        subtitle: '盯緊發光的目標泡泡，不要跟丟囉',
        parentTip: '泡泡移動時可以陪孩子一起喊：「小熊往這邊跑囉！」，訓練眼睛追視與點擊配合。',
        cognitiveFocus: '動態視覺追蹤 · 持續性注意力',
      },
      'path-home': {
        title: '小動物回家連連看',
        subtitle: '照順序點點或連線，送小動物回家',
        parentTip: '先一起用手指比劃路線，再讓孩子照順序點 1、2、3（或交替配對）完成路徑。',
        cognitiveFocus: '序列邏輯 · 規則切換 · 手眼路徑控制',
      },
      'day-night': {
        title: '白天與黑夜反轉',
        subtitle: '看到太陽點月亮，看到月亮點太陽！',
        parentTip: '孩子一開始常會憑直覺點錯而大笑，家長可用輕鬆語氣提示：「太陽出來要找月亮喔！」',
        cognitiveFocus: '抑制控制 · 反應轉換',
      },
      'fish-direction': {
        title: '小魚游向哪裡',
        subtitle: '只看中間戴皇冠的小魚往哪邊游',
        parentTip: '幫孩子把注意力放在中間的小魚隊長，提醒他：「旁邊調皮的小魚不要管牠喔！」',
        cognitiveFocus: '選擇性注意力 · 抗干擾 · 左右方向感',
      },
      'snack-match': {
        title: '動物點心配對師',
        subtitle: '看上面的菜單，送正確的點心給動物',
        parentTip: '引導孩子「先看動物 → 往上看菜單 → 再點點心」，建立視動對應能力。',
        cognitiveFocus: '視覺工作記憶 · 圖像符號轉換',
      },
      'memory-train': {
        title: '記憶火車叮咚響',
        subtitle: '跟剛剛那一節車廂一樣就按叮咚！',
        parentTip: '每次車廂出現時一起大聲唸出來（例如：「小貓！」），這樣更容易記住上一個是什麼。',
        cognitiveFocus: '短期工作記憶更新 · 聽視覺核對',
      },
      'singing-lily': {
        title: '會唱歌的發光荷葉',
        subtitle: '小青蛙跳過哪幾片荷葉？照順序點出來',
        parentTip: '陪孩子一起邊看邊唸顏色順序（例如：「先跳綠色，再跳黃色」），錯了可以點重播再看一次。',
        cognitiveFocus: '空間工作記憶 · 順序模仿',
      },
      'story-train': {
        title: '故事小火車翻翻看',
        subtitle: '專心看小火車載來的圖畫故事並回答問題',
        parentTip: '看完故事後，可以問問孩子「剛才小熊去做了什麼？」，延伸親子口語表達。',
        cognitiveFocus: '序列資訊整合 · 圖文理解與專注',
      },
    },
  },
  en: {
    appName: 'VisioCortex Kid',
    appTagline: 'Parent-Child Cognitive & Hand-Eye Playroom (Ages 3–5)',
    parentModeBadge: 'Co-play with Parents · 5–10 mins per session',
    disclaimer: 'Purely educational parent-child play. 100% offline local storage, zero tracking, zero ads. Not a medical device and not for diagnosis or treatment.',
    ageLabels: {
      1: 'Age 3 · Gentle Start',
      2: 'Age 4 · Explorer',
      3: 'Age 5 · Challenger',
    },
    categories: {
      spatial: 'Spatial & Visual Search',
      attention: 'Attention & Self-Control',
      memory: 'Memory & Story Sequence',
    },
    starsLabel: 'My Stars',
    stickersTitle: 'Sticker Album',
    noStickersYet: 'Finish a game to collect cute stickers!',
    backHome: 'Home',
    playAgain: 'Play Again',
    greatJob: 'Awesome Job!',
    earnedStars: 'You earned stars and a sticker:',
    parentTipLabel: 'Parent Co-Play Tip',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    games: {
      'animal-hunt': {
        title: 'Animal Treasure Hunt',
        subtitle: 'Find the matching animal or fruit on the board',
        parentTip: 'Guide your child to scan row by row from left to right and say the name aloud before tapping!',
        cognitiveFocus: 'Visual Scanning · Recognition · Tap Accuracy',
      },
      'bubble-chase': {
        title: 'Bubble Chase',
        subtitle: 'Keep your eyes on the glowing target bubble',
        parentTip: 'Follow the moving bubble together aloud to practice smooth eye tracking and hand-eye timing.',
        cognitiveFocus: 'Dynamic Tracking · Sustained Attention',
      },
      'path-home': {
        title: 'Path Home Connect',
        subtitle: 'Tap the stepping stones in order to get home',
        parentTip: 'Trace the path with a finger together first, then tap 1, 2, 3 (or alternating icons) in order.',
        cognitiveFocus: 'Sequencing · Rule Switching · Path Control',
      },
      'day-night': {
        title: 'Day & Night Flip',
        subtitle: 'See the Sun? Tap Moon! See the Moon? Tap Sun!',
        parentTip: 'Kids often giggle when they tap the opposite by habit—keep it playful and encouraging!',
        cognitiveFocus: 'Inhibitory Control · Cognitive Flexibility',
      },
      'fish-direction': {
        title: 'Which Way Little Fish?',
        subtitle: 'Watch only the crowned fish in the middle',
        parentTip: 'Remind your child to focus only on the middle captain fish and ignore the playful side fish.',
        cognitiveFocus: 'Selective Attention · Left/Right Direction',
      },
      'snack-match': {
        title: 'Animal Snack Chef',
        subtitle: 'Check the menu above and serve the right snack',
        parentTip: 'Help your child look at the animal, glance up at the menu, then tap the matching treat.',
        cognitiveFocus: 'Visual Working Memory · Symbol Matching',
      },
      'memory-train': {
        title: 'Memory Train Ding-Dong',
        subtitle: 'Ring the bell if this car matches the previous one!',
        parentTip: 'Say each train car item aloud together so your child can easily compare with the one right before.',
        cognitiveFocus: '1-Back Working Memory · Audio-Visual Check',
      },
      'singing-lily': {
        title: 'Singing Lily Pads',
        subtitle: 'Repeat the glowing lily pad sequence in order',
        parentTip: 'Say the colors aloud as they light up. Use Replay anytime for a stress-free second look!',
        cognitiveFocus: 'Spatial Working Memory · Sequence Imitation',
      },
      'story-train': {
        title: 'Story Train Flipbook',
        subtitle: 'Watch the picture story cards and answer a question',
        parentTip: 'After the story, ask your child to retell what happened in their own words!',
        cognitiveFocus: 'Sequence Integration · Story Comprehension',
      },
    },
  },
};
