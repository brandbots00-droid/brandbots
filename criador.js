/* Seção do criador: os bots sentam nos ombros, espiam por trás e trocam de lugar.
   A foto não é alterada. Os pontos vêm de data-apoio1, data-apoio2 (ombro ou mão) e data-atras, em fração da foto. */
const cena = document.querySelector("#criador .crc"), foto = cena?.querySelector("img"), tela = cena?.querySelector("canvas");
const v = new URL(import.meta.url).search;
const lim = (n, a, b) => Math.min(b, Math.max(a, n));

const monta = async () => {
  const { World, NAMES, pronto, sombra } = await import("./agents.js" + v);
  await Promise.all([pronto, foto.decode().catch(() => {})]);

  class Criador extends World {
    fit() {
      const w = this.w = this.cv.clientWidth || 600, h = this.h = this.cv.clientHeight || 600;
      const k = this.k = Math.min(devicePixelRatio || 1, 2);
      this.cv.width = Math.round(w * k); this.cv.height = Math.round(h * k);
      this.c.setTransform(k, 0, 0, k, 0, 0);
      const fh = foto.offsetHeight, fw = foto.offsetWidth;
      this.f = { x: (w - fw) / 2, y: h - fh, w: fw, h: fh };
      const apoio = (nome, S, extra) => {
        const [x, y] = foto.dataset[nome].split(",").map(Number);
        return { x: this.f.x + fw * x, y: this.f.y + fh * y, S, foto: 1, ...extra };
      };
      const B = Math.min(w * .27, fh * .31), chao = (x, m, y) => ({ x: w * x, y: h - fh * y, S: B * m });
      this.pontos = {
        apoio1: apoio("apoio1", fh * .23, { preso: 1 }),
        apoio2: apoio("apoio2", fh * .23, { preso: 1 }),
        atras: apoio("atras", fh * .26, { tras: 1 }),
        c1: chao(.13, 1, .035), c2: chao(.37, .92, .02), c3: chao(.62, .96, .03), c4: chao(.87, 1, .02)
      };
      this.onde ??= { Hexa: "apoio2", Rolando: "apoio1", Astro: "atras", Quadra: "c1", Ponta: "c2", Fatia: "c3", Pipa: "c4" };
      for (const g of this.g) if (!g.voo) this.poe(g);
      this.draw(0);
    }
    poe(g) { const p = this.pontos[this.onde[g.name]]; g.x = p.x; g.y = p.y; g.S = p.S; }
    quem(ponto) { return this.g.find(g => this.onde[g.name] == ponto); }

    /* Dois bots trocam de lugar com um salto em arco. */
    troca(a, b) {
      if (!a || !b || a == b || a.voo || b.voo || a.held || b.held) return;
      const pa = this.onde[a.name], pb = this.onde[b.name];
      this.onde[a.name] = pb; this.onde[b.name] = pa;
      if (this.calm) { this.poe(a); this.poe(b); return this.draw(0); }
      [[a, pa, pb, 0], [b, pb, pa, .16]].forEach(([g, de, para, espera]) => {
        g.voo = { t: -espera, de, para, x: g.x, y: g.y, S: g.S }; g.empurra(.7);
      });
      this.olha = { g: a, f: 1, ate: this.t + 1.2 };
      this.prox = 2.6 + Math.random() * 1.6;
    }
    voa(dt) {
      for (const g of this.g) {
        const o = g.voo; if (!o) continue;
        o.t += dt;
        const p = this.pontos[o.para], t = lim((o.t - .16) / .78, 0, 1);
        g.x = o.x + (p.x - o.x) * t; g.S = o.S + (p.S - o.S) * t;
        g.y = o.y + (p.y - o.y) * t - 4 * (g.S * .55 + Math.abs(p.y - o.y) * .22) * t * (1 - t);
        if (t == 1) { g.voo = null; this.poe(g); g.empurra(1); g.vx.s -= Math.sign(p.x - o.x) * 1.4; }
      }
    }
    agita(dt) {
      if (this.g.some(g => g.in < 1 || g.voo || g.held) || (this.prox -= dt) > 0) return;
      const solo = this.quem("c" + (1 + (Math.random() * 4 | 0)));
      this.vez = ((this.vez ?? -1) + 1) % 5;
      if (this.vez == 3) this.troca(this.quem("apoio2"), this.quem("apoio1"));
      else if (this.vez == 1) { this.g.forEach(g => setTimeout(() => g.voo || g.pula(g.S * .14), Math.random() * 500)); this.prox = 2.2; }
      else this.troca(solo, this.quem(["apoio2", , "apoio1", , "atras"][this.vez]));
    }
    act(nome) {
      const g = this.g.find(o => o.name == nome), m = this.quem("apoio2");
      if (g != m) return this.troca(g, m);
      if (!this.calm && g.p < 0) g.p = 0;
    }
    camada(g) {
      const o = g.voo, p = this.pontos[o ? (o.t < .5 ? o.de : o.para) : this.onde[g.name]];
      return p.tras ? 0 : o || g.held ? 3 : p.preso ? 1 : 2;
    }
    pousada(g) {
      const im = sombra(g.i), k = this.k / 2; if (!im || g.voo) return;
      const s = this.ap ??= document.createElement("canvas"), x = s.getContext("2d");
      const W = g.S * 1.5, H = g.S * .42;
      s.width = Math.ceil(W * k); s.height = Math.ceil(H * 2 * k); x.scale(k, k);
      x.drawImage(im, 0, H * .5, W, H);
      x.globalCompositeOperation = "destination-in";
      const X = g.x - W / 2, Y = g.y - H;
      x.drawImage(foto, this.f.x + this.dx_ - X, this.f.y - Y, this.f.w, this.f.h);
      this.c.drawImage(s, X, Y, W, H * 2);
    }
    draw(i = 0) {
      if (!this.pontos) return;
      const c = this.c, f = this.f;
      if (this.ptr[2] && (this.solta -= i) < 0) this.ptr[2] = 0;
      const alvo = this.ptr[2] && !this.calm ? lim((this.ptr[0] / this.w - .5) * -14, -7, 7) : 0;
      this.dx_ = (this.dx_ || 0) + (alvo - (this.dx_ || 0)) * Math.min(1, i * 4);
      foto.style.setProperty("--px", this.dx_.toFixed(2) + "px");
      if (i && !this.calm) { this.voa(i); this.agita(i); }
      c.clearRect(0, 0, this.w, this.h);
      const fila = this.g.map(g => [this.camada(g), g]).sort((a, b) => a[0] - b[0] || a[1].y - b[1].y);
      const pinta = g => {
        const p = this.pontos[this.onde[g.name]], base = g.x;
        if (g.in < 1) g.in = this.calm ? 1 : Math.min(1, g.in + i * 1.7);
        if (p.foto && !g.voo) g.x += this.dx_ * (p.tras ? .4 : 1);
        if (i || !g.q) this.anda(g, i || .001);
        const l = lim(g.in, 0, 1);
        if (l > 0) {
          g.sem = p.foto || g.voo;
          if (p.preso) this.pousada(g);
          const n = g.in; g.in = l * l * (3 - 2 * l); g.pinta(c, this.k); g.in = n;
        }
        g.x = base;
      };
      let k = 0;
      for (; k < fila.length && !fila[k][0]; k++) pinta(fila[k][1]);
      /* Quem está atrás some onde a foto cobre. */
      c.globalAlpha = 1; c.globalCompositeOperation = "destination-out";
      c.drawImage(foto, f.x + this.dx_, f.y, f.w, f.h);
      c.globalCompositeOperation = "source-over";
      for (; k < fila.length; k++) { c.globalAlpha = 1; pinta(fila[k][1]); }
      c.globalAlpha = 1;
      if (i && !this.calm && (this.idle -= i) < 0) {
        this.idle = 2 + Math.random() * 2;
        const livres = this.g.filter(g => g.p < 0 && !g.voo && !g.held && this.onde[g.name][0] == "c");
        if (livres.length) livres[Math.random() * livres.length | 0].p = 0;
      }
    }
  }
  window.gbCriador = new Criador(tela, NAMES);
};

if (cena) {
  const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); monta().catch(() => {}); } }, { rootMargin: "500px" });
  io.observe(cena);
}
