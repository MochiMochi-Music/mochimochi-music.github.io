// 曲の一覧（ここを書きかえると、ページの曲が変わります）
//   title : 曲名（大きく出る）
//   sub   : 下の小さい文字
//   file  : MP3 のファイル（music フォルダの中）。ファイルがまだ無い曲は「準備中」になります
//   cover : 曲の絵（images/covers の中）。無ければ images/card-art.jpg が出ます
//   suno  : SUNO の曲のページ（「SUNO で開く」のリンクになります）
// プレイリストを増やすときは、{ id: ..., name: ..., songs: [...] } のかたまりを下に足します。

window.PLAYLISTS = [
  {
    id: "mochimochi-life",
    name: "もちもちライフ",
    sub: "Mochimochi Life",
    desc: "マビノギモバイルの「もちもち」が歌う、毎日のちいさなお話。<br>好きな曲から再生すると、そのまま次の曲へ続きます。",
    songs: [
      { title: "もちもちライフ",                         sub: "Mochimochi Life",             file: "music/01.mp3", cover: "images/covers/01.jpg", suno: "be7bfcb9-4b7f-4b2a-992c-cef626b59fb1" },
      { title: "〜冬じたく〜",            sub: "Getting Ready for Winter",    file: "music/02.mp3", cover: "images/covers/02.jpg", suno: "5da25c99-7023-4d0a-adf9-359e7ac5b3db" },
      { title: "〜はじめてのボス〜",               sub: "My First Boss",               file: "music/03.mp3", cover: "images/covers/03.jpg", suno: "0932ecb9-6629-4c43-ad5a-9c2a8b4e2eb0" },
      { title: "〜クリスマス〜",                   sub: "Mochimochi's Christmas",      file: "music/04.mp3", cover: "images/covers/04.jpg", suno: "1095713b-af89-4544-b69a-8727b722bf70" },
      { title: "〜がっそうなかま〜",               sub: "Ensemble Friends",            file: "music/05.mp3", cover: "images/covers/05.jpg", suno: "0b9e34e1-48ca-431e-9469-7ae32c658dd6" },
      { title: "〜休日〜",                           sub: "Holiday",                     file: "music/06.mp3", cover: "images/covers/06.jpg", suno: "40d8efa3-e660-4b64-9a7d-803a52e542c4" },
      { title: "〜まえのよる〜",                   sub: "The Night Before",            file: "music/07.mp3", cover: "images/covers/07.jpg", suno: "9473b666-e332-4674-ae96-d5e80525af2d" },
      { title: "〜メンテまちのお客さん〜", sub: "Waiting for Maintenance",     file: "music/08.mp3", cover: "images/covers/08.jpg", suno: "f9b4b456-8be5-4944-a158-9926ace904e0" },
      { title: "〜おしゃれのひ〜",        sub: "Dress-up Day",                file: "music/09.mp3", cover: "images/covers/09.jpg", suno: "9a5f950e-2190-460f-8ee5-8bb6cf7c2e09" },
      { title: "〜バンホール〜",                   sub: "Banhall",                     file: "music/10.mp3", cover: "images/covers/10.jpg", suno: "45459923-1e60-4c05-92e9-be21bf2c6fb7" },
      { title: "〜まいにち まいにち〜",   sub: "Every Day, Every Day",        file: "music/11.mp3", cover: "images/covers/11.jpg", suno: "2e6e2d99-79c1-4ff2-9b6c-c06bea00a3dc" },
      { title: "〜まちどおしい ひろいへや〜", sub: "The Room I Can't Wait For", file: "music/12.mp3", cover: "images/covers/12.jpg", suno: "c685d175-e102-456f-9ef2-05208a9d6d29" },
      { title: "〜みんなでキャンプファイア〜", sub: "Campfire Together",       file: "music/13.mp3", cover: "images/covers/13.jpg", suno: "cdd14008-5e8c-44c3-9864-43d862d61044" },
      { title: "〜夜の海の ピアノ〜",     sub: "Piano by the Night Sea",      file: "music/14.mp3", cover: "images/covers/14.jpg", suno: "0e270bba-d9e0-455d-985e-347e3b9a1fcc" },
      { title: "〜あと いっかいだけ〜",   sub: "Just One More Time",          file: "music/15.mp3", cover: "images/covers/15.jpg", suno: "471d62d1-a02a-485a-90c2-eaed5b014de8" },
      { title: "〜わたしの アビス〜",     sub: "My Abyss",                    file: "music/16.mp3", cover: "images/covers/16.jpg", suno: "354efdbb-9c2b-4242-b550-af8e2647901b" },
      { title: "〜ないしょの プレゼント〜", sub: "A Secret Present",            file: "music/17.mp3", cover: "images/covers/17.jpg", suno: "b98958b1-a01d-4e74-8ba6-3c323eb8c2bc" },
      { title: "〜ゆめと かがみの かけら〜", sub: "Fragments of Dreams and Mirrors", file: "music/18.mp3", cover: "images/covers/18.jpg", suno: "19a4d03c-7644-4b76-a7f9-e1eb939f6ce6" },
      { title: "〜ふたりで メリーソング〜", sub: "A Merry Song for Two",          file: "music/19.mp3", cover: "images/covers/19.jpg", suno: "1385b071-1e66-4d6b-b782-681b020d7d01" },
      { title: "〜わたしたち おとなに なりました〜", sub: "We've Grown Up",              file: "music/20.mp3", cover: "images/covers/20.jpg", suno: "584ad112-41ac-4dd8-8a25-c36c9021225a" },
      { title: "〜あったかコーデ ください〜", sub: "Warm Outfits, Please",        file: "music/21.mp3", cover: "images/covers/21.jpg", suno: "952312ac-6492-436b-a847-a3d57df02fea" },
      { title: "〜おおみそか なのに こどもです〜", sub: "New Year's Eve, but We're Kids Again", file: "music/22.mp3", cover: "images/covers/22.jpg", suno: "50277a88-9731-45ce-af42-d09b9baecd5c" },
      { title: "〜まっかな モコの おしょうがつ〜", sub: "Moco's Big Red New Year", file: "music/23.mp3", cover: "images/covers/23.jpg", suno: "5a113151-f148-43bd-a804-bd11ea6666ab" }
    ]
  }
];
