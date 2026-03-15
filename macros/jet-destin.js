const api = game.modules.get("bm-oracle-destin")?.api;
if (!api || typeof api.rollJetDestin !== "function") {
  ui.notifications?.warn("Module bm-oracle-destin inactif ou API indisponible.");
} else {
  await api.rollJetDestin();
}

