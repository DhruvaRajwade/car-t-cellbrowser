// site theme for the Cell Browser: brand and links in the top bar; html.cb-light while dark mode is off
(function () {
  var root = document.documentElement;
  function sync() {
    var dark = document.getElementById("darkMode");
    root.classList.toggle("cb-light", !dark || dark.disabled);
    var b = document.querySelector("#tpMenuBar .navbar-brand");
    if (b && !b.dataset.site) {
      b.dataset.site = "1";
      b.href = "./";
      b.title = "Home";
      b.innerHTML = '<span class="cb-mark"></span>CAR T-cell browser<span class="cb-study"></span>';
      var bar = document.querySelector("#tpMenuBar .container-fluid");
      var r = document.createElement("div");
      r.className = "cb-right";
      r.innerHTML = '<a href="./#studies">Studies</a><a href="./#states">States</a><a href="./#endpoints">Endpoints</a><a class="cb-home" href="./">Home</a>';
      bar.appendChild(r);
    }
    var s = document.querySelector("#tpMenuBar .cb-study"), t = document.getElementById("mpTitle");
    if (s && t) {
      var name = t.textContent.replace(/^Dataset:\s*/, "");
      if (s.textContent !== name) s.textContent = name;
    }
  }
  root.classList.add("cb-light");
  setInterval(sync, 400);
  document.addEventListener("DOMContentLoaded", sync);
})();
