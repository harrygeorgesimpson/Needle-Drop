// Turns a song into a short scrambled code for the QR link, and back.
// The scramble only stops a phone's QR preview from showing the answer.
(function () {
  var KEY = "needle-drop";
  function xor(bytes) {
    var out = new Uint8Array(bytes.length);
    for (var i = 0; i < bytes.length; i++) out[i] = bytes[i] ^ KEY.charCodeAt(i % KEY.length);
    return out;
  }
  function toB64url(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromB64url(str) {
    str = str.replace(/-/g, "+").replace(/_/g, "/");
    while (str.length % 4) str += "=";
    var s = atob(str), out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  window.CardCode = {
    encode: function (song) {
      var raw = [song.artist, song.title, song.year || "", song.itunes || "", song.deezer || ""].join("|");
      return toB64url(xor(new TextEncoder().encode(raw)));
    },
    decode: function (code) {
      var parts = new TextDecoder().decode(xor(fromB64url(code))).split("|");
      return { artist: parts[0], title: parts[1], year: parts[2], itunes: parts[3], deezer: parts[4] };
    }
  };
})();
