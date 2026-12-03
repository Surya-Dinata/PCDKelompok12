


const LINKS = {
  video: "https://drive.google.com/file/d/19XvBQ_fpjO4Qt5iVOMnwsabpQC7wXx06/preview",

  poster: "img/poster.jpg",

  
  manual: "pdf/manual.pdf",

  dokumentasi: "dokumentasi.html"
};



const QUIZ = [
 {
  q:"Wereng cokelat merusak tanaman padi dengan cara...",
  o:["Memakan bulir padi","Menghisap cairan batang padi","Memotong akar padi"],
  a:1
 },
 {
  q:"Wereng dewasa dikenal tertarik pada apa di malam hari...",
  o:["Cahay lampu","Suara keras","Bau garam"],
  a:0
 },
 {
  q:"Burung apa yang paling sering memakan bulir padi di sawah...",
  o:["Burung elang","Burung hantu","Burung pipit"],
  a:2
 },
 {
  q:"Contoh cara mengusir burung di sawah adalah...",
  o:["Menambah pupuk","Orang-orangan sawah, suara, atau pantulan cahaya","Membiarkan sawah tanpa penjagaan"],
  a:1
 },
 {
  q:"Apa nama alat penghusir hama yang dirancang kelompok kami?",
  o:["Smart Pest Control","Smart Rice Harvester","Auto Irrigation"],
  a:0
 }
];

const $ = s => document.querySelector(s);
const L = "ABC";

const bird = $("#bird");
const inner = bird.firstElementChild;
const modal = $("#modal");

let cur = {x:0,y:0};
let busy = false;



const isImg = u => /\.(png|jpe?g|webp|gif)$/i.test(u);
const isPdf = u => /\.pdf($|[?#])/i.test(u);

function embed(u) {
  let m;

  if (m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/)) {
    return `<iframe src="https://drive.google.com/file/d/${m[1]}/preview" allow="autoplay" allowfullscreen></iframe>`;
  }

  if (m = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)) {
    return `<iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`;
  }

  if (/\.mp4($|[?#])/i.test(u)) {
    return `<video src="${u}" controls style="width:100%;border-radius:10px"></video>`;
  }

  return `<iframe src="${u}" allowfullscreen></iframe>`;
}

const media = src => {
  const a = [].concat(src);

  return a.map(u => {

    if (isImg(u)) {
      return `
        <img class="full"
             src="${u}"
             alt="Smart Pest Control"
             onerror="this.outerHTML='<p class=note>File gambar tidak ditemukan.</p>'">
      `;
    }

    if (isPdf(u)) {
      return `
        <iframe
          src="${u}#toolbar=1&navpanes=0"
          title="Manual Book Smart Pest Control"
          style="width:100%;height:70vh;min-height:450px;border:none;border-radius:10px;">
        </iframe>
      `;
    }

    return `<iframe src="${u}" allowfullscreen></iframe>`;

  }).join("") +

  `<p class="note">
    <a href="${a[0]}" target="_blank" rel="noopener noreferrer">
      Buka / Unduh di Tab Baru
    </a>
  </p>`;
};



const spot = (el, top) => {
  const r = el.getBoundingClientRect();

  return top
    ? {
        x:r.left+r.width*.8+scrollX,
        y:r.top-18+scrollY
      }
    : {
        x:r.left+r.width/2+scrollX,
        y:r.top+r.height/2+scrollY
      };
};

const t = p => `translate(${p.x-48}px,${p.y-34}px)`;

const home = () => spot($("#start"));

function spark(n=1) {
  const r = bird.getBoundingClientRect();

  for(let i=0;i<n;i++) {
    const s = document.createElement("div");

    s.className = "spark";
    s.style.left = r.left+scrollX+Math.random()*r.width+"px";
    s.style.top = r.top+scrollY+Math.random()*r.height+"px";
    s.style.transform = `scale(${.6+Math.random()})`;

    document.body.appendChild(s);

    setTimeout(()=>s.remove(),900);
  }
}

function fly(to, done) {
  busy = true;

  bird.classList.add("fly");

  const a = cur;
  const mid = {
    x:(a.x+to.x)/2,
    y:Math.min(a.y,to.y)-70
  };

  inner.style.transform =
    to.x >= a.x ? "scaleX(1)" : "scaleX(-1)";

  const an = bird.animate(
    [
      {transform:t(a)},
      {transform:t(mid)},
      {transform:t(to)}
    ],
    {
      duration:1500,
      easing:"ease-in-out",
      fill:"forwards"
    }
  );

  const iv = setInterval(()=>spark(2),45);

  an.onfinish = () => {
    clearInterval(iv);

    cur = to;
    bird.style.transform = t(to);

    an.cancel();

    bird.classList.remove("fly");
    inner.style.transform = "scaleX(1)";

    spark(14);
    busy = false;

    if(done) done();
  };
}

/* ===== MODAL ===== */

function open(title, html) {
  modal.querySelector("h2").textContent = title;

  $("#body").innerHTML = html;

  modal.classList.add("on");
}

function close() {
  modal.classList.remove("on");

  $("#body").innerHTML = "";

  fly(home());
}

modal.querySelector(".x").onclick = close;

modal.onclick = e => {
  if(e.target === modal) close();
};



function quiz(i=0, score=0) {

  if(i >= QUIZ.length) {

    const msg =
      score===5
      ? "Sempurna! Sawah aman berkat kamu 🌾"
      : score>=3
      ? "Bagus! Hampir jadi pakar hama 🐦"
      : "Coba lagi ya, pelajari lagi hama sawah 🐛";

    $("#body").innerHTML = `
      <p class="q">Skor kamu: ${score} / ${QUIZ.length}</p>
      <p>${msg}</p>
      <button class="btn" id="re">Ulangi</button>
    `;

    $("#re").onclick = () => quiz();

    return;
  }

  const d = QUIZ[i];

  $("#body").innerHTML =
    `<p class="note">Soal ${i+1} dari ${QUIZ.length}</p>
     <p class="q">${d.q}</p>` +

    d.o.map((x,k)=>
      `<button class="ans" data-k="${k}">
        <b>${L[k]}.</b> ${x}
      </button>`
    ).join("") +

    `<div id="fb"></div>`;

  document.querySelectorAll(".ans").forEach(b => {

    b.onclick = () => {

      const ok = +b.dataset.k === d.a;

      document.querySelectorAll(".ans").forEach(x => {
        x.disabled = true;

        if(+x.dataset.k === d.a) {
          x.classList.add("ok");
        }
      });

      if(!ok) b.classList.add("no");

      $("#fb").innerHTML = `
        <p class="note">
          ${ok ? "✅ Benar!" : "❌ Kurang tepat. Jawaban: " + L[d.a]}
        </p>
        <button class="btn" id="nx">
          ${i+1<QUIZ.length ? "Lanjut" : "Lihat skor"}
        </button>
      `;

      $("#nx").onclick = () => quiz(i+1,score+(ok?1:0));

      spark(6);
    };

  });
}



const ACT = {

  quiz: () => {
    open("Quick Quiz","");
    quiz();
  },

  video: () => {
    open(
      "Video Alat Kami",
      LINKS.video.includes("GANTI")
        ? `<p>Link video belum diisi. Ubah LINKS.video di script.js.</p>`
        : embed(LINKS.video)
    );
  },

  poster: () => {
    open("Poster",media(LINKS.poster));
  },

  manual: () => {
    open("Manual Book",media(LINKS.manual));
  },

  dokumentasi: () => {
    location.href = LINKS.dokumentasi;
  }

};



document.querySelectorAll(".opt").forEach(b => {

  b.onclick = () => {

    if(!busy && ACT[b.dataset.act]) {
      fly(spot(b,true),ACT[b.dataset.act]);
    }

  };

});



const init = () => {
  cur = home();
  bird.style.transform = t(cur);
};

addEventListener("load",init);

addEventListener("resize",() => {
  if(!busy) init();
});