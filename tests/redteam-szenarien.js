// Automatisch erzeugt vom Red-Team (claude-fable-5) am 2026-12-12T15:14:38.448Z
// NICHT von Hand pflegen - wird bei jedem Lauf ueberschrieben.
pruefe("RT3-01 'mikrofon aus' -> mikro_aus", erkenneKommando("mikrofon aus")?.typ === "mikro_aus");
pruefe("RT3-02 'zuhören stopp' -> mikro_aus", erkenneKommando("zuhören stopp")?.typ === "mikro_aus");
pruefe("RT3-03 'tschüss' -> app_ende", erkenneKommando("tschüss")?.typ === "app_ende");
pruefe("RT3-04 restzeitAnsageFaellig(300) ist Minutenansage (Grenzwert exakt 300)", restzeitAnsageFaellig(300) === true);
pruefe("RT3-05 restzeitAnsageFaellig(301) faellt in 2-Min-Takt, 301 % 120 != 0 -> false", restzeitAnsageFaellig(301) === false);
pruefe("RT3-06 Zutat deren Name eine Zahl enthaelt ('Sauce 5' mit qty=5) ersetzt nicht die falsche Stelle", (() => { const ing = { qty: 5, unit: "ml", name: "Sauce 5" }; const r = { ingredients: [ing], steps: [{ text: "Gib 5 ml Sauce 5 dazu.", announce: "" }] }; const kopie = skaliereRezept(r, 2); return kopie.steps[0].text === "Gib 10 ml Sauce 5 dazu."; })());
pruefe("RT3-07 smartQty mit unit='' und sehr grosser Zahl (qty=1e9, f=1) stuerzt nicht ab", (() => { try { const ing = { qty: 1e9, unit: "", name: "Wasser" }; const res = smartQty(ing, 1); return typeof res === "string" && res.length > 0; } catch(e) { return false; } })());
pruefe("RT3-08 parseArtikelListe mit nur Floskeln ergibt leere Liste", parseArtikelListe("bitte und danke").length === 0);
pruefe("RT2-09 'mikrofon aus' -> mikro_aus", erkenneKommando("mikrofon aus") !== null && erkenneKommando("mikrofon aus").typ === "mikro_aus");
pruefe("RT2-10 'tschüss' -> app_ende (Umlaut)", erkenneKommando("tschüss") !== null && erkenneKommando("tschüss").typ === "app_ende");
pruefe("RT2-11 restzeitAnsageFaellig(300) ist Minutenansage (Grenzwert exakt 300)", restzeitAnsageFaellig(300) === true);
pruefe("RT2-12 restzeitAnsageFaellig(301) folgt dem 2-Minuten-Takt (301 % 120 !== 0 -> false)", restzeitAnsageFaellig(301) === false);
pruefe("RT2-13 smartQty Zutat deren Name eine Zahl enthaelt ('Pfeffer5') wird nicht verstuemmelt", smartQty({qty: 1, unit: "g", name: "Pfeffer5"}, 1).endsWith("Pfeffer5"));
pruefe("RT2-14 zahlVarianten ohne Dezimaltrenner liefert genau ein Element", zahlVarianten(3).length === 1);
pruefe("RT2-15 parseArtikelListe leerer String ergibt leeres Array", parseArtikelListe("").length === 0);
pruefe("RT2-16 personenAequivalent fuer Alter 14 weiblich ist 0.9", personenAequivalent({alter: 14, geschlecht: "w"}) === 0.9);
