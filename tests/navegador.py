#!/usr/bin/env python3
"""Pruebas en un navegador de verdad (Chromium, tamaño de móvil): python3 tests/navegador.py
Necesita: pip install playwright && python -m playwright install --with-deps chromium

Abre cada pantalla y cada ítem sin errores ni desbordes, comprueba que funciona sin conexión,
que sale el aviso de versión nueva y los flujos de uso real (nuevo paciente, cálculo al revés,
PCR en curso, ISBAR, revisión y sección SUC privada)."""
import asyncio, functools, http.server, json, pathlib, re, shutil, socketserver, sys, tempfile, threading

from playwright.async_api import async_playwright

R = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ["index.html", "sw.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"]
ok, fallos = 0, []


def prueba(nombre, cond, detalle=""):
    global ok
    if cond:
        ok += 1
    else:
        fallos.append(nombre + (": " + str(detalle) if detalle else ""))


class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def servir(carpeta):
    h = functools.partial(Silencioso, directory=str(carpeta))
    srv = socketserver.TCPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, "http://127.0.0.1:%d/" % srv.server_address[1]


async def main():
    web = pathlib.Path(tempfile.mkdtemp())
    for f in PUBLIC:
        shutil.copy(R / f, web / f)
    srv, U = servir(web)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, service_workers="allow")
        pg = await ctx.new_page()
        errores = []
        pg.on("pageerror", lambda e: errores.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errores.append(m.text))

        async def ir(h, espera=120):
            await pg.evaluate("h => { location.hash = h }", h)
            await pg.wait_for_timeout(espera)

        async def desborda():
            return await pg.evaluate("document.documentElement.scrollWidth > innerWidth + 1")

        await pg.goto(U)
        await pg.evaluate("navigator.serviceWorker.ready")
        await pg.reload()
        await pg.wait_for_timeout(500)
        prueba("el service worker controla la página", await pg.evaluate("!!navigator.serviceWorker.controller"))
        version = await pg.evaluate("VERSION")

        # ---------- todas las pantallas ----------
        rutas = ["inicio", "indice", "favoritos", "notas", "ajustes", "revisar", "pcr", "s-farmacos", "usva"]
        rutas += await pg.evaluate("SECTIONS.map(s => 's-' + s.id)")
        rutas += await pg.evaluate("TYPES.map(t => 't-' + t.n)")
        malas = []
        for h in dict.fromkeys(rutas):
            antes = len(errores)
            await ir(h)
            txt = await pg.evaluate("document.querySelector('#main').innerText.trim().length")
            if len(errores) > antes or txt < 20 or await desborda():
                malas.append(h)
        prueba("todas las pantallas abren sin errores ni desbordes", not malas, malas)

        ids = await pg.evaluate("ITEMS.map(i => [i.id, i.k])")
        malos = []
        for i, k in ids:
            antes = len(errores)
            await ir("i-" + i, 60)
            if k == "drug":
                for tab in ("calc", "ficha"):
                    if await pg.locator("#dTabs button[data-t='%s']" % tab).count():
                        await pg.click("#dTabs button[data-t='%s']" % tab)
                        await pg.wait_for_timeout(40)
            vacio = await pg.evaluate("document.querySelector('#body').innerText.trim().length < 10")
            if len(errores) > antes or vacio or await desborda():
                malos.append(i)
        prueba("los %d ítems (capítulos, fármacos y calculadoras) se abren bien" % len(ids), not malos, malos[:10])

        # ---------- buscador ----------
        await ir("inicio")
        for q, espera in [("tnk", "Tenecteplasa"), ("kcl", "Cloruro potásico"), ("codigo infarto", "Codican")]:
            await pg.fill("#q", q)
            await pg.wait_for_timeout(150)
            primero = await pg.evaluate("(document.querySelector('#main a .sub') ? document.querySelector('#main a').innerText : '')")
            prueba("buscar «%s» da %s" % (q, espera), espera in primero, primero)
        await pg.fill("#q", "")

        # ---------- nuevo paciente ----------
        await pg.evaluate("localStorage.setItem('chs_isbar', JSON.stringify({i: 'previo'}))")
        await ir("inicio")
        await pg.click("#newPt")
        await pg.fill("#kgIn", "65")
        await pg.click("#kgOk")
        await pg.wait_for_timeout(150)
        prueba("nuevo paciente: peso aplicado y sin ámbar", await pg.evaluate("document.querySelector('#kgBtn').textContent") == "65 kg")
        prueba("nuevo paciente: ISBAR vacía", await pg.evaluate("localStorage.getItem('chs_isbar')") == "{}")

        # ---------- cálculo al revés ----------
        await ir("i-far-noradrenalina")
        await pg.click("#dTabs button[data-t='calc']")
        await pg.fill(".pRate", "7.8")
        await pg.wait_for_timeout(100)
        res = await pg.evaluate("document.querySelector('.pRes2').innerText")
        prueba("al revés: noradrenalina 7,8 mL/h con 65 kg → 0,1 µg/kg/min", "0,1 µg/kg/min" in res, res)

        # ---------- 0.22: aviso de existencias ----------
        await ir("i-far-adenosina")
        await pg.click("#dTabs button[data-t='calc']")
        await pg.select_option("#bU", "abs")
        await pg.fill("#bDose", "18")
        await pg.wait_for_timeout(100)
        prueba("existencias: 18 mg de adenosina no avisa", not await pg.evaluate("!!document.querySelector('#bRes .dw')"))
        await pg.fill("#bDose", "36")
        await pg.wait_for_timeout(100)
        aviso = await pg.evaluate("(document.querySelector('#bRes .dw') || {}).innerText || ''")
        prueba("existencias: 36 mg de adenosina avisa de que la USVA lleva 30 mg", "30 mg" in aviso, aviso)
        await ir("i-far-fentanilo")
        await pg.click("#dTabs button[data-t='calc']")
        await pg.wait_for_timeout(100)
        aviso = await pg.evaluate("[...document.querySelectorAll('.pRes .dw')].map(e => e.innerText).join(' ')")
        prueba("existencias: la mezcla de 750 µg de fentanilo avisa (la USVA lleva 300 µg)", "300 µg" in aviso, aviso)

        # ---------- PCR en curso ----------
        await pg.evaluate("localStorage.removeItem('chs_pcr')")
        await ir("pcr")
        await pg.click("#pcrJoin")
        await pg.click("#jMinQ button[data-m='10']")
        for _ in range(3):
            await pg.click(".stp button[data-s='jDea'][data-d='1']")
        await pg.click("#jRit button[data-r='d']")
        await pg.click("#jGo")
        await pg.wait_for_timeout(400)
        tot = await pg.evaluate("document.querySelector('#cTot b').textContent")
        prueba("PCR en curso: el reloj total arranca en unos 10 min", tot.startswith("10:"), tot)
        ahora = await pg.evaluate("document.querySelector('#pcrNow').innerText")
        prueba("PCR en curso con 3 descargas: toca adrenalina y amiodarona 300", "Adrenalina 1 mg" in ahora and "Amiodarona 300" in ahora, ahora)
        await pg.click("#htGrid button[data-h='neumo']")
        await pg.click("#htGrid button[data-h='hipovol']")
        await pg.click("#htGrid button[data-h='hipovol']")
        ht = await pg.evaluate("[...document.querySelectorAll('#htGrid button')].map(b => b.className).join(',')")
        prueba("H y T: descartada y sospecha", "no" in ht.split(",") and "si" in ht.split(","), ht)
        enl = await pg.evaluate("document.querySelectorAll('#htLinks a').length")
        prueba("H y T: enlaces para la causa sospechada", enl >= 1, enl)
        await pg.fill("#etIn", "22")
        await pg.click("#etBtn")
        await pg.click(".rit button[data-a='fv']")
        await pg.click(".pbtns button[data-a='adr']")
        await pg.wait_for_timeout(150)
        prueba("ETCO2 y ritmo anotados", "ETCO2: 22" in await pg.evaluate("document.querySelector('#etLast').innerText")
               and await pg.evaluate("document.querySelector('.rit button[data-a=fv]').classList.contains('on')"))
        prueba("PCR sin desbordes", not await desborda())
        await pg.click("#pcrIsbar")
        await pg.wait_for_timeout(300)
        s_val = await pg.evaluate("document.querySelector('[data-k=s]').value")
        prueba("pasar a la ISBAR rellena la situación", "3 del DEA" in s_val and "Adrenalina: 1 mg" in s_val, s_val)
        a_val = await pg.evaluate("document.querySelector('[data-k=a]').value")
        prueba("pasar a la ISBAR rellena la evaluación", "Hipovolemia" in a_val and "ETCO2: 22" in a_val, a_val)

        # ---------- dotación USVA 90 (0.21; secundaria desde la 0.24) ----------
        await ir("i-far-amiodarona")
        await pg.click("#dTabs button[data-t='dosis']")
        prueba("0.24: la dotación va al final de Dosis, después de las dosis y la fuente",
               await pg.evaluate("(() => { const u = document.querySelector('#dPane .usva'), s = document.querySelector('#dPane .src'); return !!(u && s && (s.compareDocumentPosition(u) & 4)); })()"))
        prueba("la ficha dice que la USVA la lleva", await pg.evaluate("!!document.querySelector('.usva.si') && document.querySelector('.pchip.usv') !== null"))
        await ir("i-far-ketamina")
        prueba("la ficha dice que no está en la dotación", await pg.evaluate("!!document.querySelector('.usva.no')"))
        await ir("i-far-noradrenalina")
        prueba("la noradrenalina va en el ampulario general", "ampulario general" in await pg.evaluate("document.querySelector('.usva.si').innerText"))
        await ir("usva")
        txt = await pg.evaluate("document.querySelector('#main').innerText")
        prueba("página de la dotación", "USVA 90" in txt and "Ampulario · hoja 4" in txt and "En el ampulario general" in txt and "No los lleva la USVA" in txt and not await desborda(), txt[:120])

        # ---------- revisión ----------
        await ir("i-pat-codigo-ictus")
        await pg.click("#revBtn")
        await pg.wait_for_timeout(100)
        prueba("marcar como revisado", "Revisado por ti" in await pg.evaluate("document.querySelector('#revBox').innerText"))
        await ir("revisar")
        prueba("la página de revisión cuenta 1", re.search(r"\b1 de \d+ revisados", await pg.evaluate("document.querySelector('#main').innerText")) is not None)

        # ---------- sección SUC privada ----------
        tpl = await pg.evaluate("JSON.stringify(PRIV_TEMPLATE)")
        await ir("ajustes")
        await pg.click("#privImp")
        await pg.fill("#privTxt", tpl)
        await pg.click("#privGo")
        await pg.wait_for_timeout(1500)
        await ir("s-suc", 300)
        prueba("sección SUC privada cargada", "Teléfonos" in await pg.evaluate("document.querySelector('#main').innerText"))
        await pg.evaluate("localStorage.removeItem('chs_suc')")

        # ---------- sin conexión ----------
        await ctx.set_offline(True)
        await pg.reload()
        await pg.wait_for_timeout(600)
        await ir("i-pat-pcr-en-el-adulto", 200)
        prueba("funciona sin conexión", "PCR en el adulto" in await pg.evaluate("document.querySelector('#main').innerText"))
        await ctx.set_offline(False)

        # ---------- aviso de versión nueva ----------
        sw = (web / "sw.js").read_text()
        (web / "sw.js").write_text(re.sub(r'chuletario-[0-9a-f]{10}', "chuletario-prueba0001", sw))
        await pg.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
        await pg.wait_for_timeout(2500)
        hay = await pg.evaluate("!!document.querySelector('.updbar')")
        prueba("sale el aviso de versión nueva al volver a la app", hay)
        if hay:
            await pg.click(".updbar button")
            await pg.wait_for_timeout(1500)
            prueba("«Actualizar» recarga con la versión nueva", await pg.evaluate("caches.keys()") == ["chuletario-prueba0001"])

        prueba("sin errores de JavaScript en toda la sesión", not errores, errores[:5])
        await b.close()
    srv.shutdown()
    print(("✗ " if fallos else "✓ ") + "%d pruebas de navegador bien (v%s)" % (ok, version) + (", %d fallan" % len(fallos) if fallos else ""))
    for f in fallos:
        print("  ✗ " + f)
    sys.exit(1 if fallos else 0)


asyncio.run(main())
