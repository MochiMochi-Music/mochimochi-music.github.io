// サウンド集（楽器だけの曲）。SUNO の曲ページへのリンクと、MP3 がある曲はこのページで再生（2026-12-06：MML を作る時に DL した MP3 を置く）
//   title : 曲名   genre : ジャンル（カードに出る）   time : 長さ
//   cat   : 絞り込みの分類（celtic / wa / epic / nordic / etc）
//   suno  : SUNO の曲ID（https://suno.com/song/<ID>）   cover : images/sounds/ の絵（IDの先頭8文字）
//   mp3   : このページで再生する MP3（music/sounds/ の中。SUNO のIDの先頭8文字.mp3）。無い曲は「SUNO で聴く」だけ
//   mml   : マビノギモバイルの合奏MMLのページ（mml/<キー>.html。make_site_mml.py で書き出す）
//   suno が無い曲は「SUNO で聴く」を出さない（絵は cover、無ければアイコン）
// 曲を足すときは、下に1行足して、絵を images/sounds/ に入れます（絵がなければアイコンが出ます）
window.SOUND_CATS = [
  { id: "all",    name: "すべて" },
  { id: "xmas",   name: "クリスマス" },
  { id: "celtic", name: "ケルト" },
  { id: "wa",     name: "和風" },
  { id: "epic",   name: "オーケストラ・決戦" },
  { id: "nordic", name: "北欧・しずか" },
  { id: "etc",    name: "いろいろ" }
];
window.SOUNDS = [
  { title: "MochiMochi's X'mas Cafe",   genre: "クリスマス・カフェジャズ",   time: "2:53", cat: "xmas", cover: "images/sounds/xcafe.jpg",  mp3: "music/sounds/xcafe.mp3", mml: "mml/xcafe.html" },
  { title: "MochiMochi's X'mas Bar",    genre: "クリスマス・ラウンジジャズ", time: "3:32", cat: "xmas", cover: "images/sounds/xbar.jpg",   mp3: "music/sounds/xbar.mp3", mml: "mml/xbar.html" },
  { title: "MochiMochi's X'mas Party",  genre: "クリスマス・ダンスポップ",   time: "2:22", cat: "xmas", cover: "images/sounds/xparty.jpg", mp3: "music/sounds/xparty.mp3", mml: "mml/xparty.html" },
  { title: "MochiMochi's X'mas Night",  genre: "クリスマス・真夜中のワルツ", time: "2:55", cat: "xmas", cover: "images/sounds/xnight.jpg", mp3: "music/sounds/xnight.mp3", mml: "mml/xnight.html" },
  { title: "風見鶏のダンス",            genre: "ケルトのダンス",         time: "2:46", cat: "celtic", cover: "images/sounds/kaze.jpg", mp3: "music/sounds/kaze.mp3", mml: "mml/kaze.html" },
  { title: "扉の前の誓い",              genre: "ケルト・決戦の前",       time: "2:38", cat: "celtic", cover: "images/sounds/tobira.jpg", mp3: "music/sounds/tobira.mp3", mml: "mml/tobira.html" },
  { title: "Highland Blade Reel",       genre: "ケルトの戦いのリール",   time: "2:57", cat: "celtic", suno: "0bfc2bc7-ad95-434a-b5e2-c3e137e6ae0d", mp3: "music/sounds/0bfc2bc7.mp3" },
  { title: "The Final Charge",          genre: "ケルトの戦いのリール",   time: "1:01", cat: "celtic", suno: "80ea2852-0e1a-4e39-97f3-fc7442a44548" },
  { title: "Mist over the Old Harbor",  genre: "ケルト・霧の港",         time: "3:19", cat: "celtic", suno: "27341e0f-bce0-4df1-bc06-2b70f25baf85", mp3: "music/sounds/27341e0f.mp3", mml: "mml/mist.html" },
  { title: "Rainy Window Bossa",        genre: "ボサノバ",               time: "3:18", cat: "etc",    suno: "cc3c1005-2396-4328-9071-469424417473", mp3: "music/sounds/cc3c1005.mp3", mml: "mml/bossa.html" },
  { title: "Desert Moon Caravan",       genre: "砂漠のキャラバン",       time: "2:57", cat: "etc",    suno: "b34b2524-0d2e-4f2e-87b0-caf4f9fb0748" },
  { title: "Sakura Blade Awakening",    genre: "和ロック",               time: "3:14", cat: "wa",     suno: "883f5f58-5508-4147-810a-bad2fdda6990" },
  { title: "Sakura Blade Duel",         genre: "和ロック",               time: "3:13", cat: "wa",     suno: "07f87e77-3936-4289-9245-ba0b4a8c7be1", mp3: "music/sounds/07f87e77.mp3", mml: "mml/sakurablade.html" },
  { title: "Before the Boss",           genre: "決戦の前",               time: "3:43", cat: "epic",   suno: "9de7ab30-6707-4117-87e0-a9183a8ac8fe", mp3: "music/sounds/9de7ab30.mp3", mml: "mml/bossprep.html" },
  { title: "月夜の祭り路",              genre: "和風・お祭り",           time: "3:03", cat: "wa",     suno: "8233b322-52b5-4d37-94c0-803051816008", mp3: "music/sounds/8233b322.mp3", mml: "mml/tsukiyo.html" },
  { title: "夜明けの丘越え",            genre: "ケルト",                 time: "2:52", cat: "celtic", suno: "ba626bd0-5f9a-4136-8be3-56077fe95296" },
  { title: "眠らない夜",                genre: "ガレージロック",         time: "2:05", cat: "etc",    suno: "4f4ad6ef-c431-4ec5-82d2-f38e4a184b7f" },
  { title: "風の丘のリール",            genre: "ケルトのリール",         time: "0:46", cat: "celtic", suno: "e05cc826-fef0-4258-825d-8e186948f0c9" },
  { title: "夜会のワルツ",              genre: "室内楽のワルツ",         time: "2:21", cat: "epic",   suno: "2cdf30ef-cf88-4678-a7e2-8e185e229ca4", mp3: "music/sounds/2cdf30ef.mp3", mml: "mml/yakai.html" },
  { title: "決戦の刻",                  genre: "オーケストラ",           time: "1:17", cat: "epic",   suno: "30e27ea6-e318-4169-a750-899948c6cc26" },
  { title: "光の行進",                  genre: "オーケストラ",           time: "1:49", cat: "epic",   suno: "ddbf1cf3-6280-4627-a397-13cacde79fb8" },
  { title: "風の道",                    genre: "フォークロック",         time: "3:07", cat: "etc",    suno: "e70b9079-ffe3-4197-9a70-8b43e2393814" },
  { title: "白樺の谷の集い",            genre: "ケルト",                 time: "2:18", cat: "celtic", suno: "448dd43e-1348-47ab-9365-4aeaa912564b", mp3: "music/sounds/448dd43e.mp3", mml: "mml/birch.html" },
  { title: "竹林の静寂(MB)",            genre: "和風・しずか",           time: "3:22", cat: "wa",     suno: "193e6a08-7253-4f90-9488-2ef742d3b2ef" },
  { title: "桜吹雪の宴(MB)",            genre: "和風・お祭り",           time: "1:21", cat: "wa",     suno: "ca3e4588-109b-4477-bc43-d0d771a91ba6" },
  { title: "月下の舞(MB)",              genre: "和風・都節",             time: "2:16", cat: "wa",     suno: "bf8b3149-78e8-40c5-bbd5-dad2ce73c47c" },
  { title: "森の書斎",                  genre: "北欧・しずか",           time: "2:13", cat: "nordic", suno: "dd72c90c-2b4e-40af-b654-0fa1e52170f5" },
  { title: "焚き火の灯",                genre: "北欧フォーク",           time: "2:04", cat: "nordic", suno: "dc7c1d2a-5abd-4aae-a518-87f381f1c225", mp3: "music/sounds/dc7c1d2a.mp3", mml: "mml/takibi.html" },
  { title: "月夜六楽",                  genre: "和風",                   time: "1:26", cat: "wa",     suno: "4bd2f29d-17f9-47e6-9756-eb968d3f6ebe" },
  { title: "雪の社",                    genre: "和風",                   time: "3:11", cat: "wa",     suno: "b374d342-f99b-44d4-937f-8f048150d2ab" },
  { title: "桜祭の祝い調",              genre: "和風・お祭り",           time: "3:14", cat: "wa",     suno: "b6ad9120-d32e-432d-812a-9e24993d1c4d", mp3: "music/sounds/b6ad9120.mp3", mml: "mml/sakuramatsuri.html" },
  { title: "雪灯りの杜",                genre: "和風",                   time: "3:07", cat: "wa",     suno: "b791542a-f77e-435f-86e3-07888a635c95" },
  { title: "龍神の儀式",                genre: "和風・壮大",             time: "3:36", cat: "wa",     suno: "624b20d2-88b6-488a-b8e1-c0c42e83cd96" },
  { title: "竹林の風",                  genre: "和風・しずか",           time: "3:26", cat: "wa",     suno: "315f869a-34d4-49ce-9423-6aac71b8524f" },
  { title: "桜祭の祝い調",              genre: "和風・お祭り（もう1つの版）", time: "2:53", cat: "wa", suno: "ae3f78d3-b4c9-42c7-8b70-4675c7ed00dc" },
  { title: "桜吹雪の宴",                genre: "和風・お祭り",           time: "3:06", cat: "wa",     suno: "05a3016e-e0d8-464c-ad21-97c04b97140d" },
  { title: "月下の舞",                  genre: "和風",                   time: "3:31", cat: "wa",     suno: "bd6d89a0-d35f-41aa-8831-2f5f6999291d" },
  { title: "クリスマス（北欧の冬）",    genre: "北欧の冬",               time: "2:37", cat: "nordic", suno: "0e0615f5-7fb3-4430-95f3-0d2bb5576161" },
  { title: "おやすみ",                  genre: "ケルト・子守歌",         time: "3:05", cat: "celtic", suno: "6e95b6e3-5cfe-4d82-bf4c-68ec45c4a6c4", mp3: "music/sounds/6e95b6e3.mp3", mml: "mml/oyasumi.html" },
  { title: "にぎやかな酒場",            genre: "ケルトの酒場",           time: "1:36", cat: "celtic", suno: "b0b09d65-4286-40f8-aff0-418805b9195f", mp3: "music/sounds/b0b09d65.mp3", mml: "mml/tavern.html" },
  { title: "聖夜のきらめき",            genre: "クリスマス",             time: "2:33", cat: "etc",    suno: "6df8d363-1b6b-496a-9dca-6c09841141e8" }
];
