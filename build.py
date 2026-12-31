"""Builds index.html from the files in src/. Run: python3 build.py"""
import pathlib, hashlib
root = pathlib.Path(__file__).parent
s = root / "src"
css = "html { color-scheme: light; }\n" + (s / "styles.css").read_text() + "\nbody { margin: 0; }\n"
js = "\n".join((s / f).read_text().replace("if (typeof module", "if (false && typeof module") for f in ["shapes.js", "theory.js", "app1.js", "app2.js", "app3.js", "app4.js", "app5.js", "app6.js", "app7.js", "app8.js", "app9.js", "app10.js", "app11.js", "app12.js"])
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Chord Trainer</title>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#10151C">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<link rel="icon" type="image/svg+xml" href="icons/logo.svg">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Chords">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="description" content="Guitar chords, scales and practice tools with a left-handed and right-handed switch.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Atkinson+Hyperlegible:wght@400;700&family=JetBrains+Mono:wght@500;700&display=swap">
<style>
{css}</style>
</head>
<body>
{(s / "body.html").read_text()}<script>
{js}
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {{}});
</script>
</body>
</html>
'''
(root / "index.html").write_text(page)
ver = hashlib.sha1(page.encode()).hexdigest()[:10]
sw = (root / "src" / "sw.js").read_text().replace("__VERSION__", ver)
(root / "sw.js").write_text(sw)
print("wrote index.html,", len(page), "bytes")
