(function () {
  var KEY = "taskflow.tasks";
  var tasks = [];
  var filter = "all";

  var form = document.getElementById("task-form");
  var input = document.getElementById("task-input");
  var list = document.getElementById("task-list");
  var count = document.getElementById("count");
  var clearBtn = document.getElementById("clear");
  var chips = document.querySelectorAll(".chip");

  try { tasks = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { tasks = []; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) {}
  }

  function render() {
    list.innerHTML = "";
    var shown = tasks.filter(function (t) {
      if (filter === "active") return !t.done;
      if (filter === "done") return t.done;
      return true;
    });

    if (!shown.length) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "Nothing here yet.";
      list.appendChild(empty);
    }

    shown.forEach(function (t) {
      var li = document.createElement("li");
      if (t.done) li.className = "done";

      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = t.done;
      cb.addEventListener("change", function () { t.done = cb.checked; save(); render(); });

      var label = document.createElement("span");
      label.textContent = t.text;

      var del = document.createElement("button");
      del.className = "del";
      del.setAttribute("aria-label", "Delete task");
      del.textContent = "×";
      del.addEventListener("click", function () {
        tasks = tasks.filter(function (x) { return x.id !== t.id; });
        save(); render();
      });

      li.appendChild(cb);
      li.appendChild(label);
      li.appendChild(del);
      list.appendChild(li);
    });

    var left = tasks.filter(function (t) { return !t.done; }).length;
    count.textContent = left + (left === 1 ? " task left" : " tasks left");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    tasks.unshift({ id: Date.now(), text: text, done: false });
    input.value = "";
    save(); render();
  });

  clearBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (t) { return !t.done; });
    save(); render();
  });

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      chips.forEach(function (x) { x.classList.remove("active"); });
      c.classList.add("active");
      filter = c.getAttribute("data-filter");
      render();
    });
  });

  render();
})();
