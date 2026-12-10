document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     SEGMENTO 1: PERSONA QUE DEBÍA LIBERAR ESPACIO ANTES DE SU MUDANZA
     ======================================================================== */
  const queriesData = [
    {
      id: 1,
      requester: "Carlos Paredes",
      summary: "Busca estantería y cajas para mudanza rápida",
      tag: "Muebles",
      days: 3,
      qty: 2
    },
    {
      id: 2,
      requester: "Lucía Gómez",
      summary: "Necesita monitor y cables antes del viernes",
      tag: "Electrónica",
      days: 5,
      qty: 3
    },
    {
      id: 3,
      requester: "Mateo Silva",
      summary: "Solicita lote de cajas reforzadas",
      tag: "Cajas",
      days: 2,
      qty: 6
    },
    {
      id: 4,
      requester: "Elena Rojas",
      summary: "Consulta por cuadros y lámpara de pie",
      tag: "Decoración",
      days: 10,
      qty: 2
    }
  ];

  const availableObjectsSeg1 = [
    {
      name: "Estantería metálica 4 niveles",
      tag: "Muebles",
      qty: 1,
      info: "Desarmable, listo para retiro hoy"
    },
    {
      name: "Pack cajas de cartón doble",
      tag: "Cajas",
      qty: 6,
      info: "Limpias y plegadas"
    }
  ];

  const seg1QueriesList = document.getElementById("seg1-queries-list");
  const seg1QueryCount = document.getElementById("seg1-query-count");
  const seg1AvailableList = document.getElementById("seg1-available-list");
  const seg1FilterTag = document.getElementById("seg1-filter-tag");
  const seg1FilterTime = document.getElementById("seg1-filter-time");
  const seg1FilterQty = document.getElementById("seg1-filter-qty");
  const seg1AiText = document.getElementById("seg1-ai-text");

  function renderSeg1Queries() {
    const selectedTag = seg1FilterTag.value;
    const maxDays = parseInt(seg1FilterTime.value, 10);
    const minQty = parseInt(seg1FilterQty.value, 10);

    const filtered = queriesData.filter((q) => {
      const matchTag = selectedTag === "todas" || q.tag === selectedTag;
      const matchDays = isNaN(maxDays) || q.days <= maxDays;
      const matchQty = isNaN(minQty) || q.qty >= minQty;
      return matchTag && matchDays && matchQty;
    });

    seg1QueryCount.textContent = `${filtered.length} consulta${filtered.length === 1 ? "" : "s"}`;
    seg1QueriesList.innerHTML = "";

    if (filtered.length === 0) {
      seg1QueriesList.innerHTML = `<li class="item-card"><span class="item-meta">No hay consultas con los filtros actuales.</span></li>`;
      return;
    }

    filtered.forEach((q) => {
      const li = document.createElement("li");
      li.className = "item-card";
      li.innerHTML = `
        <div class="item-top">
          <span class="item-title">${q.requester}</span>
          <span class="tag tag-green">Está disponible</span>
        </div>
        <p class="item-meta">${q.summary}</p>
        <div class="tags-row">
          <span class="tag tag-blue">${q.tag}</span>
          <span class="tag tag-yellow">Tiempo: ${q.days} días</span>
          <span class="tag tag-blue">Objetos: ${q.qty}</span>
        </div>
      `;
      seg1QueriesList.appendChild(li);
    });
  }

  function renderSeg1Available() {
    seg1AvailableList.innerHTML = "";
    availableObjectsSeg1.forEach((obj) => {
      const li = document.createElement("li");
      li.className = "item-card";
      li.innerHTML = `
        <div class="item-top">
          <span class="item-title">${obj.name} (x${obj.qty})</span>
          <span class="tag tag-green">Está disponible</span>
        </div>
        <div class="tags-row">
          <span class="tag tag-blue">${obj.tag}</span>
          <span class="item-meta">${obj.info}</span>
        </div>
      `;
      seg1AvailableList.appendChild(li);
    });
  }

  function updateSeg1AI() {
    const urgentQuery = [...queriesData].sort((a, b) => a.days - b.days)[0];
    const latestObj = availableObjectsSeg1[availableObjectsSeg1.length - 1];
    seg1AiText.textContent = `Prioriza entregar "${latestObj.name}" (${latestObj.tag}) y atender primero la consulta de ${urgentQuery.requester} (${urgentQuery.tag}, plazo de ${urgentQuery.days} días) para liberar espacio antes de tu mudanza.`;
  }

  document.getElementById("seg1-register-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("seg1-obj-name").value.trim();
    const tag = document.getElementById("seg1-obj-tag").value;
    const qty = parseInt(document.getElementById("seg1-obj-qty").value, 10) || 1;
    const info = document.getElementById("seg1-obj-info").value.trim();

    if (!name) return;

    availableObjectsSeg1.push({ name, tag, qty, info });
    renderSeg1Available();
    updateSeg1AI();
    e.target.reset();
    document.getElementById("seg1-obj-qty").value = 1;
  });

  [seg1FilterTag, seg1FilterTime, seg1FilterQty].forEach((el) => {
    el.addEventListener("input", renderSeg1Queries);
  });

  document.getElementById("seg1-reset-filters").addEventListener("click", () => {
    seg1FilterTag.value = "todas";
    seg1FilterTime.value = "";
    seg1FilterQty.value = "";
    renderSeg1Queries();
  });

  document.getElementById("seg1-refresh-ai").addEventListener("click", updateSeg1AI);

  renderSeg1Queries();
  renderSeg1Available();
  updateSeg1AI();

  /* ========================================================================
     SEGMENTO 2: PERSONA INTERESADA EN EQUIPOS PARA SU HABITACIÓN
     ======================================================================== */
  const roomEquipments = [
    {
      id: 101,
      name: "Escritorio compacto de madera",
      disponible: true,
      cantidad: 1,
      tiempoUsoMeses: 8,
      selected: true
    },
    {
      id: 102,
      name: "Silla ergonómica giratoria",
      disponible: true,
      cantidad: 1,
      tiempoUsoMeses: 6,
      selected: true
    },
    {
      id: 103,
      name: "Lámpara de mesa articulada",
      disponible: true,
      cantidad: 2,
      tiempoUsoMeses: 18,
      selected: false
    },
    {
      id: 104,
      name: "Repisa flotante doble",
      disponible: false,
      cantidad: 1,
      tiempoUsoMeses: 10,
      selected: false
    }
  ];

  const activeFiltersSeg2 = {
    disponible: true,
    cantidad: true,
    usoCorto: true
  };

  let effortCalculated = false;

  const seg2ItemsList = document.getElementById("seg2-items-list");
  const seg2SelectedCount = document.getElementById("seg2-selected-count");
  const seg2PickupQty = document.getElementById("seg2-pickup-qty");
  const seg2EffortResult = document.getElementById("seg2-effort-result");
  const seg2AiBox = document.getElementById("seg2-ai-box");
  const seg2AiBadge = document.getElementById("seg2-ai-badge");
  const seg2AiText = document.getElementById("seg2-ai-text");

  function getSelectedSeg2Count() {
    return roomEquipments.filter((item) => item.selected).length;
  }

  function renderSeg2Items() {
    const visibleItems = roomEquipments.filter((item) => {
      if (activeFiltersSeg2.disponible && !item.disponible) return false;
      if (activeFiltersSeg2.cantidad && item.cantidad < 1) return false;
      if (activeFiltersSeg2.usoCorto && item.tiempoUsoMeses > 12) return false;
      return true;
    });

    const selectedCount = getSelectedSeg2Count();
    seg2SelectedCount.textContent = `${selectedCount} seleccionado${selectedCount === 1 ? "" : "s"}`;
    seg2PickupQty.textContent = `${selectedCount} equipo${selectedCount === 1 ? "" : "s"}`;

    seg2ItemsList.innerHTML = "";
    if (visibleItems.length === 0) {
      seg2ItemsList.innerHTML = `<li class="item-card"><span class="item-meta">Ningún equipo coincide con las etiquetas activadas (✓).</span></li>`;
      return;
    }

    visibleItems.forEach((item) => {
      const li = document.createElement("li");
      li.className = `item-card ${item.selected ? "selected-item" : ""}`;
      li.innerHTML = `
        <div class="item-top">
          <span class="item-title">${item.name}</span>
          <button type="button" class="btn-small-yellow" data-id="${item.id}">
            ${item.selected ? "✓ Seleccionado" : "Seleccionar"}
          </button>
        </div>
        <div class="tags-row">
          <span class="tag ${item.disponible ? "tag-green" : "tag-yellow"}">
            ${item.disponible ? "Disponible" : "Reservado"}
          </span>
          <span class="tag tag-blue">Cantidad: ${item.cantidad}</span>
          <span class="tag tag-yellow">Uso: ${item.tiempoUsoMeses} meses</span>
        </div>
      `;
      li.querySelector("button").addEventListener("click", () => {
        item.selected = !item.selected;
        renderSeg2Items();
        if (effortCalculated) {
          calculateSeg2Effort();
        }
      });
      seg2ItemsList.appendChild(li);
    });
  }

  // Botones de filtro con Check (✓) o Aspa (✗)
  document.querySelectorAll("#seg2-tag-toggles .tag-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.filter;
      activeFiltersSeg2[key] = !activeFiltersSeg2[key];
      btn.classList.toggle("active", activeFiltersSeg2[key]);
      btn.querySelector(".toggle-mark").textContent = activeFiltersSeg2[key] ? "✓" : "✗";
      renderSeg2Items();
    });
  });

  // Interacción con el mapa SVG
  const mapRouteLine = document.getElementById("map-route-line");
  const seg2LocationInput = document.getElementById("seg2-location-text");
  const seg2DistanceInput = document.getElementById("seg2-distance-km");
  const seg2MapLabel = document.getElementById("seg2-map-label");
  const seg2MapKm = document.getElementById("seg2-map-km");

  document.querySelectorAll(".map-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      const loc = pin.dataset.loc;
      const km = pin.dataset.km;
      const x = pin.dataset.x;
      const y = pin.dataset.y;

      document.querySelectorAll(".map-pin circle").forEach((c) => c.setAttribute("fill", "#eab308"));
      pin.querySelector("circle").setAttribute("fill", "#16a34a");

      mapRouteLine.setAttribute("x2", x);
      mapRouteLine.setAttribute("y2", y);

      seg2LocationInput.value = loc;
      seg2DistanceInput.value = km;
      seg2MapLabel.textContent = loc;
      seg2MapKm.textContent = `${km} km`;

      if (effortCalculated) {
        calculateSeg2Effort();
      }
    });
  });

  seg2LocationInput.addEventListener("input", () => {
    seg2MapLabel.textContent = seg2LocationInput.value || "Sin ubicación";
  });

  seg2DistanceInput.addEventListener("input", () => {
    seg2MapKm.textContent = `${seg2DistanceInput.value || 0} km`;
  });

  function calculateSeg2Effort() {
    const km = parseFloat(seg2DistanceInput.value) || 0;
    const qty = getSelectedSeg2Count();
    const loc = seg2LocationInput.value.trim() || "Ubicación seleccionada";
    const score = (km * 1.5 + qty * 2).toFixed(1);

    let level = "Bajo";
    if (score > 12) level = "Alto";
    else if (score > 7) level = "Moderado";

    effortCalculated = true;
    seg2EffortResult.textContent = `${level} (${score} pts · ${km} km)`;

    // Resaltar Sugerencia IA al calcular el esfuerzo total
    seg2AiBox.classList.add("ai-highlighted");
    seg2AiBadge.textContent = "Esfuerzo calculado";

    const availableSelected = roomEquipments
      .filter((i) => i.selected && i.disponible)
      .map((i) => i.name);

    const equipNames = availableSelected.length > 0
      ? availableSelected.join(" y ")
      : "Escritorio compacto de madera y Silla ergonómica giratoria";

    seg2AiText.textContent = `Para la Ubicación "${loc}" (${km} km) con esfuerzo ${level}, te sugerimos equipar tu habitación con: ${equipNames}. Están disponibles y optimizan un solo viaje de recojo.`;
  }

  document.getElementById("seg2-calc-btn").addEventListener("click", calculateSeg2Effort);

  renderSeg2Items();

  /* ========================================================================
     SEGMENTO 3: PERSONA INTERESADA EN ENTREGAR PRODUCTOS
     ======================================================================== */
  const neededProducts = [
    {
      id: 201,
      name: "Lámpara LED de escritorio",
      tag: "Iluminación",
      urgency: "Alta",
      contactName: "Valeria Mendoza",
      contactInfo: "+51 987 654 321 · valeria.m@correo.pe"
    },
    {
      id: 202,
      name: "Organizador de ropa plegable",
      tag: "Almacenamiento",
      urgency: "Media",
      contactName: "Diego Castro",
      contactInfo: "+51 912 345 678 · diego.c@correo.pe"
    },
    {
      id: 203,
      name: "Cortinas térmicas para ventana",
      tag: "Habitación",
      urgency: "Alta",
      contactName: "Sofía Herrera",
      contactInfo: "+51 945 112 233 · sofia.h@correo.pe"
    }
  ];

  const committedItems = [
    { name: "Lámpara LED de escritorio", qty: 2 },
    { name: "Organizador de ropa plegable", qty: 1 }
  ];

  const seg3NeededList = document.getElementById("seg3-needed-list");
  const seg3CommittedList = document.getElementById("seg3-committed-list");
  const seg3TotalCounter = document.getElementById("seg3-total-counter");
  const seg3CommittedBox = document.getElementById("seg3-committed-box");
  const seg3CalcNote = document.getElementById("seg3-calc-note");

  function updateTotalCounter() {
    const total = committedItems.reduce((acc, item) => acc + item.qty, 0);
    seg3TotalCounter.textContent = total;
  }

  function renderSeg3Needed() {
    seg3NeededList.innerHTML = "";
    neededProducts.forEach((prod) => {
      const li = document.createElement("li");
      li.className = "item-card";
      li.innerHTML = `
        <div class="item-top">
          <span class="item-title">${prod.name}</span>
          <button type="button" class="btn-small-yellow">Comprometer +1</button>
        </div>
        <div class="tags-row">
          <span class="tag tag-blue">${prod.tag}</span>
          <span class="tag tag-yellow">Prioridad: ${prod.urgency}</span>
          <span class="tag tag-green">Solicita: ${prod.contactName}</span>
        </div>
      `;
      li.querySelector("button").addEventListener("click", () => {
        document.getElementById("seg3-contact-name").textContent = prod.contactName;
        document.getElementById("seg3-contact-info").textContent = prod.contactInfo;
        document.getElementById("seg3-contact-item").textContent = prod.name;

        const existing = committedItems.find((c) => c.name === prod.name);
        if (existing) {
          existing.qty += 1;
        } else {
          committedItems.push({ name: prod.name, qty: 1 });
        }
        renderSeg3Committed();
      });
      seg3NeededList.appendChild(li);
    });
  }

  function renderSeg3Committed() {
    seg3CommittedList.innerHTML = "";
    committedItems.forEach((item, index) => {
      const li = document.createElement("li");
      li.className = "item-card";
      li.innerHTML = `
        <div class="item-top">
          <span class="item-title">${item.name}</span>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-action="dec" aria-label="Disminuir">-</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-btn" data-action="inc" aria-label="Aumentar">+</button>
          </div>
        </div>
      `;
      li.querySelector('[data-action="dec"]').addEventListener("click", () => {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          committedItems.splice(index, 1);
        }
        renderSeg3Committed();
      });
      li.querySelector('[data-action="inc"]').addEventListener("click", () => {
        item.qty += 1;
        renderSeg3Committed();
      });
      seg3CommittedList.appendChild(li);
    });
    updateTotalCounter();
  }

  document.getElementById("seg3-recalc-btn").addEventListener("click", () => {
    seg3CommittedBox.classList.add("calculated");
    seg3CalcNote.textContent = "Cantidad total confirmada y resaltada";
    updateTotalCounter();
  });

  // Activador de comandos de voz (con Check ✓ o Aspa ✗)
  const micBtn = document.getElementById("seg3-mic-btn");
  const micBtnLabel = document.getElementById("seg3-mic-btn-label");
  const voicePill = document.getElementById("seg3-voice-pill");
  const voiceMark = document.getElementById("seg3-voice-mark");
  const voiceStatus = document.getElementById("seg3-voice-status");
  const voiceLog = document.getElementById("seg3-voice-log");

  let voiceActive = false;
  let recognition = null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      voiceLog.textContent = `Comando reconocido: "${transcript}"`;
      const existing = committedItems[0];
      if (existing) {
        existing.qty += 1;
        renderSeg3Committed();
      }
    };

    recognition.onerror = () => {
      voiceLog.textContent = "Micrófono activo en modo simulación (sin permisos de audio en este entorno).";
    };
  }

  micBtn.addEventListener("click", () => {
    voiceActive = !voiceActive;
    micBtn.classList.toggle("listening", voiceActive);
    micBtn.setAttribute("aria-pressed", String(voiceActive));
    voicePill.classList.toggle("active", voiceActive);

    if (voiceActive) {
      voiceMark.textContent = "✓";
      voiceStatus.textContent = "Activado";
      micBtnLabel.textContent = "Desactivar voz";
      voiceLog.textContent = "Escuchando comando de voz... Di el producto a comprometer.";
      if (recognition) {
        try {
          recognition.start();
        } catch (_) {
          // Ignorar si ya estaba iniciado
        }
      }
    } else {
      voiceMark.textContent = "✗";
      voiceStatus.textContent = "Desactivado";
      micBtnLabel.textContent = "Activar voz";
      voiceLog.textContent = "Comandos de voz desactivados.";
      if (recognition) {
        try {
          recognition.stop();
        } catch (_) {
          // Ignorar
        }
      }
    }
  });

  renderSeg3Needed();
  renderSeg3Committed();
});