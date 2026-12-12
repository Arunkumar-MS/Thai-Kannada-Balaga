(function () {
  const { site, $, el } = window.TKB;

  // Overview
  site.event.text.forEach((p) => $(".event-text").appendChild(el("p", "", p)));

  // Programme
  site.schedule.forEach((s) => {
    const li = el("li", s.highlight ? "is-highlight" : "");
    li.appendChild(el("span", "time", s.time));
    li.appendChild(el("span", "item", s.item));
    $(".timeline").appendChild(li);
  });
  site.cultural.evening.forEach((p) => {
    const li = el("li");
    li.appendChild(el("span", "time", p.time));
    li.appendChild(el("h4", "", p.item));
    li.appendChild(el("p", "", p.by));
    $(".performances").appendChild(li);
  });

  // Sevas offered
  site.sevas.forEach((s) => {
    const card = el("article", "seva-card" + (s.highlight ? " is-highlight" : ""));
    card.appendChild(el("h3", "", s.name));
    const meta = el("div", "seva-meta");
    meta.appendChild(el("span", "seva-amount", s.amount || "Contribution on request"));
    meta.appendChild(el("span", "seva-time", s.time));
    card.appendChild(meta);
    card.appendChild(el("p", "", s.about));
    if (s.significance) card.appendChild(el("p", "", s.significance));
    card.appendChild(el("p", "", s.join));
    $(".seva-grid").appendChild(card);
  });
  site.sponsorSevas.forEach((s) => {
    const li = el("li");
    li.appendChild(el("strong", "", s.name));
    li.appendChild(el("span", "", s.time));
    $(".sponsor-seva-list").appendChild(li);
  });

  // Sponsors and thanks
  site.sponsors.forEach((group) => {
    const card = el("article", "sponsor-group" + (group.featured ? " is-featured" : ""));
    card.appendChild(el("h3", "", group.seva));
    const ul = el("ul");
    group.names.forEach((n) => ul.appendChild(el("li", "", n)));
    card.appendChild(ul);
    $(".sponsor-list").appendChild(card);
  });
  site.gratitude.forEach((g) => {
    const card = el("article", "gratitude-card");
    card.appendChild(el("h3", "", g.title));
    if (g.text) card.appendChild(el("p", "", g.text));
    if (g.people) {
      const ul = el("ul", "people");
      g.people.forEach((p) => ul.appendChild(el("li", "", p)));
      card.appendChild(ul);
    }
    $(".gratitude").appendChild(card);
  });

  // Film
  const film = $(".film-inline");
  film.poster = site.hero.filmPoster;
  film.src = site.hero.film;
  const thanks = $(".film-thanks");
  thanks.poster = site.hero.thanksPoster;
  thanks.src = site.hero.thanks;
})();
