// Situation tabs. Without JavaScript every panel stays visible.
(function () {
  "use strict";

  var root = document.getElementById("cases");
  if (!root) return;

  var list = root.querySelector('[role="tablist"]');
  var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute("aria-controls"));
  });

  function select(index, focus) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    if (focus) tabs[index].focus();
  }

  panels.forEach(function (panel) {
    panel.setAttribute("role", "tabpanel");
  });
  list.hidden = false;
  root.classList.add("is-tabbed");

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      root.classList.add("is-switched");
      select(i);
    });
    tab.addEventListener("keydown", function (e) {
      var last = tabs.length - 1;
      var next = {
        ArrowDown: i === last ? 0 : i + 1,
        ArrowRight: i === last ? 0 : i + 1,
        ArrowUp: i === 0 ? last : i - 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(next, true);
    });
  });

  // Lets outreach messages link straight to one situation, e.g. #p-server
  function fromHash() {
    var index = panels.findIndex(function (p) { return "#" + p.id === window.location.hash; });
    select(index === -1 ? 0 : index);
    if (index !== -1) root.scrollIntoView();
  }
  fromHash();
  window.addEventListener("hashchange", function () {
    if (panels.some(function (p) { return "#" + p.id === window.location.hash; })) fromHash();
  });
})();
