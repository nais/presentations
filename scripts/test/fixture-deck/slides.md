---
theme: default
title: layout-check fixture
routerMode: hash
layout: default
---

::header::
<h1>Fits</h1>

::default::
Short text.

---
layout: default
clicks: 1
---

::header::
<h1>Pushes the footer off at click 1</h1>

::default::
<div v-if="$clicks >= 1" style="height: 900px; background: #eee">Too tall</div>

---
layout: default
---

::header::
<h1>Box outside the slide</h1>

::default::
<div style="position: relative; left: -400px; width: 200px; height: 40px; background: #f99">Off the edge</div>
