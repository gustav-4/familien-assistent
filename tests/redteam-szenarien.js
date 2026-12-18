// Automatisch erzeugt vom Red-Team (claude-fable-5) am 2026-12-18T06:03:40.918Z
// NICHT von Hand pflegen - wird bei jedem Lauf ueberschrieben.
pruefe("RT3-01 'Tschüss' (Umlaut) beendet die App", erkenneKommando("Tschüss")?.typ === "app_ende");
pruefe("RT3-02 'auf wiedersehen' beendet die App", erkenneKommando("auf wiedersehen")?.typ === "app_ende");
pruefe("RT3-03 restzeitAnsageFaellig(300) ist Minutenansage (Grenzwert genau 300)", restzeitAnsageFaellig(300) === true);
pruefe("RT3-04 restzeitAnsageFaellig(301) faellt in den 2-Minuten-Takt und ist bei 301 stumm", restzeitAnsageFaellig(301) === false);
pruefe("RT3-05 Zutat '3 2er Packungen' - Zahl im Namen wird nicht falsch ersetzt", (() => { const ing = { qty: 3, unit: "Stück", name: "2er Packungen" }; const result = smartQty(ing, 1); return result === "3 2er Packungen"; })());
pruefe("RT3-06 smartQty mit Faktor 0 liefert 0 Stueck, kein NaN", (() => { const ing = { qty: 4, unit: "Stück", name: "Eier" }; const r = smartQty(ing, 0); return !r.includes("NaN") && r.startsWith("0"); })());
pruefe("RT3-07 parseArtikelListe mit nur Floskeln ergibt leere Liste", parseArtikelListe("bitte und danke").length === 0);
pruefe("RT3-08 isoTag gibt korrektes Format mit fuehrender Null fuer Tag und Monat", (() => { const d = new Date(2024, 0, 5); return isoTag(d) === "2024-01-05"; })());
pruefe("RT3-01 Grossschreibung und Satzzeichen: 'MIKROFON AUS!' schaltet das Mikro ab", (erkenneKommando("MIKROFON AUS!") || {}).typ === "mikro_aus");
pruefe("RT3-02 Aussagesatz ohne Fragezeichen 'kaufen wir am samstag zusammen ein' ist KEIN Einkaufsbefehl", erkenneKommando("kaufen wir am samstag zusammen ein") === null);
pruefe("RT3-03 Verneinung 'das soll nicht auf die liste' darf NICHT als auf_liste erkannt werden", (erkenneKommando("das soll nicht auf die liste") || {}).typ !== "auf_liste");
pruefe("RT3-04 Mehrere Floskeln hintereinander: 'bitte noch milch' ergibt nur den Artikel 'milch'", JSON.stringify(parseArtikelListe("bitte noch milch")) === JSON.stringify(["milch"]));
pruefe("RT3-05 Dezimalzahl in unbekannter Einheit wird deutsch mit Komma gesprochen: '0,3 Prise Salz'", smartQty({qty:0.3, unit:"Prise", name:"Salz"}, 1) === "0,3 Prise Salz");
pruefe("RT3-06 Zutatenname mit Zahl: '5-Minuten-Eier' bleibt bei Faktor 1 unverfaelscht ohne Groessen-Hinweis", smartQty({qty:2, unit:"Stück", name:"5-Minuten-Eier"}, 1) === "2 5-Minuten-Eier");
pruefe("RT3-07 Sieben verschachtelte Klammerebenen: nach der Saeuberung bleibt KEINE Klammer uebrig", !/[()]/.test(ttsSaeubern("(((((((tief)))))))")));
pruefe("RT3-08 Alter als String '0' zaehlt wie Zahl 0 als Kleinkind (0.5), nicht als Erwachsener", personenAequivalent({alter:"0", geschlecht:"m"}) === 0.5);
