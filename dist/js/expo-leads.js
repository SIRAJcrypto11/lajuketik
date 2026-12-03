(function (root) {
  "use strict";

  const STORAGE_KEY = "lajuketik:expo:leads:v1";
  const EVENT_DAYS = ["2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"];
  const SLOT_TIMES = ["10.00", "11.30", "13.30", "15.00", "16.30"];
  const INTERESTS = [
    ["demo", "Demo aplikasi"],
    ["team", "Latihan tim"],
    ["partnership", "Kemitraan"],
    ["other", "Lainnya"]
  ];

  function clean(value, maxLength) {
    return String(value || "").trim().replace(/\s+/g, " ").slice(0, maxLength);
  }

  function maskContact(contact) {
    if (contact.length <= 4) return "••••";
    return `${contact.slice(0, 2)}•••${contact.slice(-2)}`;
  }

  function isValidContact(contact) {
    const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const digits = contact.replace(/\D/g, "");
    const phone = /^\+?[0-9][0-9\s()\-]{6,18}$/.test(contact) && digits.length >= 8 && digits.length <= 15;
    return email.test(contact) || phone;
  }

  function getLeads(storage) {
    try {
      const leads = JSON.parse(storage.getItem(STORAGE_KEY));
      return Array.isArray(leads) ? leads : [];
    } catch (error) {
      return [];
    }
  }

  function setLeads(storage, leads) {
    storage.setItem(STORAGE_KEY, JSON.stringify(leads));
  }

  function validateLead(input) {
    const lead = {
      name: clean(input.name, 80),
      organization: clean(input.organization, 100),
      contact: clean(input.contact, 120),
      interest: clean(input.interest, 30),
      followUpSlot: clean(input.followUpSlot, 40),
      consent: input.consent === true
    };
    const errors = [];
    if (!isValidContact(lead.contact)) errors.push("Isi WhatsApp atau email yang valid agar tim dapat menindaklanjuti.");
    if (!INTERESTS.some(([value]) => value === lead.interest)) errors.push("Pilih kebutuhan yang ingin dibahas.");
    if (lead.followUpSlot && !availableSlots().some((slot) => slot.value === lead.followUpSlot)) errors.push("Pilih jadwal tindak lanjut yang tersedia.");
    if (!lead.consent) errors.push("Persetujuan penyimpanan kontak diperlukan.");
    return { lead, errors };
  }

  function availableSlots() {
    return EVENT_DAYS.flatMap((date) => SLOT_TIMES.map((time) => ({
      value: `${date} ${time}`,
      label: `${formatDate(date)} · ${time}`
    })));
  }

  function formatDate(date) {
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" }).format(new Date(`${date}T12:00:00`));
  }

  function saveLead(storage, input, clock) {
    const { lead, errors } = validateLead(input);
    if (errors.length) return { ok: false, errors };
    const now = (clock || (() => new Date()))().toISOString();
    const saved = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...lead,
      createdAt: now
    };
    const leads = getLeads(storage);
    leads.push(saved);
    setLeads(storage, leads);
    return { ok: true, lead: saved };
  }

  function csvCell(value) {
    return `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
  }

  function toCsv(leads) {
    const rows = [["Dicatat", "Nama", "Organisasi", "Kontak", "Kebutuhan", "Jadwal tindak lanjut", "Persetujuan"]];
    leads.forEach((lead) => rows.push([
      lead.createdAt,
      lead.name,
      lead.organization,
      lead.contact,
      lead.interest,
      lead.followUpSlot,
      lead.consent ? "Ya" : "Tidak"
    ]));
    return `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
  }

  const api = { STORAGE_KEY, EVENT_DAYS, INTERESTS, availableSlots, getLeads, saveLead, toCsv, validateLead, maskContact, isValidContact };
  root.LajuKetikExpo = api;

  if (!root.document || !root.localStorage) return;

  const $ = (selector) => document.querySelector(selector);
  const form = $("#expoLeadForm");
  if (!form) return;
  const slot = $("#expoFollowUpSlot");
  const message = $("#expoMessage");
  const list = $("#expoLeadList");
  const count = $("#expoLeadCount");
  const exportButton = $("#expoExport");
  const demoButton = $("#expoDemo");

  function renderSlots() {
    slot.innerHTML = '<option value="">Belum menentukan jadwal</option>';
    availableSlots().forEach((item) => {
      const option = document.createElement("option");
      option.value = item.value;
      option.textContent = item.label;
      slot.appendChild(option);
    });
  }

  function renderLeads() {
    const leads = getLeads(root.localStorage);
    count.textContent = String(leads.length);
    list.innerHTML = "";
    if (!leads.length) {
      list.innerHTML = '<li class="expo-empty">Belum ada lead tersimpan di perangkat ini.</li>';
      return;
    }
    leads.slice(-5).reverse().forEach((lead) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = lead.name || "Kontak baru";
      const detail = document.createElement("span");
      detail.textContent = [lead.organization, maskContact(lead.contact), lead.followUpSlot || "Tanpa jadwal"].filter(Boolean).join(" · ");
      item.append(title, detail);
      list.appendChild(item);
    });
  }

  function setMessage(text, type) {
    message.textContent = text;
    message.dataset.type = type || "";
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = saveLead(root.localStorage, {
      name: $("#expoName").value,
      organization: $("#expoOrganization").value,
      contact: $("#expoContact").value,
      interest: $("#expoInterest").value,
      followUpSlot: slot.value,
      consent: $("#expoConsent").checked
    });
    if (!result.ok) {
      setMessage(result.errors[0], "error");
      return;
    }
    form.reset();
    setMessage("Lead tersimpan di perangkat ini. Ekspor CSV sebelum pergantian petugas.", "success");
    renderLeads();
  });

  exportButton.addEventListener("click", () => {
    const leads = getLeads(root.localStorage);
    if (!leads.length) {
      setMessage("Belum ada lead untuk diekspor.", "error");
      return;
    }
    const blob = new Blob([toCsv(leads)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "lajuketik-expo-leads-2026.csv";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("CSV siap diunduh. Simpan di tempat kerja yang disetujui tim.", "success");
  });

  demoButton.addEventListener("click", () => {
    const detail = { ready: false };
    root.dispatchEvent(new CustomEvent("lajuketik:expo-demo", { detail }));
    setMessage(
      detail.ready
        ? "Profil demo 60 detik siap. Preferensi latihan pribadi tidak disimpan ulang."
        : "Selesaikan atau ulangi sesi yang sedang berjalan sebelum menyiapkan demo.",
      detail.ready ? "success" : "error"
    );
  });

  renderSlots();
  renderLeads();
})(typeof window === "undefined" ? globalThis : window);
