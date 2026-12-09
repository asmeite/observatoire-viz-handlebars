"""Genere dist/dgom-tableau.js = police Marianne (base64, autorisee par la CSP: data:) + src/tableau.js."""
import base64, pathlib
r = pathlib.Path(__file__).parent
b64 = lambda p: base64.b64encode((r / p).read_bytes()).decode()
police = (
    "(function(root){var DGOM=root.DGOM=root.DGOM||{};var fait=false;"
    "DGOM.police=function(){if(fait){return;}fait=true;var s=document.createElement('style');"
    "s.textContent='@font-face{font-family:Marianne;font-weight:400;font-style:normal;src:url(data:font/woff2;base64,%s) format(woff2)}"
    "@font-face{font-family:Marianne;font-weight:700;font-style:normal;src:url(data:font/woff2;base64,%s) format(woff2)}';"
    "document.head.appendChild(s);};})(window);\n" % (b64("fonts/Marianne-400.subset.woff2"), b64("fonts/Marianne-700.subset.woff2"))
)
out = police + (r / "src/tableau.js").read_text(encoding="utf-8")
(r / "dist").mkdir(exist_ok=True)
(r / "dist/dgom-tableau.js").write_text(out, encoding="utf-8")
print("dist/dgom-tableau.js", len(out), "octets")
