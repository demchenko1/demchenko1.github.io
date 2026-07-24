(() => {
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

  document.getElementById("copyUid").addEventListener("click", async () => {
    const value = document.getElementById("uid").textContent.trim();
    const status = document.getElementById("copyStatus");
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const t = document.createElement("textarea");
      t.value = value;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    status.textContent = "UID copied!";
    setTimeout(() => status.textContent = "", 1600);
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
    clock.textContent = new Intl.DateTimeFormat([], {hour:"2-digit", minute:"2-digit"}).format(new Date());
  };
  updateClock();
  setInterval(updateClock, 30000);
})();