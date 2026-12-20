// tema ve dil secimini sayfalar arasi hatirlamak icin
var temaKutusu = document.getElementById("tema-sec");
var dilKutusu = document.getElementById("dil-sec");

// kayitli tema varsa uygula
if (temaKutusu) {
    if (localStorage.getItem("tema") === "acik") {
        temaKutusu.checked = true;
    }
    temaKutusu.addEventListener("change", function () {
        if (temaKutusu.checked) {
            localStorage.setItem("tema", "acik");
        } else {
            localStorage.setItem("tema", "koyu");
        }
    });
}

// kayitli dil varsa uygula
if (dilKutusu) {
    if (localStorage.getItem("dil") === "en") {
        dilKutusu.checked = true;
    }
    dilKutusu.addEventListener("change", function () {
        if (dilKutusu.checked) {
            localStorage.setItem("dil", "en");
        } else {
            localStorage.setItem("dil", "tr");
        }
    });
}

// akici ve hareketli mouse imleci (sadece fare kullanan cihazlarda)
if (window.matchMedia("(pointer: fine)").matches) {
    var nokta = document.createElement("div");
    var halka = document.createElement("div");
    nokta.className = "imlec-nokta";
    halka.className = "imlec-halka";
    document.body.appendChild(nokta);
    document.body.appendChild(halka);
    document.body.classList.add("ozel-imlec-aktif");

    var hedefX = window.innerWidth / 2;
    var hedefY = window.innerHeight / 2;
    var halkaX = hedefX;
    var halkaY = hedefY;

    document.addEventListener("mousemove", function (e) {
        hedefX = e.clientX;
        hedefY = e.clientY;
        nokta.style.left = hedefX + "px";
        nokta.style.top = hedefY + "px";
        nokta.style.opacity = "1";
        halka.style.opacity = "1";
    });

    document.addEventListener("mouseleave", function () {
        nokta.style.opacity = "0";
        halka.style.opacity = "0";
    });

    // halka fareyi yumusakca takip eder
    function takipEt() {
        halkaX += (hedefX - halkaX) * 0.16;
        halkaY += (hedefY - halkaY) * 0.16;
        halka.style.left = halkaX + "px";
        halka.style.top = halkaY + "px";
        requestAnimationFrame(takipEt);
    }
    takipEt();

    // tiklanabilir alanlarda halkayi buyut
    var tiklanabilir = "a, button, label, summary, input, select, textarea";
    document.addEventListener("mouseover", function (e) {
        if (e.target.closest(tiklanabilir)) {
            halka.classList.add("imlec-buyuk");
            nokta.classList.add("imlec-buyuk");
        }
    });
    document.addEventListener("mouseout", function (e) {
        if (e.target.closest(tiklanabilir)) {
            halka.classList.remove("imlec-buyuk");
            nokta.classList.remove("imlec-buyuk");
        }
    });

    document.addEventListener("mousedown", function () {
        halka.classList.add("imlec-basili");
    });
    document.addEventListener("mouseup", function () {
        halka.classList.remove("imlec-basili");
    });
}

// kaydirirken yumusak gorunme animasyonu
if ("IntersectionObserver" in window) {
    var hedefler = document.querySelectorAll(".kart, .stat-card, .album-kutu, .explore-ust, .elysian-tablo, .form-kutu, .bilgi-panel, .split-sol, .intro-sol, .intro-madde");
    for (var i = 0; i < hedefler.length; i++) {
        hedefler[i].classList.add("gorunur-hazir");
        hedefler[i].style.transitionDelay = ((i % 4) * 55) + "ms";
    }
    var gozlemci = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("gorundu");
                gozlemci.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    hedefler.forEach(function (el) {
        gozlemci.observe(el);
    });
}

// demo formu mailto ile gonderildiginde e-postayi duzenli hazirla
var demoFormu = document.getElementById("demo-formu");
if (demoFormu && demoFormu.getAttribute("action").indexOf("mailto:") === 0) {
    demoFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        var hedefMail = demoFormu.getAttribute("action").replace("mailto:", "");
        var sanatci = document.getElementById("demo-sanatci").value.trim();
        var email = document.getElementById("demo-email").value.trim();
        var parca = document.getElementById("demo-parca").value.trim();
        var turSelect = document.getElementById("demo-tur");
        var tur = turSelect.options[turSelect.selectedIndex].text;
        var link = document.getElementById("demo-link").value.trim();
        var not = document.getElementById("demo-not").value.trim();
        var onay = document.getElementById("demo-onay").checked ? "Evet" : "Hayır";

        var konu = "Yeni Demo Başvurusu - " + parca + " (" + sanatci + ")";
        var govde = [
            "highNlofty — Yeni Demo Başvurusu",
            "--------------------------------",
            "Sanatçı Adı: " + sanatci,
            "E-posta: " + email,
            "Parça Adı: " + parca,
            "Tür: " + tur,
            "Demo Linki: " + link,
            "Not: " + (not || "-"),
            "Yayınlanmamış / Özel Onayı: " + onay
        ].join("\n");

        window.location.href = "mailto:" + hedefMail
            + "?subject=" + encodeURIComponent(konu)
            + "&body=" + encodeURIComponent(govde);
    });
}

// iletisim formu mailto ile gonderildiginde e-postayi duzenli hazirla
var iletisimFormu = document.getElementById("iletisim-formu");
if (iletisimFormu && iletisimFormu.getAttribute("action").indexOf("mailto:") === 0) {
    iletisimFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        var hedefMail = iletisimFormu.getAttribute("action").replace("mailto:", "");
        var adSoyad = document.getElementById("iletisim-ad").value.trim();
        var email = document.getElementById("iletisim-email").value.trim();
        var telefon = document.getElementById("iletisim-telefon").value.trim();
        var kurum = document.getElementById("iletisim-kurum").value.trim();
        var konuSelect = document.getElementById("iletisim-konu");
        var secilenKonu = konuSelect.options[konuSelect.selectedIndex].text;
        var mesaj = document.getElementById("iletisim-mesaj").value.trim();
        var onay = document.getElementById("iletisim-onay").checked ? "Evet" : "Hayır";

        var konu = "Yeni İletişim Mesajı - " + konuSelect.value + " (" + adSoyad + ")";
        var govde = [
            "highNlofty — Yeni İletişim Mesajı",
            "----------------------------------",
            "Ad Soyad: " + adSoyad,
            "E-posta: " + email,
            "Telefon: " + (telefon || "-"),
            "Sanatçı / Kurum: " + (kurum || "-"),
            "Konu: " + secilenKonu,
            "İletişim Onayı: " + onay,
            "",
            "Mesaj:",
            mesaj
        ].join("\n");

        window.location.href = "mailto:" + hedefMail
            + "?subject=" + encodeURIComponent(konu)
            + "&body=" + encodeURIComponent(govde);
    });
}
