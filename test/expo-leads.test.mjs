import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import test from "node:test";

const source = fs.readFileSync(new URL("../js/expo-leads.js", import.meta.url), "utf8");
const storage = new Map();
const sandbox = {
  window: {
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    }
  },
  Date,
  Intl,
  Math,
  JSON,
  String
};
vm.runInNewContext(source, sandbox, { filename: "js/expo-leads.js" });
const expo = sandbox.window.LajuKetikExpo;

test("lead Expo membutuhkan kontak, kebutuhan, dan persetujuan", () => {
  const result = expo.validateLead({ name: "Ayu", interest: "demo", consent: false });
  assert.equal(result.errors.length, 2);
  assert.match(result.errors[0], /WhatsApp atau email/);
});

test("lead Expo menolak kontak yang bukan WhatsApp atau email", () => {
  const result = expo.validateLead({ contact: "abc", interest: "demo", consent: true });
  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0], /WhatsApp atau email/);
});

test("lead Expo disimpan pada namespace sendiri tanpa menyentuh data latihan", () => {
  storage.set("lajuketik:stats", '[{"wpm":60}]');
  const result = expo.saveLead(sandbox.window.localStorage, {
    name: "Ayu",
    organization: "Contoh Studio",
    contact: "ayu@example.test",
    interest: "demo",
    followUpSlot: "2026-12-02 10.00",
    consent: true
  }, () => new Date("2026-12-01T10:00:00.000Z"));
  assert.equal(result.ok, true);
  assert.equal(expo.getLeads(sandbox.window.localStorage).length, 1);
  assert.equal(storage.get("lajuketik:stats"), '[{"wpm":60}]');
});

test("ekspor CSV mengamankan koma dan tanda kutip", () => {
  const csv = expo.toCsv([{ createdAt: "2026-12-01T10:00:00Z", name: 'Ayu "A"', organization: "Studio, Kita", contact: "0812", interest: "demo", followUpSlot: "", consent: true }]);
  assert.match(csv, /"Ayu ""A"""/);
  assert.match(csv, /"Studio, Kita"/);
  assert.equal(csv.charCodeAt(0), 0xfeff);
});
