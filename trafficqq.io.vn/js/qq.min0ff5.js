function loadScript(src, onload, onerror) {
  var s = document.createElement("script");
  s.type = "text/javascript";
  s.src = src;

  s.onload = function () {
    if (onload) onload();
  };

  s.onerror = function () {
    console.log("FAILED LOAD:", src);
    if (onerror) onerror();
  };

  document.head.appendChild(s);
}

function loadJS1() {
  loadScript(
    "https://uptolink.vip/statics/jsconfig.js",
    loadJS2,
    function () {
      console.log("jsconfig failed but continue");
      loadJS2();
    }
  );
}

function loadJS2() {
  loadScript(
    "https://uptolink.vip/js/shortearn.live.js?v=" + Date.now(),
    function () {
      console.log("shortearn loaded");
    },
    function () {
      console.log("shortearn failed");
    }
  );
}

loadJS1();
