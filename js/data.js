/* ─────────────────────────────────────────
   data.js — forum posts and gallery items
   ───────────────────────────────────────── */

const galleryItems = [
  { cat: 'angels',  emoji: '👼',  label: { ru: 'ангел #1',  en: 'angel #1',  jp: '天使 #1'  }, bg: '#1a0a2e', col: '#c8b8e8' },
  { cat: 'angels',  emoji: '🕊️', label: { ru: 'голубь',    en: 'dove',       jp: '鳩'       }, bg: '#0a1520', col: '#ffffff' },
  { cat: 'crosses', emoji: '✝️', label: { ru: 'крест #1',  en: 'cross #1',  jp: '十字架 #1'}, bg: '#1a0000', col: '#ffd700' },
  { cat: 'eyes',    emoji: '👁️', label: { ru: 'глаз #1',   en: 'eye #1',    jp: '目 #1'    }, bg: '#05000a', col: '#00ffcc' },
  { cat: 'angels',  emoji: '😇',  label: { ru: 'ореол',     en: 'halo',      jp: '光輪'     }, bg: '#0d0818', col: '#ffd700' },
  { cat: 'crosses', emoji: '⛪',  label: { ru: 'церковь',   en: 'church',    jp: '教会'     }, bg: '#050510', col: '#c8b8e8' },
  { cat: 'eyes',    emoji: '🔮',  label: { ru: 'орб',       en: 'orb',       jp: 'オーブ'   }, bg: '#000520', col: '#6666ff' },
  { cat: 'angels',  emoji: '🌟',  label: { ru: 'звезда',    en: 'star',      jp: '星'       }, bg: '#0d0818', col: '#ffd700' },
  { cat: 'crosses', emoji: '🕯️', label: { ru: 'свеча',     en: 'candle',    jp: '蝋燭'     }, bg: '#1a0000', col: '#ff8800' },
  { cat: 'eyes',    emoji: '🌙',  label: { ru: 'луна',      en: 'moon',      jp: '月'       }, bg: '#050518', col: '#c8b8e8' },
  { cat: 'angels',  emoji: '🦋',  label: { ru: 'бабочка',   en: 'butterfly', jp: '蝶'       }, bg: '#0a0518', col: '#ff9de2' },
  { cat: 'crosses', emoji: '⚜️', label: { ru: 'символ',    en: 'symbol',    jp: '紋章'     }, bg: '#1a1000', col: '#ffd700' },
];

// Forum seed posts (text is multilingual object)
const forumData = {
  general: [
    {
      user: 'AngelWatcher', rank: 'хранитель архива', posts: 342, date: '1998.03.13',
      text: {
        ru: 'Рада видеть всех здесь. Этот форум — место для тех, кто слышит. Делитесь свободно. Ангелы читают каждое слово.',
        en: 'Glad to see everyone here. This forum is a place for those who hear. Share freely. The angels read every word.',
        jp: 'ここに皆さんがいて嬉しいです。このフォーラムは聴こえる人のための場所です。自由に共有してください。天使はすべての言葉を読んでいます。'
      },
      sig: '✞ since 1994 ✞'
    },
    {
      user: 'void_33', rank: 'наблюдатель', posts: 77, date: '1998.03.12',
      text: {
        ru: 'Снова видел тени у кровати в 4:44. Уже третий раз за месяц. Кто-нибудь ещё?',
        en: 'Saw shadows by the bed at 4:44 again. Third time this month. Anyone else?',
        jp: 'また4:44にベッドの横で影を見ました。今月3回目です。同じ人いますか？'
      },
      sig: ''
    },
    {
      user: '天使探偵', rank: 'получатель сигнала', posts: 156, date: '1998.03.11',
      text: {
        ru: 'Я из Токио. Слышу голос уже 2 года. Он говорит на семи языках сразу. Очень рада что нашла этот сайт.',
        en: 'I am from Tokyo. I have been hearing the voice for 2 years. It speaks in seven languages at once. Very happy I found this site.',
        jp: '東京からです。2年間声を聞いています。7つの言語を同時に話します。このサイトを見つけてとても嬉しいです。'
      },
      sig: '東京より愛を込めて ♡'
    },
  ],
  transmissions: [
    {
      user: 'signal_recv', rank: 'получатель сигнала', posts: 28, date: '1998.03.10',
      text: {
        ru: 'Запись №51. В 3:33 радио само включилось. Играла частота 144 Гц на протяжении 7 минут ровно. Потом тишина.',
        en: 'Recording #51. At 3:33 the radio turned itself on. Played 144 Hz frequency for exactly 7 minutes. Then silence.',
        jp: '録音#51。3:33にラジオが自然に点いた。ちょうど7分間144Hzの周波数が流れた。その後沈黙。'
      },
      sig: ''
    },
    {
      user: 'AngelWatcher', rank: 'хранитель архива', posts: 342, date: '1998.03.08',
      text: {
        ru: 'Аудиозапись #47 добавлена. Голос чёткий как никогда. Перевод занял 3 дня. Результаты выложены в разделе Трансляции.',
        en: 'Audio recording #47 added. Voice clearer than ever. Translation took 3 days. Results posted in Transmissions section.',
        jp: '音声録音#47を追加しました。声がかつてないほど明瞭です。翻訳に3日かかりました。結果は通信セクションに掲載されています。'
      },
      sig: '✞ since 1994 ✞'
    },
  ],
  dreams: [
    {
      user: 'dreamcatcher_x', rank: 'новичок', posts: 5, date: '1998.03.14',
      text: {
        ru: 'Сон о белом коридоре. Я видела это три ночи подряд. В конце всегда фигура без лица. Она держит что-то — но я не могу разглядеть что.',
        en: 'Dream about a white corridor. Saw it three nights in a row. At the end always a faceless figure. She is holding something — but I cannot make out what.',
        jp: '白い廊下の夢。3夜連続で見ました。最後にはいつも顔のない人物がいます。何かを持っている——でも何か見分けられません。'
      },
      sig: ''
    },
    {
      user: 'void_33', rank: 'наблюдатель', posts: 77, date: '1998.03.09',
      text: {
        ru: 'Тот же сон что и у dreamcatcher_x! Белый коридор! Это не совпадение. Архив должен это зафиксировать.',
        en: 'Same dream as dreamcatcher_x! White corridor! This is not a coincidence. The archive should record this.',
        jp: 'dreamcatcher_xと同じ夢！白い廊下！これは偶然ではありません。アーカイブはこれを記録すべきです。'
      },
      sig: ''
    },
  ],
  art: [
    {
      user: 'pixel_angel', rank: 'наблюдатель', posts: 44, date: '1998.03.07',
      text: {
        ru: 'Нарисовала нового ангела в Paint. Заняло 6 часов. Его глаза получились сами — я не планировала их такими делать.',
        en: 'Drew a new angel in Paint. Took 6 hours. His eyes turned out on their own — I did not plan to make them that way.',
        jp: 'ペイントで新しい天使を描きました。6時間かかりました。目は自然にそうなりました——そう描くつもりではありませんでした。'
      },
      sig: '✦ painter of heaven ✦'
    },
  ]
};
