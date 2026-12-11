(function () {
  const { site, $, el, initials } = window.TKB;

  // About
  site.about.text.forEach((p) => $(".about-paras").appendChild(el("p", "", p)));
  site.about.stats.forEach((s) => {
    const card = el("div", "stat");
    card.appendChild(el("strong", "", s.value));
    card.appendChild(el("span", "", s.label));
    $(".stats").appendChild(card);
  });
  site.about.festivals.forEach((f) => {
    const card = el("div", "festival");
    card.appendChild(el("span", "festival-icon", f.icon));
    card.appendChild(el("h3", "", f.name));
    card.appendChild(el("p", "", f.text));
    $(".festivals").appendChild(card);
  });

  // Recent event: a short summary; the full write-up is on its own page
  $(".event-text").appendChild(el("p", "", site.event.text[0]));

  // Committee
  site.committee.officers.forEach((o) => {
    const card = el("article", "officer");
    card.appendChild(el("span", "monogram", initials(o.name)));
    card.appendChild(el("p", "role", o.role));
    card.appendChild(el("h3", "", o.name));
    $(".officers").appendChild(card);
  });
  site.committee.culture.members.forEach((m) => {
    const li = el("li");
    li.appendChild(el("span", "monogram small", initials(m)));
    li.appendChild(el("span", "", m));
    $(".culture-list").appendChild(li);
  });

  // Contact
  site.contacts.forEach((c) => {
    const li = el("li", "contact-card");
    li.appendChild(el("span", "monogram small", initials(c.name)));
    const info = el("div", "contact-info");
    info.appendChild(el("strong", "", c.name));
    info.appendChild(el("span", "contact-role", c.role));
    info.appendChild(el("span", "contact-phone", c.phone));
    li.appendChild(info);
    const actions = el("div", "contact-actions");
    const call = el("a", "pill", "Call");
    call.href = `tel:${c.tel}`;
    const wa = el("a", "pill pill-wa", "WhatsApp");
    wa.href = `https://wa.me/${(c.whatsapp || c.tel).replace(/\D/g, "")}`;
    wa.target = "_blank";
    wa.rel = "noopener";
    actions.append(call, wa);
    li.appendChild(actions);
    $(".contact-cards").appendChild(li);
  });
  $(".fb-link").href = site.facebook;
  $(".ig-link").href = site.instagram;
  $(".group-link").href = site.googleGroup;

  // Hero background loop (muted). Skipped for reduced motion.
  const heroVideo = $(".hero-video");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.src = site.hero.video;
    heroVideo.addEventListener("canplay", () => heroVideo.classList.add("is-ready"), { once: true });
  }
})();
