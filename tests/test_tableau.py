import quickjs, pathlib
r = pathlib.Path(__file__).parent.parent
dist = (r / "dist/dgom-tableau.js").read_text(encoding="utf-8")
stub = """
var window = this, out = {html: "", css: ""};
var el = {set innerHTML(v){out.html = v;}, set textContent(v){out.html = v;}};
var document = {createElement: function(){ return {}; }, head: {appendChild: function(s){ out.css += s.textContent; }},
                getElementById: function(){ return el; }};
"""
data = ('[{"territoire":"Mayotte","libelle":"Taux d\'évolution annuelle (%)","annee":"2026-T3","valeur":1.3412},'
        '{"territoire":"La Réunion","libelle":"Nombre de demandeurs d\'emploi","annee":"2026-T3","valeur":123456},'
        '{"territoire":"Mayotte","libelle":"Nombre de demandeurs d\'emploi","annee":"2026-T3","valeur":9000},'
        '{"territoire":"Mayotte","libelle":"Evolution annuelle (en nombre)","annee":"2026-T3","valeur":800}]')
call = ('DGOM.tableau("t", %s, {ordreColonnes:["La Reunion","Mayotte"],'
        'ordreLignes:["Nombre de demandeurs","Evolution annuelle (en nombre)","Taux devolution annuelle"]});') % data
c = quickjs.Context(); c.eval(stub + dist + call)
html = c.eval("out.html")
assert html.index("La Réunion") < html.index("Mayotte"), "ordre colonnes"
assert html.index("Nombre de") < html.index("Evolution annuelle (en") < html.index("Taux d"), "ordre lignes"
assert "1,34<span" in html
assert any(x in html for x in ("123456<span", "123\u202f456<span", "123\u00a0456<span")), "grand nombre"
assert "%</td>" not in html.replace("(%)</td>", ""), "pas de % colle au chiffre"
assert "@font-face" in c.eval("out.css") and "data:font/woff2" in c.eval("out.css")
print("OK"); 
