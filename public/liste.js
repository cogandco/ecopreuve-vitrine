(function () {
  var form = document.getElementById("liste-form");
  if (!form) return;
  var statut = document.getElementById("liste-statut");
  var btn = form.querySelector('button[type="submit"]');
  function dire(msg, cls) { statut.textContent = msg; statut.className = "statut " + (cls || ""); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); dire("Merci de remplir tous les champs et d’accepter la politique de confidentialité.", "err"); return; }
    var f = new FormData(form);
    var data = {
      nom: f.get("nom"), email: f.get("email"), type: f.get("type"), taille: f.get("taille"),
      ville: f.get("ville"), source: form.dataset.source || "fr",
      consentement: form.consentement.checked === true, site_web: f.get("site_web") || ""
    };
    btn.disabled = true; dire("Envoi en cours…");
    fetch("/api/liste", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok) { form.reset(); dire("Merci, votre inscription est enregistrée. Nous vous recontactons au sujet du pilote.", "ok"); }
        else { dire(res.j.erreur || "L’envoi a échoué. Réessayez ou écrivez à contact@ecopreuve.fr.", "err"); }
      })
      .catch(function () { dire("L’envoi a échoué. Réessayez ou écrivez à contact@ecopreuve.fr.", "err"); })
      .finally(function () { btn.disabled = false; });
  });
})();
