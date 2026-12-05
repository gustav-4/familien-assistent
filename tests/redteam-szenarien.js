// Automatisch erzeugt vom Red-Team (claude-fable-5) am 2026-12-05T08:39:13.846Z
// NICHT von Hand pflegen - wird bei jedem Lauf ueberschrieben.
pruefe("RT3-01 personenAequivalent(null) stuerzt nicht ab", (function(){ try { personenAequivalent(null); return true; } catch (e) { return false; } })());
pruefe("RT3-02 Negatives Alter faellt auf Erwachsenen zurueck", personenAequivalent({alter:-5, geschlecht:"m"}) === 1 && personenAequivalent({alter:-5, geschlecht:"w"}) === 0.85);
pruefe("RT3-03 Zutat ohne Einheit erzeugt KEIN doppeltes Leerzeichen", smartQty({qty:2, unit:"", name:"Eier"}, 1) === "2 Eier");
pruefe("RT3-04 Sieben verschachtelte Klammern hinterlassen keine Klammerreste", (function(){ var r = ttsSaeubern("Hinweis (a (b (c (d (e (f (g)))))))"); return r.indexOf("(") === -1 && r.indexOf(")") === -1; })());
pruefe("RT3-05 Gestapelte Floskeln 'noch bitte' werden vollstaendig entfernt", JSON.stringify(parseArtikelListe("noch bitte Milch und Eier")) === JSON.stringify(["Milch","Eier"]));
pruefe("RT3-06 'kaufen wir am samstag zusammen ein' OHNE Fragezeichen ist kein Einkaufsbefehl", erkenneKommando("kaufen wir am samstag zusammen ein") === null);
pruefe("RT3-07 Typografischer Apostroph beendet die Kette: 'Das war’s!!'", istKetteEnde("Das war’s!!") === true);
pruefe("RT3-08 Negative Restzeit loest NIE eine Ansage aus", restzeitAnsageFaellig(-120) === false && restzeitAnsageFaellig(-60) === false && restzeitAnsageFaellig(-20) === false);
pruefe("RT2-10 'mikrofon aus' -> mikro_aus", erkenneKommando("mikrofon aus") !== null && erkenneKommando("mikrofon aus").typ === "mikro_aus");
pruefe("RT2-11 'tschüss' -> app_ende (Umlaut Großschreibung)", erkenneKommando("TSCHÜSS") !== null && erkenneKommando("TSCHÜSS").typ === "app_ende");
pruefe("RT2-12 restzeitAnsageFaellig(300) ist Minutenansage (Grenzwert exakt 300)", restzeitAnsageFaellig(300) === true);
pruefe("RT2-13 restzeitAnsageFaellig(1) gibt false (kein Endspurt bei 1 s)", restzeitAnsageFaellig(1) === false);
pruefe("RT2-14 smartQty Zutat deren Name eine Zahl enthaelt ('Saft 3 Liter'): qty=0 ergibt 0,25 Liter minimum", smartQty({qty:0, unit:"Liter", name:"Apfelsaft"}, 1).startsWith("0,25"));
pruefe("RT2-15 parseArtikelListe leere Zeichenkette ergibt leere Liste", parseArtikelListe("").length === 0);
pruefe("RT2-16 zahlVarianten(42) liefert nur einen Eintrag (kein Punkt enthalten)", zahlVarianten(42).length === 1);
pruefe("RT2-17 personenAequivalent fuer Alter 14 weiblich ist 0.9", personenAequivalent({alter:14, geschlecht:"w"}) === 0.9);
