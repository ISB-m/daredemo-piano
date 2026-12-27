// 曲レジストリ：songs/*.js が自分の曲を登録し、app.js（共通エンジン）が読み取る
// 新しい曲は songs/ に1ファイル追加し、index.html の <script> と sw.js の ASSETS に1行ずつ足すだけでよい
(() => {
  "use strict";

  // 登録順＝ホーム画面のカードの並び順
  window.PIANO_SONGS = [];
  // 曲ID → 曲モジュール（"home" や "free" など未登録のキーは必ず undefined になる）
  window.PIANO_SONG_MAP = Object.create(null);

  window.registerPianoSong = function (song) {
    window.PIANO_SONGS.push(song);
    window.PIANO_SONG_MAP[song.id] = song;
  };
})();
