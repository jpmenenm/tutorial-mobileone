/* Tutorial de venta · Mobile One
   Motor: cada paso = { título, texto (subtítulo de la voz), instrucción, audio, pantalla, objetivo (selector), pre(), act() }.
   El usuario hace el clic real sobre el objetivo resaltado; "Saltar" y "Anterior" nunca dejan a nadie atascado. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const money = (n) => '$' + Math.round(n).toLocaleString('es-CL');
  const ISO = 'assets/Isotipo-logo.svg';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  /* ───────────── HTML de los dispositivos ───────────── */
  const cajaHTML = `
  <div class="shot" id="shot">
    <img id="shot-img" alt="Pantalla de la caja de Mobile One" src="assets/caja/02.jpg">
    <div class="ov-login" id="ov-login" hidden>
      <img src="${ISO}" alt="" class="ov-logo">
      <h2>Bienvenido <span>de vuelta</span></h2>
      <p>Ingresa tu número de cajero.</p>
      <label>Número de cajero <i>*</i></label>
      <div class="ov-input" id="ov-input"><span id="ov-val">0000</span></div>
      <small>Lo encuentras en tu ficha de usuario de Mobile One.</small>
      <div class="ov-btn" id="ov-btn">Continuar</div>
      <a>Entrar con correo y contraseña</a>
      <em>Desktop — acceso ventas.&nbsp; v0.1.94</em>
    </div>
    <div class="ov-pin" id="ov-pin" hidden>••••</div>
    <div class="ov-open" id="ov-open" hidden>
      <div class="ov-card">
        <h2>Abrir caja</h2>
        <p>Declara el efectivo con que parte tu turno.</p>
        <label>Efectivo inicial en gaveta</label>
        <div class="ov-input on"><span id="ov-monto">$0</span></div>
        <div class="ov-btn" id="ov-open-btn">Abrir caja</div>
      </div>
    </div>
    <div class="ov-folio" id="ov-folio" hidden><span id="ov-folio-v">Ej: 1003</span></div>
    <div class="ov-used" id="ov-used" hidden>Reimpresión usada · 1 de 1</div>
    <div class="ov-cnt" id="ov-cnt" hidden>Impresos 0 de 3</div>
    <div class="ov-toast" id="ov-toast" hidden></div>
    <div class="ov-open" id="ov-tk" hidden>
      <div class="ov-card">
        <h2>Tickets de cambio</h2>
        <p>¿Cuántos tickets de cambio desea imprimir?</p>
        <div class="ov-step"><i>−</i><b id="ov-tk-n">2</b><i>+</i></div>
        <small id="ov-tk-sub">Venta de 3 unidades · máximo 3</small>
        <div class="ov-acts"><span>Cancelar</span><div class="ov-btn" id="ov-tk-btn">Imprimir</div></div>
      </div>
    </div>
    <button class="hs" id="hs" type="button" aria-label="Zona a tocar"></button>
  </div>`;


  const posHTML = `
  <div class="term rep"><div class="term__scr">
    <section class="scr" id="scr-home">
      <div class="sb"><span>13:34</span><span>▲ ▮</span></div>
      <div class="apps">
        <div class="app"><i style="background:#5b8def">▣</i><span>Galería</span></div>
        <div class="app"><i style="background:#2b3445">◉</i><span>Cámara</span></div>
        <div class="app"><i style="background:#3a7bd5">⚙</i><span>Ajustes</span></div>
        <div class="app"><i style="background:#e3a72f">▤</i><span>Archivos</span></div>
        <div class="app"><i style="background:#6b7a90">▦</i><span>Calculadora</span></div>
        <div class="app"><i style="background:#d6d9df">$</i><span>Pago</span></div>
        <button class="app" id="t-app" type="button"><i class="m1"><img src="${ISO}" alt=""></i><span>Mobile One</span></button>
      </div>
    </section>
    <section class="scr blue" id="scr-tienda">
      <div class="lg"><img src="${ISO}" alt=""><b>mobile one</b><small>by dot solutions</small></div>
      <div class="glass"><b>Inicio de sesión en Tienda</b>
        <button class="qrrow" id="t-qrtienda" type="button"><span class="qr"></span><span><b>Ingresar con código QR</b><small>Usa la cámara para escanear el código QR de la tienda y acceder.</small></span></button></div>
      <em class="ver">Versión 1.1.0</em>
    </section>
    <section class="scr" id="scr-scan">
      <div class="sb"><span>13:35</span><span>▲ ▮</span></div>
      <div class="lg dark"><img src="${ISO}" alt=""><b>Escanea el código QR de la tienda</b></div>
      <div class="cam"><span class="qr big"></span><i class="scanline"></i></div>
      <div class="ghost">Cancelar</div>
    </section>
    <section class="scr blue" id="scr-login">
      <div class="lg"><img src="${ISO}" alt=""><b>mobile one</b><small>Globex Centro</small></div>
      <div class="card-w"><b class="ct">Iniciar sesión como vendedor</b>
        <div class="qrrow lite"><span class="qr"></span><span><b>Ingresar con código QR</b><small>Usa la cámara para escanear tu código de vendedor.</small></span></div>
        <small class="or">o ingresa con tus credenciales</small>
        <div class="fld" id="f-user"><span class="ph">Usuario</span></div>
        <div class="fld" id="f-pass"><span class="ph">Contraseña</span></div>
        <button class="btn-b" id="t-login" type="button">Iniciar sesión</button>
      </div>
      <b class="chg">Cambiar de tienda</b><em class="ver">Versión 1.1.0</em>
    </section>
    <section class="scr" id="scr-carros">
      <div class="sb"><span>13:36</span><span>▲ ▮</span></div>
      <div class="ph-hd"><div><b>Carros activos</b><small>Globex Centro · Vendedor</small></div><span>☰ ↻</span></div>
      <div class="m-search">⌕ Buscar por cliente o número</div>
      <div class="emp"><b>Sin carros activos</b><small>Crea uno con "Nuevo carro".</small></div>
      <button class="fab" id="t-nuevo" type="button">+ Nuevo carro</button>
    </section>
    <section class="scr" id="scr-vacio">
      <div class="sb"><span>13:36</span><span>▲ ▮</span></div>
      <div class="ph-hd"><div><b>10</b> <small>Boleta · 11/12/2026</small><small>Cliente Genérico</small></div><span>⛟ ⋮</span></div>
      <div class="emp mid"><b>Carro vacío</b><small>Agrega productos escaneando o buscando por nombre y SKU.</small></div>
      <div class="two"><button class="btn-o" id="t-buscar" type="button">⌕ Buscar</button><span class="btn-o dis">Escanear</span></div>
      <div class="foot"><span><small>Total</small><b>$0</b></span><span class="btn-b dis">Checkout</span></div>
    </section>
    <section class="scr" id="scr-buscar">
      <div class="sb"><span>13:36</span><span>▲ ▮</span></div>
      <div class="sheet"><b class="sh">Buscar producto</b><small>Escribe el nombre o el SKU del producto.</small>
        <div class="m-search">⌕ Nombre o SKU</div>
        <ul class="plist">
          <li><i></i><span><b>Polera básica algodón</b><small>SKU: GLOBEX-P01</small></span><button id="t-add" type="button" aria-label="Agregar Polera básica algodón">+</button></li>
          <li><i></i><span><b>Zapatillas Running Pro</b><small>SKU: GLOBEX-P02</small></span><button type="button" aria-label="Agregar">+</button></li>
          <li><i></i><span><b>Zapatillas Running Ultraliviana</b><small>SKU: GLOBEX-P03</small></span><button type="button" aria-label="Agregar">+</button></li>
          <li><i></i><span><b>Zapatillas Niños Running</b><small>SKU: GLOBEX-P04</small></span><button type="button" aria-label="Agregar">+</button></li>
        </ul></div>
    </section>
    <section class="scr" id="scr-var">
      <div class="sb"><span>13:36</span><span>▲ ▮</span></div>
      <div class="sheet low"><b class="sh">← Elegir cómo vender</b><small>Polera básica algodón tiene más de una variante. Elige una o más opciones de cada una y cuánto de cada una.</small>
        <div class="vcard"><b>Talla M</b><small>Stock local: ∞ · Stock ext: 0</small>
          <div class="vrow"><span><em>UNIDAD</em><br>Unidad<br><small>Disp: ∞</small></span><b>$9.990</b><span class="step2"><i>−</i><u id="vq">0</u><button id="t-plus" type="button" aria-label="Sumar">+</button></span></div></div>
        <button id="t-addcart" type="button" class="btn-b full" disabled>Agregar al carrito</button>
      </div>
    </section>
    <section class="scr" id="scr-carro">
      <div class="sb"><span>13:36</span><span>▲ ▮</span></div>
      <div class="ph-hd"><div><b>10</b> <small>Boleta · 11/12/2026</small><small>Cliente Genérico</small></div><span>⛟ ⋮</span></div>
      <div class="ln"><b>Polera básica algodón</b><small>Talla M · <em class="off">10% OFF</em></small><small><s>$9.990</s> → $8.991 c/u × 1 · Ahorro: $999</small><span class="lt">Total $8.991</span></div>
      <div class="two"><span class="btn-o">⌕ Buscar</span><span class="btn-o">Escanear</span></div>
      <div class="foot"><span><small>Total · 1 producto</small><b>$8.991</b></span><button class="btn-b" id="t-checkout" type="button">Checkout</button></div>
    </section>
    <section class="scr" id="scr-check">
      <div class="sb"><span>13:37</span><span>▲ ▮</span></div>
      <div class="ph-hd"><div><b>← Checkout</b><small>10</small></div><span>⋮</span></div>
      <div class="tbl"><div><span>Cliente</span><span>Cliente Genérico</span></div><div><span>Tipo</span><span>Boleta</span></div><div><span>1x Polera básica algodón</span><span>$8.991</span></div><div><span>Descuentos en productos</span><span>-$999</span></div><div class="tt"><span>Total</span><span>$8.991</span></div></div>
      <small class="mp">Medios de pago</small>
      <div id="pay-lines"></div>
      <div class="two" id="pay-tiles"><span class="tile"><b>Efectivo</b><small>Cálculo de vuelto</small></span><button class="tile" id="t-tarjeta" type="button"><b>Tarjeta</b><small>Agregar tarjeta</small></button></div>
      <button class="btn-b full" id="t-terminar" type="button" disabled>Terminar cobro con tarjeta</button>
      <div class="modal" id="modal-monto" hidden><div class="mbox"><b>Tarjeta</b><div class="fld"><small>Monto</small><span>8991</span></div><div class="mact"><span>Cancelar</span><button class="btn-b" id="t-agregar" type="button">Agregar</button></div></div></div>
    </section>
    <section class="scr magenta" id="scr-opere">
      <div class="sb m"><span>13:37</span><span>▲ ▮</span></div>
      <div class="oh"><b>Venta afecta</b></div>
      <div class="op"><b>Opere tarjeta</b><span class="am">$ 8.991</span>
        <button class="posdev" id="t-pinpad" type="button" aria-label="El cliente acerca su tarjeta"><i></i></button>
        <small id="op-note">Esperando la tarjeta del cliente…</small></div>
      <div class="ghost r">Cancelar venta</div>
    </section>
    <section class="scr" id="scr-pfin">
      <div class="sb"><span>13:37</span><span>▲ ▮</span></div>
      <div class="big-ok sm"><div class="c">${CHECK}</div><h3>Venta completada</h3></div>
      <div class="tbl doc"><div><span>Documento emitido</span><span></span></div><div><span>Tipo</span><span>Boleta electrónica</span></div><div><span>N° de comprobante</span><span>9</span></div><div><span>Fecha</span><span>11/12/2026</span></div><div><span>Cliente</span><span>Cliente Genérico</span></div><div><span>Polera básica algodón</span><span>$8.991</span></div><div class="tt"><span>Total</span><span>$8.991</span></div></div>
      <div class="tkc" id="tk-cnt" hidden></div>
      <div class="two"><button class="btn-o" id="t-reimp" type="button">Imprimir</button><button class="btn-o" id="t-tickets" type="button">Tickets de cambio</button></div>
      <button class="btn-b full nv" id="t-nueva" type="button">Nueva venta</button>
      <div class="modal" id="modal-tk" hidden><div class="mbox"><b>Tickets de cambio</b><small>¿Cuántos tickets de cambio desea imprimir?</small><div class="ov-step sm"><i>−</i><b>1</b><i>+</i></div><small class="c">Impresos 0 de 1</small><div class="mact"><span>Cancelar</span><button class="btn-b" id="t-tk-print" type="button">Imprimir</button></div></div></div>
    </section>
  </div></div>`;

  /* ───────────── Estado y pantallas ───────────── */
  const showScr = (id) => $$('.scr', $('#device')).forEach((s) => s.classList.toggle('is-on', s.id === 'scr-' + id));
  const toast = (t) => { const el = $('#toast'); if (!el) return; el.textContent = t; el.classList.add('is-on'); setTimeout(() => el.classList.remove('is-on'), 1500); };

  /* Caja: pantallas reales (capturas de la app de escritorio). img = captura; hs = zona a tocar [x,y,w,h] en px de la captura (1920×1200); focus = [cx,cy,ancho] para acercar. */
  function shot(img, hs, focus) {
    $('#shot-img').src = `assets/caja/${img}.jpg`;
    ['ov-login', 'ov-pin', 'ov-open', 'ov-tk', 'ov-folio', 'ov-used', 'ov-cnt', 'ov-toast'].forEach((i) => { const e = $('#' + i); if (e) e.hidden = true; });
    const h = $('#hs'); h.hidden = !hs;
    if (hs) Object.assign(h.style, { left: hs[0] + 'px', top: hs[1] + 'px', width: hs[2] + 'px', height: hs[3] + 'px' });
    const sh = $('#shot'); const W = 1920, H = 1200;
    if (!focus) { sh.style.transform = 'none'; return; }
    const [cx, cy, fw] = focus, fh = fw * H / W, z = W / fw;
    const x = Math.max(0, Math.min(W - fw, cx - fw / 2)), y = Math.max(0, Math.min(H - fh, cy - fh / 2));
    sh.style.transform = `scale(${z}) translate(${-x}px, ${-y}px)`;
  }
  const typeInto = async (el, txt, ms = 120) => { el.textContent = ''; for (const c of txt) { el.textContent += c; await wait(ms); } };

  const pToast = async (t) => { const e = $('#ov-toast'); e.textContent = t; e.hidden = false; await wait(1300); e.hidden = true; };
  const p43 = (used, n) => { $('#ov-used').hidden = !used; $('#ov-cnt').hidden = n === null; if (n !== null) $('#ov-cnt').textContent = `Impresos ${n} de 3`; };

  /* ───────────── Flujos ───────────── */
  const FLOWS = {
    caja: {
      html: cajaHTML, w: 1920, h: 1200, other: 'pos', otherLabel: 'Probar el POS móvil',
      done: 'Venta cerrada en caja: ingreso con número de cajero y PIN, apertura de caja, carro, cliente, documento, pago y boleta electrónica. Además sabes reimprimir una boleta (una vez, según lo que configure el administrador) e imprimir tickets de cambio (según la cantidad de productos).',
      steps: [
        { t: 'Ingresa a la caja', say: 'Partamos desde el principio: abrir la caja. Escribe tu número de cajero, que son cuatro dígitos y lo encuentras en tu ficha de usuario. Luego toca Continuar.', do: 'Toca «Continuar»', audio: 'm1', target: '#ov-btn',
          pre() { shot('02', null, [1555, 600, 700]); $('#ov-login').hidden = false; $('#ov-val').textContent = '0000'; $('#ov-input').classList.remove('on'); },
          async act() { $('#ov-input').classList.add('on'); await typeInto($('#ov-val'), '0017'); await wait(300); } },
        { t: 'Escribe tu PIN', say: 'Ahora tu PIN de cuatro dígitos, y toca Ingresar. Si prefieres, también puedes entrar con tu correo y contraseña.', do: 'Toca «Ingresar»', audio: 'm2', target: '#hs',
          pre() { shot('02', [1423, 652, 264, 33], [1555, 600, 700]); $('#ov-pin').hidden = true; },
          async act() { $('#ov-pin').hidden = false; await wait(700); } },
        { t: 'Abre tu caja', say: 'Antes de vender, abre tu caja. Escribe el efectivo con que parte tu turno y toca Abrir caja.', do: 'Toca «Abrir caja»', audio: 'm18', target: '#ov-open-btn',
          pre() { shot('04', null); $('#ov-open').hidden = false; $('#ov-monto').textContent = '$0'; },
          async act() { await typeInto($('#ov-monto'), '$50.000'); await wait(350); $('#ov-open').hidden = true; } },
        { t: 'Abre una venta', say: '¡Adentro! Aquí ves tus carros activos. Para atender a un cliente, toca Nueva venta.', do: 'Toca «Nueva venta»', audio: 'm3', target: '#hs', pre() { shot('04', [1778, 65, 128, 34]); } },
        { t: 'Busca el producto', say: 'Busca el producto. Puedes escanear el código, escribirlo, o navegar por categorías. Toca Accesorios.', do: 'Toca «Accesorios»', audio: 'm4', target: '#hs', pre() { shot('08', [488, 645, 195, 32], [960, 600, 1100]); } },
        { t: 'Agrega el producto', say: 'Ahí está el producto. Toca el más para agregarlo.', do: 'Toca el «+» de «Calcetines Pack x3»', audio: 'm5', target: '#hs', pre() { shot('11', [1385, 545, 39, 39], [960, 600, 1100]); } },
        { t: 'Elige las variantes', say: 'Algunos productos tienen variantes, como color o talla. Elige cuántas unidades quieres de cada una con el botón más. Toca el más del Gris Melange.', do: 'Toca el «+» de «Gris Melange»', audio: 'm6', target: '#hs', pre() { shot('12', [1225, 454, 40, 40], [960, 600, 900]); } },
        { t: 'Agrégalo al carrito', say: 'Cuando tengas lo que necesitas, toca Agregar al carrito.', do: 'Toca «Agregar al carrito»', audio: 'm7', target: '#hs', pre() { shot('13', [1154, 775, 216, 40], [960, 600, 900]); } },
        { t: 'Identifica al cliente', say: 'Ya está en el carro. Ahora, el cliente: toca Identificar cliente. Si no lo identificas, la boleta se emite a cliente genérico.', do: 'Toca «Identificar cliente»', audio: 'm8', target: '#hs', pre() { shot('14', [1579, 107, 311, 36]); } },
        { t: 'Busca por RUT', say: 'Escribe el RUT del cliente y toca Buscar.', do: 'Toca «Buscar»', audio: 'm9', target: '#hs', pre() { shot('17', [1155, 647, 70, 40], [960, 600, 700]); } },
        { t: 'Define la entrega', say: 'Revisa la entrega. Si el cliente se lleva los productos ahora, déjalo en Llevar ahora. Si no, cambias a Despacho y eliges retiro en tienda o despacho. Toca Llevar ahora.', do: 'Toca «Llevar ahora»', audio: 'm10', target: '#hs', pre() { shot('18', [1583, 244, 150, 36]); } },
        { t: 'Cobra', say: 'Todo listo. Toca Cobrar, o aprieta F doce.', do: 'Toca «Cobrar»', audio: 'm11', target: '#hs', pre() { shot('18', [1579, 1080, 311, 58]); } },
        { t: 'Elige el documento', say: 'Paso uno: el documento. Boleta o factura. Para una venta normal, Boleta, que se imprime al finalizar la venta. Aquí también puedes elegir el vendedor, y enviar la boleta digital por correo, además de la impresa. Toca Boleta.', do: 'Toca «Boleta»', audio: 'm12', target: '#hs', pre() { shot('24', [595, 187, 360, 82], [960, 370, 1000]); } },
        { t: 'Ve a pagar', say: 'Ahora toca Ir a pagar.', do: 'Toca «Ir a pagar»', audio: 'm13', target: '#hs', pre() { shot('24', [1620, 1091, 270, 50]); } },
        { t: 'Elige el medio de pago', say: 'Paso dos: el pago. Puedes cobrar con débito o crédito en el terminal, efectivo, voucher, gift card o nota de crédito. Toca Efectivo.', do: 'Toca «Efectivo»', audio: 'm14', target: '#hs', pre() { shot('29', [1399, 152, 484, 54], [1000, 430, 1500]); } },
        { t: 'Registra el monto', say: 'Escribe cuánto te entrega el cliente, o usa Todo el saldo, y toca Registrar. El sistema calcula el vuelto solito.', do: 'Toca «Registrar $20.000 recibido»', audio: 'm15', target: '#hs', pre() { shot('34', [1614, 1091, 276, 50]); } },
        { t: 'Finaliza la venta', say: 'Todo el total quedó pagado, y ves cuánto vuelto entregar. Toca Finalizar venta.', do: 'Toca «Finalizar venta»', audio: 'm16', target: '#hs', pre() { shot('35', [1620, 1091, 270, 50]); },
          async act() { shot('36', null); await wait(1200); } },
        { t: '¡Venta lista! Tickets de cambio', say: '¡Eso es todo! Venta completada, con su boleta electrónica. Abajo a la derecha tienes Imprimir documento y Tickets de cambio. El ticket de cambio es el comprobante que le entregas al cliente por cada producto, por si después quiere cambiarlo. Toca Tickets de cambio.', do: 'Toca «Tickets de cambio»', audio: 'r1', target: '#hs',
          pre() { shot('37', [1371, 390, 158, 62], [1370, 440, 900]); },
          async act() { $('#ov-tk').hidden = false; $('#ov-tk-n').textContent = '2'; await wait(250); } },
        { t: 'Elige cuántos imprimir', say: 'Elige cuántos tickets quieres imprimir. Puedes imprimir los que quieras, según la cantidad de productos: esta venta tiene tres unidades, así que hasta tres. Toca Imprimir.', do: 'Toca «Imprimir»', audio: 'r2', target: '#ov-tk-btn',
          pre() { shot('37', null); $('#ov-tk').hidden = false; $('#ov-tk-n').textContent = '2'; $('#ov-tk-sub').textContent = 'Venta de 3 unidades · máximo 3'; },
          async act() { $('#ov-tk').hidden = true; await pToast('2 tickets de cambio enviados a imprimir'); } },
        { t: 'Busca una venta anterior', say: 'Si el cliente vuelve más tarde y necesita otra copia de su boleta, entra a Ventas. Puedes buscar por número de folio, por cliente o por fechas. Escribe el folio y toca Buscar.', do: 'Toca «Buscar»', audio: 'r3', target: '#hs',
          pre() { shot('40', [428, 234, 89, 34], [520, 200, 1000]); $('#ov-folio').hidden = false; $('#ov-folio-v').textContent = 'Ej: 1003'; $('#ov-folio').classList.remove('on'); },
          async act() { $('#ov-folio').classList.add('on'); await typeInto($('#ov-folio-v'), '328'); await wait(300); } },
        { t: 'Reimprime la boleta', say: 'Este es el detalle de la venta. Para reimprimir la boleta, toca Imprimir documento. Ojo: de forma estándar, una boleta se puede reimprimir una sola vez. El administrador de la tienda puede configurar ese límite.', do: 'Toca «Imprimir documento»', audio: 'r4', target: '#hs',
          pre() { shot('43', [900, 662, 179, 34], [1000, 720, 900]); p43(false, 0); },
          async act() { p43(true, 0); await pToast('Boleta reimpresa'); } },
        { t: 'Ya no se puede reimprimir', say: 'Listo, la boleta se reimprimió. Fíjate que queda marcada como usada: no podrás reimprimirla otra vez, a menos que el administrador haya permitido más. Ahora, abajo están los tickets de cambio, con un contador: cuántos llevas impresos, de cuántos productos tiene la venta. Toca Tickets de cambio.', do: 'Toca «Tickets de cambio»', audio: 'r5', target: '#hs',
          pre() { shot('43', [996, 718, 170, 34], [1000, 720, 900]); p43(true, 0); },
          async act() { $('#ov-tk').hidden = false; $('#ov-tk-n').textContent = '3'; $('#ov-tk-sub').textContent = 'Venta de 3 unidades · máximo 3'; await wait(250); } },
        { t: 'Imprime los que necesites', say: 'Aquí no hay límite de veces: imprime los tickets que necesites, hasta completar la cantidad de productos de la venta. Elige cuántos y toca Imprimir.', do: 'Toca «Imprimir»', audio: 'r6', target: '#ov-tk-btn',
          pre() { shot('43', null); p43(true, 0); $('#ov-tk').hidden = false; $('#ov-tk-n').textContent = '3'; $('#ov-tk-sub').textContent = 'Venta de 3 unidades · máximo 3'; },
          async act() { $('#ov-tk').hidden = true; p43(true, 3); await pToast('3 tickets de cambio enviados a imprimir'); } },
        { t: '¡Listo!', say: 'Eso es todo. Recuerda: la boleta se reimprime una sola vez, salvo que el administrador configure otra cosa, y los tickets de cambio los puedes imprimir según la cantidad de productos.', do: 'Listo. Toca «Terminar» cuando quieras.', audio: 'r7', target: null, last: true,
          pre() { shot('43', null, [1000, 720, 900]); p43(true, 3); } }
      ],
    },
    pos: {
      html: posHTML, w: 300, h: 640, zoom: 1.2, other: 'caja', otherLabel: 'Probar la venta en caja',
      done: 'Vendiste con el POS móvil: ingreso con tu usuario, carro, producto con variantes, checkout, pago con tarjeta y boleta electrónica. Además sabes imprimir tickets de cambio y reimprimir la boleta (una vez, según lo que configure el administrador).',
      steps: [
        { t: 'Abre la app', say: 'Ahora el POS móvil. Enciende el equipo y toca la app Mobile One.', do: 'Toca «Mobile One»', audio: 'pm1', scr: 'home', target: '#t-app' },
        { t: 'Asocia la tienda (solo la primera vez)', say: 'La primera vez, un supervisor asocia el equipo a la tienda: toca Ingresar con código QR y escanea el código de la tienda, que está en el BackOffice.', do: 'Toca «Ingresar con código QR»', audio: 'pm2', scr: 'tienda', target: '#t-qrtienda',
          async act() { showScr('scan'); await wait(1700); } },
        { t: 'Inicia sesión como vendedor', say: 'Ahora inicia sesión como vendedor. Puedes escanear tu código QR, o escribir tu usuario y contraseña. Toca Iniciar sesión.', do: 'Toca «Iniciar sesión»', audio: 'pm3', scr: 'login', target: '#t-login',
          pre() { $('#f-user').innerHTML = '<span class="ph">Usuario</span>'; $('#f-pass').innerHTML = '<span class="ph">Contraseña</span>'; },
          async act() { $('#f-user').textContent = 'vendedor.globex'; await wait(450); $('#f-pass').textContent = '••••••••'; await wait(600); } },
        { t: 'Abre un carro', say: 'Aquí ves tus carros activos. Para vender, toca Nuevo carro.', do: 'Toca «Nuevo carro»', audio: 'pm4', scr: 'carros', target: '#t-nuevo' },
        { t: 'Busca el producto', say: 'El carro está vacío. Agrega productos escaneándolos, o buscándolos por nombre o SKU. Toca Buscar.', do: 'Toca «Buscar»', audio: 'pm5', scr: 'vacio', target: '#t-buscar' },
        { t: 'Elige el producto', say: 'Busca por nombre o SKU. Toca el más de la Polera básica de algodón.', do: 'Toca el «+» de «Polera básica algodón»', audio: 'pm6', scr: 'buscar', target: '#t-add' },
        { t: 'Elige la variante', say: 'Elige la variante y la cantidad. Toca el más de la talla M.', do: 'Toca el «+» de «Talla M»', audio: 'pm7', scr: 'var', target: '#t-plus', pre() { $('#vq').textContent = '0'; $('#t-addcart').disabled = true; $('#t-addcart').textContent = 'Agregar al carrito'; },
          act() { $('#vq').textContent = '1'; $('#t-addcart').disabled = false; $('#t-addcart').textContent = 'Agregar al carrito (1)'; return wait(400); } },
        { t: 'Agrégalo al carro', say: 'Toca Agregar al carrito.', do: 'Toca «Agregar al carrito (1)»', audio: 'pm8', scr: 'var', target: '#t-addcart', pre() { $('#vq').textContent = '1'; $('#t-addcart').disabled = false; $('#t-addcart').textContent = 'Agregar al carrito (1)'; } },
        { t: 'Revisa el carro', say: 'Aquí está tu carro, con el producto y su descuento. Cuando esté todo, toca Checkout.', do: 'Toca «Checkout»', audio: 'pm9', scr: 'carro', target: '#t-checkout' },
        { t: 'Elige el medio de pago', say: 'En el checkout ves el resumen de la venta. Elige el medio de pago: toca Tarjeta.', do: 'Toca «Tarjeta»', audio: 'pm10', scr: 'check', target: '#t-tarjeta', pre() { payReset(); },
          act() { $('#modal-monto').hidden = false; return wait(300); } },
        { t: 'Confirma el monto', say: 'Confirma el monto a cobrar con tarjeta y toca Agregar.', do: 'Toca «Agregar»', audio: 'pm11', scr: 'check', target: '#t-agregar', pre() { payReset(); $('#modal-monto').hidden = false; },
          act() { $('#modal-monto').hidden = true; payAdded(); return wait(300); } },
        { t: 'Termina el cobro', say: 'Toca Terminar cobro con tarjeta.', do: 'Toca «Terminar cobro con tarjeta»', audio: 'pm12', scr: 'check', target: '#t-terminar', pre() { payReset(); payAdded(); },
          act() { showScr('opere'); $('#op-note').textContent = 'Esperando la tarjeta del cliente…'; return wait(500); } },
        { t: 'El cliente paga', say: 'El cliente acerca o inserta su tarjeta en el equipo. Toca el equipo para simular el pago.', do: 'Toca el equipo', audio: 'pm13', scr: 'opere', target: '#t-pinpad', pre() { $('#op-note').textContent = 'Esperando la tarjeta del cliente…'; },
          async act() { $('#op-note').textContent = 'Procesando…'; await wait(1200); } },
        { t: '¡Venta lista! Tickets de cambio', say: '¡Listo! La venta quedó completada, con su boleta electrónica. Abajo tienes Imprimir y Tickets de cambio. El ticket de cambio es el comprobante que le entregas al cliente por cada producto. Toca Tickets de cambio.', do: 'Toca «Tickets de cambio»', audio: 'pm14', scr: 'pfin', target: '#t-tickets', pre() { tkReset(); },
          act() { $('#modal-tk').hidden = false; return wait(300); } },
        { t: 'Elige cuántos imprimir', say: 'Elige cuántos tickets imprimir. Puedes imprimir los que quieras, según la cantidad de productos. Esta venta tiene una unidad, así que uno. Toca Imprimir.', do: 'Toca «Imprimir»', audio: 'pm15', scr: 'pfin', target: '#t-tk-print', pre() { tkReset(); $('#modal-tk').hidden = false; },
          act() { $('#modal-tk').hidden = true; $('#tk-cnt').hidden = false; $('#tk-cnt').textContent = 'Tickets de cambio: impresos 1 de 1'; toast('Ticket de cambio enviado a imprimir'); return wait(500); } },
        { t: 'Reimprime la boleta', say: 'Para reimprimir la boleta, toca Imprimir. De forma estándar, una boleta se puede reimprimir una sola vez. El administrador de la tienda puede configurar ese límite.', do: 'Toca «Imprimir»', audio: 'pm16', scr: 'pfin', target: '#t-reimp', pre() { tkReset(); $('#tk-cnt').hidden = false; $('#tk-cnt').textContent = 'Tickets de cambio: impresos 1 de 1'; },
          act() { const b = $('#t-reimp'); b.disabled = true; b.textContent = 'Reimpresa ✓'; toast('Boleta reimpresa'); return wait(500); } },
        { t: '¡Listo!', say: 'Eso es todo. La boleta se reimprime una sola vez, salvo que el administrador configure otra cosa, y los tickets de cambio los imprimes según la cantidad de productos. Para atender al siguiente cliente, toca Nueva venta.', do: 'Listo. Toca «Terminar» cuando quieras.', audio: 'pm17', scr: 'pfin', target: null, last: true, pre() { tkReset(); $('#tk-cnt').hidden = false; $('#tk-cnt').textContent = 'Tickets de cambio: impresos 1 de 1'; const b = $('#t-reimp'); b.disabled = true; b.textContent = 'Reimpresa ✓'; } }
      ],
    },
  };
  function tkReset() { $('#modal-tk').hidden = true; $('#tk-cnt').hidden = true; const b = $('#t-reimp'); b.disabled = false; b.textContent = 'Imprimir'; }
  function payReset() { $('#modal-monto').hidden = true; $('#pay-lines').innerHTML = ''; $('#pay-tiles').hidden = false; $('#t-terminar').disabled = true; }
  function payAdded() { $('#pay-lines').innerHTML = '<div class="pl"><span><b>Tarjeta 1</b><small>Pago con tarjeta</small></span><b>$8.991</b></div>'; $('#pay-tiles').hidden = true; $('#t-terminar').disabled = false; }

  /* ───────────── Motor ───────────── */
  const voice = $('#voice'), ring = $('#ring'), nudge = $('#nudge'), orb = $('#orb');
  let flowKey = null, flow = null, idx = 0, busy = false, sound = localStorage.getItem('m1-tut-sound') !== 'off';
  const setSound = (on) => { sound = on; localStorage.setItem('m1-tut-sound', on ? 'on' : 'off'); const b = $('#btn-sound'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', 'Voz de la guía: ' + (on ? 'activada' : 'silenciada')); if (!on) stopVoice(); };

  function view(name) {
    ['home', 'player', 'done'].forEach((n) => { $('#' + n).hidden = n !== name; });
    window.scrollTo({ top: 0 });
  }
  function stopVoice() { voice.pause(); orb.classList.remove('is-talking'); const oi = $('#orb-intro'); oi && oi.classList.remove('is-talking'); }
  function say(name, force) {
    stopVoice();
    const state = $('#state');
    if (!sound && !force) { state.textContent = 'Voz silenciada'; return; }
    voice.src = `audio/${name}.m4a?v=2`;
    voice.onplay = () => { orb.classList.add('is-talking'); state.textContent = 'Hablando…'; };
    voice.onended = () => { orb.classList.remove('is-talking'); state.textContent = 'Tu turno'; };
    voice.onerror = () => { orb.classList.remove('is-talking'); state.textContent = 'Lee el texto y sigue'; };
    voice.play().catch(() => { state.textContent = 'Toca ↻ Repetir para escuchar'; });
  }

  function fit() {
    if (!flow) return;
    const stage = $('#stage'), avail = stage.clientWidth - (innerWidth < 560 ? 16 : 36);
    const maxH = Math.max(380, innerHeight - 210);
    const s = Math.min(flow.zoom || 1, avail / flow.w, maxH / flow.h);
    $('#fit').style.width = flow.w * s + 'px'; $('#fit').style.height = flow.h * s + 'px';
    $('#device').style.transform = `scale(${s})`;
    placeRing();
  }
  function placeRing() {
    const step = flow && flow.steps[idx];
    const el = step && step.target && $(step.target, $('#device'));
    if (!el || !el.offsetParent) { ring.hidden = true; return; }
    const r = el.getBoundingClientRect(), s = $('#stage').getBoundingClientRect(), pad = 4;
    Object.assign(ring.style, { left: r.left - s.left - pad + 'px', top: r.top - s.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    ring.hidden = false;
  }

  function buildProgress() {
    const p = $('#progress'); p.innerHTML = flow.steps.map(() => '<i></i>').join('');
    p.setAttribute('aria-valuemax', flow.steps.length);
  }
  function go(i) {
    idx = Math.max(0, Math.min(flow.steps.length - 1, i)); busy = false;
    const step = flow.steps[idx];
    step.pre && step.pre();
    showScr(step.scr);
    $('#g-title').textContent = step.t; $('#g-text').textContent = step.say; $('#g-do').textContent = step.do;
    $('#count').textContent = `Paso ${idx + 1} de ${flow.steps.length}`;
    $('#progress').setAttribute('aria-valuenow', idx + 1);
    $$('#progress i').forEach((b, k) => { b.classList.toggle('is-done', k < idx); b.classList.toggle('is-now', k === idx); });
    $('#btn-prev').disabled = idx === 0;
    $('#btn-skip').textContent = step.last ? 'Terminar ✓' : 'Saltar →';
    nudge.hidden = true; ring.hidden = true; ring.classList.remove('is-in', 'shake');
    clearTimeout(go._t);
    /* el aro aparece solo cuando la pantalla terminó de moverse (zoom y animación de entrada) */
    go._t = setTimeout(() => { placeRing(); ring.classList.add('is-in'); const t = step.target && $(step.target, $('#device')); if (t) t.focus({ preventScroll: true }); }, 700);
    say(step.audio);
  }
  async function complete() {
    const step = flow.steps[idx];
    if (busy) return; busy = true; stopVoice(); clearTimeout(go._t); ring.hidden = true; ring.classList.remove('is-in');
    if (step.act) await step.act();
    await wait(250);
    next();
  }
  function next() { if (flow.steps[idx].last) return finish(); go(idx + 1); }
  function finish() {
    stopVoice();
    $('#done-text').textContent = flow.done;
    $('#btn-other').textContent = flow.otherLabel + ' →';
    view('done');
  }

  function start(key) {
    flowKey = key; flow = FLOWS[key];
    $('#device').innerHTML = flow.html;
    $('#device').style.width = flow.w + 'px'; $('#device').style.height = flow.h + 'px';
    buildProgress(); view('player'); fit(); go(0);
  }
  function home() { stopVoice(); flow = null; view('home'); }

  /* ───────────── Eventos ───────────── */
  $$('[data-flow]').forEach((b) => b.addEventListener('click', () => start(b.dataset.flow)));
  $$('[data-go="home"]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); home(); }));
  $('#btn-other').addEventListener('click', () => start(flow.other));
  $('#btn-again').addEventListener('click', () => start(flowKey));
  $('#btn-intro').addEventListener('click', () => { stopVoice(); voice.src = 'audio/intro.m4a?v=2'; const o = $('#orb-intro'); voice.onplay = () => o.classList.add('is-talking'); voice.onended = voice.onerror = () => o.classList.remove('is-talking'); voice.play().catch(() => {}); });
  $('#btn-sound').addEventListener('click', () => setSound(!sound));
  $('#btn-prev').addEventListener('click', () => { if (flow) go(idx - 1); });
  $('#btn-skip').addEventListener('click', () => { if (!flow) return; next(); });
  $('#btn-replay').addEventListener('click', () => { if (flow) say(flow.steps[idx].audio, true); });

  $('#device').addEventListener('click', (e) => {
    if (!flow || busy) return;
    const step = flow.steps[idx];
    if (!step.target) return;
    if (e.target.closest(step.target)) { complete(); return; }
    if (e.target.closest('button, .shot')) {
      nudge.hidden = false; ring.classList.remove('shake'); void ring.offsetWidth; ring.classList.add('shake'); ring.addEventListener('animationend', () => ring.classList.remove('shake'), { once: true });
      clearTimeout(nudge._t); nudge._t = setTimeout(() => { nudge.hidden = true; }, 1800);
    }
  });
  addEventListener('resize', fit);
  addEventListener('keydown', (e) => {
    if (!flow || $('#player').hidden) { if (e.key === 'Escape' && !$('#done').hidden) home(); return; }
    if (e.key === 'ArrowRight') $('#btn-skip').click();
    else if (e.key === 'ArrowLeft') $('#btn-prev').click();
    else if (e.key === 'Escape') home();
  });
  setSound(sound);
})();
