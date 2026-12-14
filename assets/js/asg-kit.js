/* ===== Assignment walkthroughs: shared helpers + rule cards =====
   Table helpers call the engine so every highlighted cell is computed from the table data,
   not typed by hand. Data files (asg-a1.js ...) push sets into ASG.sets. */
(function () {
  const E = window.ENG;
  const ASG = window.ASG = { sets: [], rules: {}, K: {} };
  const K = ASG.K;

  /* ---------- table refs (for renderTable) ---------- */
  K.joist = (span, cs, sp) => { const r = E.floorJoist(span, cs, sp); return { id: 'TA', row: r.row, col: r.col, span }; };
  K.joistCol = (cs, sp, span) => ({ id: 'TA', col: { strap: 0, bridg: 1, both: 2 }[cs] * 3 + [12, 16, 24].indexOf(sp), span });
  K.beam = (tid, clear, L) => { const r = E.builtUp(tid, clear, L); return { id: tid, row: r.row, col: r.na ? null : r.col, span: clear }; };
  K.glulam = (st, clear, L) => { const r = E.glulam(st, clear, L); return { id: 'TK', storeys: st, row: r.row, col: r.na ? null : r.col, w: r.w, span: clear }; };
  K.steel = (st, clear, L) => { if (st > 2) return null; const r = E.steel(st, clear, L); return { id: 'TSteel', storeys: st, row: r.na ? null : r.row, col: r.na ? E.SLROWS.indexOf(E.slRow(L)) : r.col, span: clear }; };
  K.lintel = (load, S, clear) => { const r = E.lintel(load, S, clear); return { id: 'TLintel', load, row: r.na ? null : r.row, col: r.col, span: clear }; };
  K.rafter = (S, span, sp) => { const t = window.DATA.TRafter; const r = E.spanTable5(t, S, span, sp); return { id: 'TRafter', S, row: r.na ? null : r.row, col: r.col, span }; };
  K.roofJ = (S, span, sp) => { const t = window.DATA.TRoofJ; const r = E.spanTable5(t, S, span, sp); return { id: 'TRoofJ', S, row: r.na ? null : r.row, col: r.col, span }; };
  K.ceil = (span, sp) => { const r = E.ceilingJoist(span, sp); return { id: 'TC', row: r.na ? null : r.row, col: r.col, span }; };
  K.ridge = (S, span) => { const r = E.ridgeBeam(S, span); return { id: 'TL', row: r.na ? null : r.row, col: r.col, span }; };
  K.stud = (loads, len) => ({ id: 'TStud', loads, len });
  K.tall = (clad, S, len, q, roofLen) => { const r = E.tallWall(clad, S, len, q, roofLen); return { id: clad === 'brick' ? 'TTallA' : 'TTallB', S, row: r.rowI, col: r.colI }; };
  K.sb1 = city => ({ id: 'SB1', city });
  K.t984 = pub => ({ id: 'T984', pub });

  /* ---------- number formatting used in calc lines ---------- */
  K.m = x => (Math.round(x * 100 + 1e-9) / 100).toFixed(2);
  K.ft = inches => E.ftin(inches);

  /* ---------- rule cards: the conventions the answer keys use ---------- */
  ASG.rules = {
    ref: {
      t: 'How to write a code reference',
      b: `<p><b>9.23.9.9.(1)</b> reads as Part <b>9</b> · Section <b>23</b> · Subsection <b>9</b> · Article <b>9</b> · Sentence <b>(1)</b>.</p>
          <p>If the answer sits in a lettered line, add the Clause: <b>9.4.2.1.(1)(c)</b>. A roman numeral after that is a Subclause: <b>9.19.1.3.(2)(a)(i)</b>.</p>
          <p>Tables are written <b>Table 9.23.4.2-A</b>. The notes under a table are cited as <b>Table 9.23.12.3-C, Note (4)</b> (the key writes "Footnotes Table 9.23.12.3-C").</p>`
    },
    index: {
      t: 'Using the index (back of Volume 1)',
      b: `<p>The Part 9 table of contents is <i>not</i> the index. The index is at the back of Volume 1, sorted A–Z by <b>headword</b>, with indented <b>sub-entries</b>.</p>
          <p>Look up the <b>thing</b> (Joists, Stairs, Lintels, Beams), then the sub-entry (cantilevered, header, bearing). The number it gives is an Article. Flip to it. Part 9 Article numbers run in order through the book, so 9.23.9.9. comes after 9.23.9.8.</p>
          <p>The teacher's tip: pull the index out into a duotang so you can keep it open next to the code.</p>`
    },
    sizes: {
      t: 'Lumber sizes (post-it at Table 9.23.4.2-A)',
      b: `<div class="tscroll"><table class="ct"><tr><th>Nominal</th><th>Metric (code)</th><th>Actual (in)</th></tr>
          <tr><td>2x4</td><td>38 × 89</td><td>1½ × 3½</td></tr><tr><td>2x6</td><td>38 × 140</td><td>1½ × 5½</td></tr>
          <tr><td>2x8</td><td>38 × 184</td><td>1½ × 7¼</td></tr><tr><td>2x10</td><td>38 × 235</td><td>1½ × 9¼</td></tr>
          <tr><td>2x12</td><td>38 × 286</td><td>1½ × 11¼</td></tr></table></div>
          <p class="tcap">The code only uses metric sizes. A 2x10 is "38 × 235" in the tables.</p>`
    },
    convert: {
      t: 'Converting feet-inches to metres',
      b: `<p>1. Turn it into inches: feet × 12 + inches. &nbsp; 15'-6" = 15 × 12 + 6 = 186".</p>
          <p>2. Inches × 0.0254 = metres. &nbsp; 186 × 0.0254 = 4.724 m.</p>
          <p>Or: feet as a decimal × 0.3048. &nbsp; 15.5' × 0.3048 = 4.724 m. Inches × 25.4 = mm.</p>`
    },
    spantbl: {
      t: 'How to read a span table',
      b: `<p>1. Pick the right <b>table</b> (floor joists A, ceiling joists C, roof joists D/E, rafters F/G, beams H/I/J/K, steel 9.23.4.3, ridge L, lintels 9.23.12.3-C).</p>
          <p>2. Pick the right <b>block</b>: SPF, grade <b>No. 1 / No. 2</b> (not Select Structural).</p>
          <p>3. Pick the right <b>column</b> (case, spacing, snow load) or <b>row</b> (supported length).</p>
          <p>4. Go down (or across) until the first value that is <b>equal to or bigger than</b> the span you need. That size is the shallowest that works.</p>`
    },
    wallH: {
      t: 'Wall heights and stud lengths (post-it at Table 9.23.10.1)',
      b: `<div class="tscroll"><table class="ct"><tr><th>Nominal wall</th><th>Height before drywall</th><th>Stud length</th><th>Stud (m)</th></tr>
          <tr><td>4'</td><td>49 1/8"</td><td>44 5/8"</td><td>1.13</td></tr>
          <tr><td>8'</td><td>97 1/8"</td><td>92 5/8"</td><td>2.35</td></tr><tr><td>9'</td><td>109 1/8"</td><td>104 5/8"</td><td>2.66</td></tr>
          <tr><td>10'</td><td>121 1/8"</td><td>116 5/8"</td><td>2.96</td></tr><tr><td>12'</td><td>145 1/8"</td><td>140 5/8"</td><td>3.57</td></tr></table></div>
          <p><b>Wall height = nominal + 1 1/8".</b> The extra 1 1/8" leaves room for the ceiling drywall and the finished floor, so the finished room is still a full 8', 9' or 10'.</p>
          <p><b>Stud length = wall height − 4½"</b> (one bottom plate + two top plates, 3 × 1½").</p>
          <p>The stud table checks <b>stud length</b>, not wall height (post-it: "Maximum Unsupported Height = stud length").</p>`
    },
    supLen: {
      t: 'Supported length of a floor beam',
      b: `<p>Table note (3): "Supported length means <b>half the sum of the joist spans on both sides</b> of the beam."</p>
          <p class="formula">Supported length = (joist span A + joist span B) ÷ 2</p>
          <p>Then go to the row in the table. Use the next row up (3.0, 3.6, 4.2 …). The teacher's keys use 4.8 for anything up to 4.9 m, and 6.0 for anything up to 6.1 m.</p>
          <p>On the test drawings where the joist spans are not given, the review keys use <b>half the building width</b> instead.</p>`
    },
    clearSpan: {
      t: 'Clear span of a floor beam',
      b: `<p>The columns are measured centre to centre (OC). The beam only has to span the gap <b>between</b> the columns.</p>
          <p class="formula">Clear span = column spacing − 100 mm (4")</p>
          <p>Part 9 assumes a 100 mm (4") column.</p>`
    },
    storeys: {
      t: 'Which beam table?',
      b: `<p>Count how many <b>floors</b> the beam holds up (not storeys of the house):</p>
          <p>1 floor → Table 9.23.4.2-<b>H</b> · 2 floors → <b>I</b> · 3 floors → <b>J</b>. Glulam: Table <b>K</b> (1, 2 and 3 on the same page). Steel: Table <b>9.23.4.3</b> (1 or 2 only; 3 = N/A).</p>
          <p>A partial floor rounds up: 1.5 floors → use 2.</p>`
    },
    order: {
      t: 'Order length',
      b: `<p>Lumber is sold in <b>2-foot steps</b>: 8', 10', 12', 14', 16', 18', 20'.</p>
          <p>Work out the length you need, then round <b>up</b> to the next even foot. 12'-8½" → order <b>14'</b>.</p>`
    },
    snow: {
      t: 'Specified snow load (9.4.2.2., post-it on p. 12)',
      b: `<p class="formula">S = 0.55 × S<sub>s</sub> + S<sub>r</sub></p>
          <p>S<sub>s</sub> (ground snow) and S<sub>r</sub> (rain) come from <b>SB-1</b> (Volume 2) for the town.</p>
          <p>If S comes out below 1.0 kPa, use <b>1.0</b> (9.4.2.2.(2)).</p>
          <p>Tables only have 1.0, 1.5, 2.0, 2.5 and 3.0 columns. <b>Round up</b>: 1.78 → use 2.0.</p>`
    },
    wind: {
      t: 'Wind pressure (tall walls only)',
      b: `<p>Use the <b>1/50</b> hourly wind pressure from SB-1 (the right-hand q column), then round up to the table column: 0.40, 0.45, 0.50 or 0.60.</p>`
    },
    rso: {
      t: 'Lintel lengths (door and window openings)',
      b: `<p><b>Clear span</b> = rough stud opening (RSO) = unit width + 2".</p>
          <p><b>Total length</b> = clear span + the trimmer studs it sits on: 1 trimmer each end (+3") if the lintel is 3 m or less, 2 each end (+6") if it is over 3 m.</p>
          <p>Bearing (table note 4): 38 mm up to 3 m, 76 mm over 3 m.</p>`
    },
    stair: {
      t: 'Stair math',
      b: `<p><b>Total rise</b> = finished floor to finished floor (wall height + joist + subfloor).</p>
          <p><b>Risers</b> = total rise ÷ max riser, always round <b>up</b>. Private max 200 mm (7 7/8"), public 180 mm (7.087").</p>
          <p><b>Actual riser</b> = total rise ÷ number of risers. <b>Treads</b> = risers − 1.</p>
          <p><b>Min run</b>: private 255 mm, public 280 mm. <b>Tread depth</b> = run + nosing.</p>
          <p><b>Headroom</b>: 1 950 mm in a house, 2 050 mm otherwise.</p>`
    }
  };
})();
