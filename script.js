function initPremiumMenu(app, qlik, config) {

  // -----------------------------
  //   1) KULLANICI ADINI GETİR
  // -----------------------------
  qlik.getGlobal(config).getAuthenticatedUser(function(reply){
      const raw = reply.qReturn || "";
      let userId = "Kullanıcı";

      try {
          userId = raw.split("UserId=")[1];
      } catch(e) {}

      userId = userId
        .replace(/\./g, " ")
        .replace(/\b\w/g, c => c.toUpperCase());

      document.getElementById("userGreeting").textContent =
        "Merhaba " + userId;
  });



  // -----------------------------
  //   2) GRUP OBJE REFERANSLARI
  // -----------------------------
  const groups = {
    bankamiz: document.getElementById("group-bankamiz"),
    izleme: document.getElementById("group-izleme"),
    hukuk: document.getElementById("group-hukuk"),
    analizler: document.getElementById("group-analizler")
  };

  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");
  const containerId = "qlik-container";



  // -----------------------------
  //   3) QLIK SHEETLERİNİ ÇEK
  // -----------------------------
  app.getList("sheet", function (reply) {

    reply.qAppObjectList.qItems.forEach(sheet => {

      const title = sheet.qMeta.title;
      const id = sheet.qInfo.qId;
      const tags = sheet.qMeta.tags.map(t => t.toLowerCase());

      if (tags.includes("bankamiz")) {
        addToGroup("bankamiz", id, title);
      }
      if (tags.includes("izleme")) {
        addToGroup("izleme", id, title);
      }
      if (tags.includes("hukuk")) {
        addToGroup("hukuk", id, title);
      }
      if (tags.includes("analizler")) {
        addToGroup("analizler", id, title);
      }
    });

    attachNavEvents();
  });



  // -----------------------------
  //   4) MENU ÖĞESİ EKLEME
  // -----------------------------
  function addToGroup(groupKey, sheetId, title) {
    const btn = document.createElement("button");
    btn.className = "nav-item";
    btn.textContent = title;
    btn.dataset.sheet = sheetId;
    groups[groupKey].appendChild(btn);
  }



  // -----------------------------
  //   5) NAV ITEM CLICK EVENTLERİ
  // -----------------------------
  function attachNavEvents() {
    document.querySelectorAll(".nav-item").forEach(item => {
      item.addEventListener("click", () => {

        document.querySelectorAll(".nav-item")
          .forEach(btn => btn.classList.remove("active"));

        item.classList.add("active");

        const sheetId = item.dataset.sheet;

        pageTitle.textContent = item.textContent;
        pageSubtitle.textContent = "Veriler yükleniyor...";

        app.getObject(containerId, sheetId);
      });
    });
  }



  // -----------------------------
  //   6) GRUP AÇ/KAPA – ACCORDION
  // -----------------------------
  document.querySelectorAll(".section-header").forEach(header => {
    header.addEventListener("click", () => {

      const section = header.parentElement;
      const isOpen = section.classList.contains("section-open");

      document.querySelectorAll(".section")
        .forEach(sec => sec.classList.remove("section-open"));

      if (!isOpen) {
        section.classList.add("section-open");
      }
    });
  });

}
