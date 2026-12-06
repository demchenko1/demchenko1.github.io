(() => {
  const contactWindow = document.getElementById("contactWindow");
  const windowTitle = document.getElementById("windowTitle");
  const shortcut = document.getElementById("shortcut");
  const taskButton = document.getElementById("taskButton");
  const startButton = document.getElementById("startButton");
  const startMenu = document.getElementById("startMenu");
  const startContact = document.getElementById("startContact");
  const maximize = document.getElementById("maximize");
  const close = document.getElementById("close");
  const closeDialog = document.getElementById("closeDialog");
  const windowBody = contactWindow.querySelector(".window-body");

  function setMaximized(maximized) {
    contactWindow.classList.toggle("maximized", maximized);
    const label = maximized ? "Restore window size" : "Maximize";
    maximize.textContent = maximized ? "❐" : "□";
    maximize.setAttribute("aria-label", label);
    maximize.title = label;
  }

  function setStartOpen(open) {
    startMenu.hidden = !open;
    startButton.setAttribute("aria-expanded", String(open));
    if (open) startContact.focus();
  }

  function openWindow() {
    setStartOpen(false);
    contactWindow.hidden = false;
    if (taskButton.hidden) {
      setMaximized(false);
      windowBody.scrollTop = 0;
    }
    shortcut.hidden = true;
    taskButton.hidden = false;
    taskButton.setAttribute("aria-pressed", "true");
    windowTitle.focus();
  }

  function minimizeWindow() {
    contactWindow.hidden = true;
    taskButton.setAttribute("aria-pressed", "false");
    taskButton.focus();
  }

  shortcut.addEventListener("click", openWindow);
  startContact.addEventListener("click", openWindow);
  taskButton.addEventListener("click", () => {
    if (contactWindow.hidden) openWindow();
    else minimizeWindow();
  });
  document.getElementById("minimize").addEventListener("click", minimizeWindow);
  maximize.addEventListener("click", () => {
    setMaximized(!contactWindow.classList.contains("maximized"));
  });
  close.addEventListener("click", () => {
    setStartOpen(false);
    closeDialog.returnValue = "";
    closeDialog.showModal();
  });
  closeDialog.addEventListener("close", () => {
    if (closeDialog.returnValue !== "confirm") {
      close.focus();
      return;
    }
    contactWindow.hidden = true;
    taskButton.hidden = true;
    shortcut.hidden = false;
    shortcut.focus();
  });

  startButton.addEventListener("click", () => setStartOpen(startMenu.hidden));
  document.addEventListener("click", event => {
    if (!startMenu.hidden && !startMenu.contains(event.target) && !startButton.contains(event.target)) {
      setStartOpen(false);
    }
  });
  document.addEventListener("focusin", event => {
    if (!startMenu.hidden && !startMenu.contains(event.target) && event.target !== startButton) {
      setStartOpen(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !startMenu.hidden) {
      setStartOpen(false);
      startButton.focus();
    }
  });

  taskButton.hidden = false;
  startButton.hidden = false;
  document.getElementById("windowControls").hidden = false;

  const contact = {
    firstName: "Alexander",
    lastName: "Demchenko",
    phone: "+79678689529",
    telegram: "https://t.me/demchenko00",
    whatsapp: "https://wa.me/79678689529",
    instagram: "https://www.instagram.com/demchenko_574",
    linkedin: "https://www.linkedin.com/in/%D0%B0%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80-%D0%B4%D0%B5%D0%BC%D1%87%D0%B5%D0%BD%D0%BA%D0%BE-292b65329"
  };

  document.getElementById("addContact").addEventListener("click", () => {
    const vcard = [
      "BEGIN:VCARD","VERSION:3.0",
      `N:${contact.lastName};${contact.firstName};;;`,
      `FN:${contact.firstName} ${contact.lastName}`,
      `TEL;TYPE=CELL:${contact.phone}`,
      `URL;TYPE=Telegram:${contact.telegram}`,
      `URL;TYPE=WhatsApp:${contact.whatsapp}`,
      `URL;TYPE=Instagram:${contact.instagram}`,
      `URL;TYPE=LinkedIn:${contact.linkedin}`,
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcard], {type:"text/vcard;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Alexander-Demchenko.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  const copyStatus = document.getElementById("copyStatus");
  let clearCopyStatus;
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = document.getElementById(button.dataset.copy).textContent.trim();
      let copied = false;
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch {
        const field = document.createElement("textarea");
        field.value = value;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        } finally {
          field.remove();
          button.focus();
        }
      }
      clearTimeout(clearCopyStatus);
      copyStatus.textContent = copied ? button.dataset.copied : "Copy failed. Select and copy the text manually.";
      clearCopyStatus = setTimeout(() => copyStatus.textContent = "", 1600);
    });
  });

  document.querySelectorAll(".collapsible").forEach(panel => {
    const button = panel.querySelector(".toggle");
    button.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  const clock = document.getElementById("clock");
  const updateClock = () => {
    clock.textContent = new Intl.DateTimeFormat([], {hour:"2-digit", minute:"2-digit", hour12:false}).format(new Date());
  };
  updateClock();
  setInterval(updateClock, 30000);
})();
