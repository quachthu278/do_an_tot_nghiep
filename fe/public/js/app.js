(function () {
  "use strict";

  var doc = document;

  function toast(message) {
    var el = doc.getElementById("toast");
    if (!el || !message) {
      return;
    }
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toast.timerId);
    toast.timerId = window.setTimeout(function () {
      el.classList.remove("is-visible");
    }, 3600);
  }

  function swapClasses(el, active, activeClasses, idleClasses) {
    activeClasses.forEach(function (name) {
      el.classList.toggle(name, active);
    });
    idleClasses.forEach(function (name) {
      el.classList.toggle(name, !active);
    });
  }

  /* ---------- Theme (Dark/Light) ---------- */
  function applyTheme(theme) {
    doc.documentElement.dataset.theme = theme;
    doc.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      var dark = theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? btn.dataset.labelDark : btn.dataset.labelLight);
    });
  }

  function initTheme() {
    var stored = null;
    try {
      stored = window.localStorage.getItem("uninexus-theme");
    } catch (error) {
      stored = null;
    }
    applyTheme(stored === "dark" ? "dark" : "light");
  }

  /* ---------- Auth tabs + show/hide password ---------- */
  function setAuthMode(mode) {
    var form = doc.querySelector("form [data-auth-mode]");
    if (form) {
      form.value = mode;
    }
    doc.querySelectorAll("[data-auth-tab]").forEach(function (tab) {
      var active = tab.dataset.authTab === mode;
      tab.setAttribute("aria-selected", String(active));
      swapClasses(tab, active, ["bg-surface-container-lowest", "text-on-surface", "shadow-sm"], ["text-on-surface-variant", "hover:text-on-surface"]);
    });
    var submitLabel = doc.querySelector("[data-auth-submit-label]");
    var activeTab = doc.querySelector('[data-auth-tab="' + mode + '"]');
    if (submitLabel && activeTab && activeTab.dataset.label) {
      submitLabel.textContent = activeTab.dataset.label;
    }
  }

  /* ---------- Quick filters ---------- */
  function applyFilter(groupName, value) {
    var group = doc.querySelector('[data-filter-group="' + groupName + '"]');
    var list = doc.querySelector('[data-filter-list="' + groupName + '"]');
    if (!group || !list) {
      return;
    }
    group.querySelectorAll("[data-filter-value]").forEach(function (btn) {
      var active = btn.dataset.filterValue === value;
      btn.setAttribute("aria-pressed", String(active));
      swapClasses(btn, active, ["bg-primary", "text-on-primary"], ["border", "border-outline-variant", "bg-surface-container-lowest", "text-on-surface-variant", "hover:bg-surface-container"]);
    });
    var visible = 0;
    list.querySelectorAll("[data-filter-item]").forEach(function (item) {
      var show = value === "all" || (item.dataset.category || "").split(" ").indexOf(value) !== -1;
      item.hidden = !show;
      if (show) {
        visible += 1;
      }
    });
    var empty = list.querySelector('[data-filter-empty="' + groupName + '"]');
    if (empty) {
      empty.hidden = visible > 0;
    }
  }

  /* ---------- Tabs ---------- */
  function activateTab(group, tabId) {
    var target = doc.getElementById("inbox-panel-" + tabId) || doc.getElementById("profile-panel-" + tabId);
    if (!target) {
      target = doc.querySelector('[data-tab-panel="' + tabId + '"]');
    }
    var isProfile = group.dataset.tabs === "profile";
    group.querySelectorAll("[data-tab]").forEach(function (tab) {
      var active = tab.dataset.tab === tabId;
      tab.setAttribute("aria-selected", String(active));
      if (isProfile) {
        swapClasses(tab, active, ["border-b-2", "border-primary", "text-primary"], ["text-on-surface-variant", "hover:text-on-surface"]);
      } else {
        swapClasses(tab, active, ["bg-primary", "text-on-primary"], ["border", "border-outline-variant", "bg-surface-container-lowest", "text-on-surface-variant", "hover:bg-surface-container"]);
      }
      var panel = doc.getElementById(tab.getAttribute("aria-controls") || "");
      if (panel) {
        panel.hidden = !active;
      }
    });
    if (group.dataset.tabs === "inbox") {
      doc.querySelectorAll('input[name="tab"]').forEach(function (input) {
        input.value = tabId;
      });
    }
  }

  /* ---------- Modal / bottom sheet dialogs ---------- */
  function closeDialogs() {
    doc.querySelectorAll("[data-dialog]").forEach(function (dialog) {
      dialog.hidden = true;
    });
    doc.querySelectorAll("[data-open]").forEach(function (trigger) {
      trigger.setAttribute("aria-expanded", "false");
    });
  }

  /* ---------- Microphone recorder (AI Speaking) ---------- */
  function initRecorder(root) {
    var startBtn = root.querySelector("[data-rec-start]");
    var stopBtn = root.querySelector("[data-rec-stop]");
    var playBtn = root.querySelector("[data-rec-play]");
    var resetBtn = root.querySelector("[data-rec-reset]");
    var submitBtn = root.querySelector("[data-rec-submit]");
    var statusEl = root.querySelector("[data-rec-status]");
    var dotEl = root.querySelector("[data-rec-dot]");
    var timerEl = root.querySelector("[data-rec-timer]");
    var durationInput = root.querySelector("[data-rec-duration]");
    var audioEl = root.querySelector("[data-rec-audio]");
    if (!startBtn || !stopBtn || !statusEl) {
      return;
    }

    var messages = root.dataset;
    var recorder = null;
    var stream = null;
    var chunks = [];
    var seconds = 0;
    var timerId = null;
    var blobUrl = null;
    var hasRecording = false;

    function formatTime(total) {
      var minutes = Math.floor(total / 60);
      var rest = total % 60;
      return (minutes < 10 ? "0" : "") + minutes + ":" + (rest < 10 ? "0" : "") + rest;
    }

    function setStatus(text) {
      statusEl.textContent = text;
    }

    function setSeconds(total) {
      seconds = total;
      if (timerEl) {
        timerEl.textContent = formatTime(total);
      }
      if (durationInput) {
        durationInput.value = formatTime(total);
      }
    }

    function setButtons(state) {
      startBtn.hidden = state !== "idle";
      stopBtn.hidden = state !== "recording";
      if (playBtn) playBtn.hidden = state !== "ready";
      if (resetBtn) resetBtn.hidden = state !== "ready";
      if (submitBtn) submitBtn.hidden = state !== "ready";
      if (audioEl) audioEl.hidden = state !== "ready";
      if (dotEl) dotEl.hidden = state !== "recording";
    }

    function stopStream() {
      if (stream) {
        stream.getTracks().forEach(function (track) {
          track.stop();
        });
        stream = null;
      }
    }

    function clearTimer() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function resetRecorder() {
      clearTimer();
      stopStream();
      recorder = null;
      chunks = [];
      hasRecording = false;
      setSeconds(0);
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
        blobUrl = null;
      }
      if (audioEl) {
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
      }
      setStatus(messages.msgIdle || "");
      setButtons("idle");
    }

    startBtn.addEventListener("click", function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof window.MediaRecorder === "undefined") {
        setStatus(messages.msgUnsupported || "");
        toast(messages.msgUnsupported);
        return;
      }

      hasRecording = false;
      chunks = [];
      setSeconds(0);

      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then(function (mediaStream) {
          stream = mediaStream;
          try {
            recorder = new window.MediaRecorder(stream);
          } catch (error) {
            stopStream();
            setStatus(messages.msgFailed || "");
            toast(messages.msgFailed);
            return;
          }

          recorder.addEventListener("dataavailable", function (event) {
            if (event.data && event.data.size > 0) {
              chunks.push(event.data);
            }
          });

          recorder.addEventListener("stop", function () {
            clearTimer();
            stopStream();
            var type = recorder && recorder.mimeType ? recorder.mimeType : "audio/webm";
            var blob = new Blob(chunks, { type: type });
            if (blob.size === 0) {
              setStatus(messages.msgFailed || "");
              toast(messages.msgFailed);
              setButtons("idle");
              return;
            }
            if (blobUrl) {
              URL.revokeObjectURL(blobUrl);
            }
            blobUrl = URL.createObjectURL(blob);
            if (audioEl) {
              audioEl.src = blobUrl;
            }
            hasRecording = true;
            var readyText = (messages.msgReady || "{duration}").replace("{duration}", formatTime(seconds));
            setStatus(readyText);
            setButtons("ready");
            toast(readyText);
          });

          recorder.addEventListener("error", function () {
            clearTimer();
            stopStream();
            setStatus(messages.msgFailed || "");
            toast(messages.msgFailed);
            setButtons("idle");
          });

          setStatus(messages.msgRecording || "");
          setButtons("recording");
          recorder.start();
          timerId = window.setInterval(function () {
            setSeconds(seconds + 1);
          }, 1000);
        })
        .catch(function (error) {
          var denied = error && (error.name === "NotAllowedError" || error.name === "SecurityError" || error.name === "NotFoundError");
          var text = denied ? messages.msgDenied : messages.msgFailed;
          setStatus(text || "");
          toast(text);
          setButtons("idle");
        });
    });

    stopBtn.addEventListener("click", function () {
      if (recorder && recorder.state !== "inactive") {
        recorder.stop();
      }
    });

    if (playBtn && audioEl) {
      playBtn.addEventListener("click", function () {
        if (!audioEl.src) {
          return;
        }
        audioEl.currentTime = 0;
        var result = audioEl.play();
        if (result && typeof result.catch === "function") {
          result.catch(function () {});
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetRecorder);
    }

    root.addEventListener(
      "submit",
      function (event) {
        if (!hasRecording) {
          event.preventDefault();
          event.stopImmediatePropagation();
          toast(messages.msgEmpty);
        }
      },
      true,
    );

    setButtons("idle");
  }

  /* ---------- Delegated click / submit handlers ---------- */
  doc.addEventListener("click", function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== "function") {
      return;
    }

    var themeBtn = target.closest("[data-theme-toggle]");
    if (themeBtn) {
      var next = doc.documentElement.dataset.theme === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem("uninexus-theme", next);
      } catch (error) {}
      applyTheme(next);
      return;
    }

    var authTab = target.closest("[data-auth-tab]");
    if (authTab) {
      setAuthMode(authTab.dataset.authTab);
      return;
    }

    var pwdBtn = target.closest("[data-password-toggle]");
    if (pwdBtn) {
      var wrap = pwdBtn.closest("div");
      var input = wrap ? wrap.querySelector("input") : null;
      if (!input) {
        return;
      }
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      pwdBtn.setAttribute("aria-pressed", String(show));
      pwdBtn.setAttribute("aria-label", show ? pwdBtn.dataset.labelHide : pwdBtn.dataset.labelShow);
      var eyeOpen = pwdBtn.querySelector("[data-eye-open]");
      var eyeClosed = pwdBtn.querySelector("[data-eye-closed]");
      if (eyeOpen) eyeOpen.toggleAttribute("hidden", show);
      if (eyeClosed) eyeClosed.toggleAttribute("hidden", !show);
      return;
    }

    var filterBtn = target.closest("[data-filter-group] [data-filter-value]");
    if (filterBtn) {
      var group = filterBtn.closest("[data-filter-group]");
      applyFilter(group.dataset.filterGroup, filterBtn.dataset.filterValue);
      return;
    }

    var tabBtn = target.closest("[data-tabs] [data-tab]");
    if (tabBtn) {
      activateTab(tabBtn.closest("[data-tabs]"), tabBtn.dataset.tab);
      return;
    }

    var toggleBtn = target.closest("[data-toggle-pressed]");
    if (toggleBtn) {
      var pressed = toggleBtn.getAttribute("aria-pressed") !== "true";
      toggleBtn.setAttribute("aria-pressed", String(pressed));
      var label = toggleBtn.querySelector("[data-toggle-label]");
      if (pressed && toggleBtn.dataset.labelOn && label) {
        label.textContent = toggleBtn.dataset.labelOn;
      } else if (!pressed && toggleBtn.dataset.labelOff && label) {
        label.textContent = toggleBtn.dataset.labelOff;
      }
      if (toggleBtn.dataset.activeClass || toggleBtn.dataset.idleClass) {
        var activeNames = (toggleBtn.dataset.activeClass || "").split(" ").filter(Boolean);
        var idleNames = (toggleBtn.dataset.idleClass || "").split(" ").filter(Boolean);
        swapClasses(toggleBtn, pressed, activeNames, idleNames);
      }
      var counter = toggleBtn.querySelector("[data-count]");
      if (counter && counter.dataset.base) {
        var base = Number(counter.dataset.base) || 0;
        counter.textContent = String(pressed ? base + 1 : base);
      }
      return;
    }

    var switchBtn = target.closest("[data-switch]");
    if (switchBtn) {
      var checked = switchBtn.getAttribute("aria-checked") === "true";
      switchBtn.setAttribute("aria-checked", String(!checked));
      return;
    }

    var openBtn = target.closest("[data-open]");
    if (openBtn) {
      var dialog = doc.querySelector('[data-dialog="' + openBtn.dataset.open + '"]');
      if (dialog) {
        closeDialogs();
        dialog.hidden = false;
        openBtn.setAttribute("aria-expanded", "true");
      }
      return;
    }

    if (target.closest("[data-close]")) {
      closeDialogs();
      return;
    }

    var targetToggle = target.closest("[data-toggle-target]");
    if (targetToggle) {
      var panel = doc.getElementById(targetToggle.dataset.toggleTarget);
      if (panel) {
        var open = panel.hidden;
        panel.hidden = !open;
        targetToggle.setAttribute("aria-expanded", String(open));
      }
      return;
    }

    var contextToggle = target.closest("[data-context-toggle]");
    if (contextToggle) {
      var aside = doc.querySelector("[data-context-aside]");
      if (aside) {
        var visible = aside.hidden;
        aside.hidden = !visible;
        contextToggle.setAttribute("aria-pressed", String(visible));
      } else {
        toast(contextToggle.getAttribute("aria-label") || "");
      }
      return;
    }

    var createTypeBtn = target.closest("[data-create-type]");
    if (createTypeBtn) {
      var typeGroup = createTypeBtn.closest("[data-create-types]");
      var typeInput = doc.querySelector("[data-create-type-input]");
      if (typeInput) {
        typeInput.value = createTypeBtn.dataset.createType;
      }
      if (typeGroup) {
        typeGroup.querySelectorAll("[data-create-type]").forEach(function (btn) {
          var active = btn === createTypeBtn;
          btn.setAttribute("aria-pressed", String(active));
          swapClasses(btn, active, ["border-primary", "bg-surface-container-low"], ["border-outline-variant", "bg-surface-container-lowest", "hover:bg-surface-container"]);
          var iconBox = btn.querySelector("[data-create-type-icon]");
          if (iconBox) {
            swapClasses(iconBox, active, ["bg-primary", "text-on-primary"], ["bg-surface-container", "text-primary"]);
          }
        });
      }
      return;
    }

    var noticeBtn = target.closest("[data-notice]");
    if (noticeBtn) {
      toast(noticeBtn.dataset.notice);
    }
  });

  doc.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDialogs();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      var quickDialog = doc.querySelector('[data-dialog="quick-search"]');
      if (quickDialog) {
        event.preventDefault();
        closeDialogs();
        quickDialog.hidden = false;
        doc.querySelectorAll('[data-open="quick-search"]').forEach(function (trigger) {
          trigger.setAttribute("aria-expanded", "true");
        });
        var quickInput = quickDialog.querySelector('input[type="search"]');
        if (quickInput) {
          window.setTimeout(function () {
            quickInput.focus();
          }, 0);
        }
      }
    }
  });

  doc.addEventListener("change", function (event) {
    var fileInput = event.target;
    if (fileInput && fileInput.matches("[data-create-file]")) {
      var fileName = doc.querySelector("[data-create-file-name]");
      if (fileName) {
        fileName.textContent = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : "";
      }
    }
  });

  doc.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || !form.matches || !form.matches("[data-js-form]")) {
      return;
    }
    event.preventDefault();

    var submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
    }
    var messageEl = form.querySelector("[data-form-message]");
    var body = new URLSearchParams(new FormData(form)).toString();

    window
      .fetch(form.getAttribute("action") || window.location.pathname, {
        method: (form.getAttribute("method") || "POST").toUpperCase(),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: body,
      })
      .then(function (response) {
        return response.json().catch(function () {
          return {};
        });
      })
      .then(function (data) {
        if (data.redirect) {
          window.location.assign(data.redirect);
          return;
        }
        if (data.message) {
          if (messageEl) {
            messageEl.hidden = false;
            messageEl.textContent = data.message;
          }
          toast(data.message);
        }
      })
      .catch(function () {
        toast(form.dataset.networkError || doc.documentElement.dataset.networkError || "");
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      });
  });

  doc.addEventListener("submit", function (event) {
    var form = event.target;
    if (form && form.matches && form.matches("[data-search-form]:not([data-search-page])")) {
      event.preventDefault();
      toast(form.dataset.unavailable);
    }
  });

  /* ---------- Context toggle visibility ---------- */
  if (!doc.querySelector("[data-context-aside]")) {
    doc.querySelectorAll("[data-context-toggle]").forEach(function (btn) {
      btn.hidden = true;
    });
  }

  /* ---------- Sidebar collapse toggle ---------- */
  var sidebar = doc.getElementById("desktop-sidebar");
  var sidebarBtn = doc.getElementById("toggle-sidebar-btn");
  if (sidebar && sidebarBtn) {
    sidebarBtn.addEventListener("click", function () {
      var expanded = sidebarBtn.getAttribute("aria-expanded") === "true";
      sidebarBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      sidebar.classList.toggle("w-60", !expanded);
      sidebar.classList.toggle("w-[72px]", expanded);
      sidebar.querySelectorAll(".sidebar-label").forEach(function (el) {
        if (expanded) el.setAttribute("hidden", "");
        else el.removeAttribute("hidden");
      });
      sidebar.querySelectorAll(".sidebar-brand").forEach(function (el) {
        if (expanded) el.setAttribute("hidden", "");
        else el.removeAttribute("hidden");
      });
      var brandRow = doc.getElementById("sidebar-brand-row");
      if (brandRow) {
        brandRow.classList.toggle("justify-center", expanded);
      }
      var expandedIcon = sidebarBtn.querySelector(".sidebar-icon-expanded");
      var collapsedIcon = sidebarBtn.querySelector(".sidebar-icon-collapsed");
      if (expandedIcon && collapsedIcon) {
        expandedIcon.classList.toggle("hidden", expanded);
        collapsedIcon.classList.toggle("hidden", !expanded);
      }
    });
  }

  /* ---------- Boot ---------- */
  initTheme();

  var authModeInput = doc.querySelector("[data-auth-mode]");
  if (authModeInput) {
    setAuthMode(authModeInput.value === "register" ? "register" : "login");
  }

  doc.querySelectorAll("[data-recorder]").forEach(initRecorder);
})();
