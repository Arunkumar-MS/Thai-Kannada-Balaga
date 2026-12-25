(function () {
  const { site, $, el, photoButton } = window.TKB;
  const e = site.event;

  // Recent event, linking to its own page
  const feature = $(".event-feature");
  const body = el("div", "event-feature-body");
  body.appendChild(el("span", "when", e.date));
  body.appendChild(el("h2", "", e.title));
  body.appendChild(el("p", "meta", `${e.venue} · ${e.presentedBy}`));
  body.appendChild(el("p", "", e.text[0]));
  const link = el("a", "btn btn-gold", "See the full event");
  link.href = e.page;
  body.appendChild(link);
  const photo = (src, alt) => {
    const img = el("img");
    img.alt = alt;
    img.src = src;
    return img;
  };
  feature.append(photoButton(photo("assets/photos/seva-priests.webp", "Priests offering lamps during the evening seva")), body);

  // Earlier events
  site.past.forEach((p) => {
    const card = el("article", "past-card");
    card.appendChild(photoButton(photo(p.photo, p.alt)));
    card.appendChild(el("span", "when", p.when));
    card.appendChild(el("h3", "", p.name));
    card.appendChild(el("p", "", p.text));
    $(".past-grid").appendChild(card);
  });
})();
