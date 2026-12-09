/* DGOM.tableau(idConteneur, donnees, options)
   Tableau croise (lignes x colonnes) pour les charts Handlebars de Superset.
   Aucune contrainte d apostrophe ici : ces contraintes ne valent que pour le snippet colle dans Superset. */
(function (root) {
  var DGOM = root.DGOM = root.DGOM || {};

  var DEFAUTS = {
    ligne: "libelle",
    colonne: "territoire",
    periode: "annee",
    valeur: "valeur",
    titreLigne: "Indicateur",
    ordreLignes: [],
    ordreColonnes: [],
    tauxSi: "taux",
    decimales: 2,
    vide: "Aucune donnee"
  };

  function nrm(s) {
    var t = String(s).toLowerCase().normalize("NFD"), o = "";
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if ((c >= "a" && c <= "z") || (c >= "0" && c <= "9")) { o += c; }
    }
    return o;
  }
  function esc(s) { return String(s).split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;"); }

  function rang(liste, valeur) {
    var n = nrm(valeur);
    for (var i = 0; i < liste.length; i++) {
      if (n.indexOf(nrm(liste[i])) === 0) { return i; }
    }
    return liste.length + 1;
  }

  function formater(o, r) {
    var v = Number(r[o.valeur]);
    if (r[o.valeur] === null || r[o.valeur] === "" || isNaN(v)) { return "-"; }
    var taux = nrm(r[o.ligne]).indexOf(nrm(o.tauxSi)) === 0;
    return taux ? v.toFixed(o.decimales).replace(".", ",")
                : v.toLocaleString("fr-FR", {maximumFractionDigits: 0});
  }

  var CSS =
    "html,body{margin:0;height:100%;font:400 13px/1.35 Marianne,Arial,sans-serif;color:#2c3e50;background:#f9f9f9}" +
    "#__ID__{height:100%;overflow:auto}" +
    "table,th,td{font-family:Marianne,Arial,sans-serif}" +
    "table{border-collapse:collapse;width:max-content;min-width:100%}" +
    "thead th{background-color:#2c3e50;color:#fff;font-size:11px;font-weight:bold;text-align:center;padding:8px 10px;border:1px solid #1a252f;vertical-align:middle;line-height:1.3;position:sticky;top:0;z-index:3}" +
    "thead th.l{text-align:left;left:0;z-index:5}" +
    "tbody td{text-align:center;padding:8px 12px;border:1px solid #e0e0e0;color:#2c3e50;font-size:13px;font-weight:bold;vertical-align:middle;background-color:#fff;white-space:pre-line;word-break:normal}" +
    "tbody td.l{text-align:left;font-weight:600;background-color:#f8f9fa;white-space:nowrap;position:sticky;left:0;z-index:2;box-shadow:inset -2px 0 0 #d5dbe0}" +
    "tbody tr:nth-child(even) td{background-color:#f9f9f9}" +
    "tbody tr:nth-child(even) td.l{background-color:#f0f1f2}" +
    "tbody td .p{display:block;font-weight:400;font-style:normal;color:#999;font-size:11px}";

  DGOM.tableau = function (id, donnees, options) {
    var o = {}, k;
    for (k in DEFAUTS) { o[k] = DEFAUTS[k]; }
    for (k in (options || {})) { o[k] = options[k]; }

    if (DGOM.police) { DGOM.police(); }
    var st = document.createElement("style");
    st.textContent = CSS.split("__ID__").join(id);
    document.head.appendChild(st);

    var el = document.getElementById(id);
    if (!donnees || !donnees.length) { el.textContent = o.vide; return; }

    var cols = [], lignes = [], cell = {};
    donnees.forEach(function (r) {
      if (cols.indexOf(r[o.colonne]) < 0) { cols.push(r[o.colonne]); }
      if (lignes.indexOf(r[o.ligne]) < 0) { lignes.push(r[o.ligne]); }
      cell[r[o.colonne] + "|" + r[o.ligne]] = r;
    });
    cols.sort(function (a, b) { return rang(o.ordreColonnes, a) - rang(o.ordreColonnes, b) || String(a).localeCompare(String(b), "fr"); });
    lignes.sort(function (a, b) { return rang(o.ordreLignes, a) - rang(o.ordreLignes, b); });

    var h = "<table><thead><tr><th class=l>" + esc(o.titreLigne) + "</th>";
    cols.forEach(function (c) { h += "<th>" + esc(c) + "</th>"; });
    h += "</tr></thead><tbody>";
    lignes.forEach(function (l) {
      h += "<tr><td class=l>" + esc(l) + "</td>";
      cols.forEach(function (c) {
        var r = cell[c + "|" + l];
        h += r ? "<td>" + formater(o, r) + "<span class=p>(" + esc(r[o.periode]) + ")</span></td>" : "<td>-</td>";
      });
      h += "</tr>";
    });
    el.innerHTML = h + "</tbody></table>";
  };
})(window);
