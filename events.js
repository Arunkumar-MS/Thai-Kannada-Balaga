(function () {
  const { site, $, el } = window.TKB;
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
  feature.appendChild(body);

  // Earlier events
  site.past.forEach((p) => {
    const card = el("article", "past-card");
    card.appendChild(el("span", "when", p.when));
    card.appendChild(el("h3", "", p.name));
    card.appendChild(el("p", "", p.text));
    $(".past-grid").appendChild(card);
  });
})();
