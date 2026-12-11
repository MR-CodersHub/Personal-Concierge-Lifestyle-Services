/**
 * EliteAssist – Reusable 360° Virtual Property Tour Component (Pannellum)
 * Loads only the selected property's scenes, handles room switching, hotspots,
 * zoom, fullscreen, camera reset, mobile collapsible room drawer, and cleanup.
 */
(function () {
  let viewerInstance = null;
  let activeProperty = null;
  let activeRoomId = null;

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function hasValidPanoramas(property) {
    if (!property || !property.tourAvailable || !Array.isArray(property.rooms) || !property.rooms.length) {
      return false;
    }
    return property.rooms.some((r) => typeof r.panorama === 'string' && r.panorama.trim().length > 0);
  }

  function destroyViewer() {
    if (viewerInstance) {
      try {
        viewerInstance.destroy();
      } catch (e) {
        // Ignore cleanup errors if already unmounted
      }
      viewerInstance = null;
    }
    const mount = document.getElementById('eaPannellumMount');
    if (mount) mount.textContent = '';
  }

  function updateRoomIndicators(roomId) {
    activeRoomId = roomId;
    if (!activeProperty) return;

    const currentRoom = activeProperty.rooms.find((r) => r.id === roomId);
    const roomLabel = document.getElementById('vtRoomName');
    if (roomLabel && currentRoom) {
      roomLabel.textContent = currentRoom.name;
    }

    document.querySelectorAll('.ea-vt-room-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-room-id') === roomId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-current', isMatch ? 'true' : 'false');
    });
  }

  function resolvePanoramaSource(path) {
    if (
      window.location.protocol === 'file:' &&
      window.ELITEASSIST_LOCAL_PANORAMAS &&
      window.ELITEASSIST_LOCAL_PANORAMAS[path]
    ) {
      return window.ELITEASSIST_LOCAL_PANORAMAS[path];
    }
    return path;
  }

  function buildPannellumScenes(property) {
    const scenes = {};
    property.rooms.forEach((room) => {
      if (!room.panorama) return;
      const hotSpots = Array.isArray(room.hotspots)
        ? room.hotspots
            .filter((hs) => hs.targetRoomId && property.rooms.some((r) => r.id === hs.targetRoomId && r.panorama))
            .map((hs) => ({
              pitch: hs.pitch,
              yaw: hs.yaw,
              type: 'scene',
              text: hs.text,
              sceneId: hs.targetRoomId
            }))
        : [];

      scenes[room.id] = {
        title: room.name,
        type: 'equirectangular',
        panorama: resolvePanoramaSource(room.panorama),
        pitch: room.initialPitch || 0,
        yaw: room.initialYaw || 0,
        hfov: room.initialHfov || 105,
        hotSpots: hotSpots
      };
    });
    return scenes;
  }

  function renderRoomNav(property) {
    const list = document.getElementById('vtRoomList');
    if (!list) return;
    list.textContent = '';

    const validRooms = (property.rooms || []).filter((r) => r.panorama && r.panorama.trim().length > 0);
    validRooms.forEach((room, idx) => {
      const btn = createEl('button', 'ea-vt-room-btn');
      btn.type = 'button';
      btn.setAttribute('data-room-id', room.id);
      btn.appendChild(createEl('span', 'ea-vt-room-num', String(idx + 1).padStart(2, '0')));
      btn.appendChild(createEl('span', 'ea-vt-room-label', room.name));

      btn.addEventListener('click', () => {
        if (viewerInstance && room.id !== activeRoomId) {
          viewerInstance.loadScene(room.id);
        }
        const drawer = document.getElementById('vtRoomDrawer');
        if (drawer && window.innerWidth < 992) {
          drawer.classList.remove('is-open');
        }
      });

      list.appendChild(btn);
    });
  }

  function open(property) {
    if (!hasValidPanoramas(property)) return false;
    if (typeof window.pannellum === 'undefined') return false;

    destroyViewer();
    activeProperty = property;

    const overlay = document.getElementById('eaVirtualTourOverlay');
    const propLabel = document.getElementById('vtPropertyName');
    const mount = document.getElementById('eaPannellumMount');
    if (!overlay || !mount) return false;

    if (propLabel) propLabel.textContent = property.name;
    renderRoomNav(property);

    const validRooms = property.rooms.filter((r) => r.panorama && r.panorama.trim().length > 0);
    const firstRoom = validRooms[0];
    if (!firstRoom) return false;

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const scenes = buildPannellumScenes(property);

    viewerInstance = window.pannellum.viewer('eaPannellumMount', {
      default: {
        firstScene: firstRoom.id,
        sceneFadeDuration: 700,
        autoLoad: true,
        showControls: false
      },
      scenes: scenes
    });

    updateRoomIndicators(firstRoom.id);

    viewerInstance.on('scenechange', (newSceneId) => {
      updateRoomIndicators(newSceneId);
    });

    return true;
  }

  function close() {
    const overlay = document.getElementById('eaVirtualTourOverlay');
    if (overlay) {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    destroyViewer();
    activeProperty = null;
    activeRoomId = null;
  }

  function bindControls() {
    const closeBtn = document.getElementById('vtCloseBtn');
    const zoomInBtn = document.getElementById('vtZoomInBtn');
    const zoomOutBtn = document.getElementById('vtZoomOutBtn');
    const resetBtn = document.getElementById('vtResetBtn');
    const fullscreenBtn = document.getElementById('vtFullscreenBtn');
    const drawerToggle = document.getElementById('vtMobileRoomToggle');
    const drawer = document.getElementById('vtRoomDrawer');

    if (closeBtn) closeBtn.addEventListener('click', close);

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        if (!viewerInstance) return;
        viewerInstance.setHfov(Math.max(55, viewerInstance.getHfov() - 12));
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        if (!viewerInstance) return;
        viewerInstance.setHfov(Math.min(120, viewerInstance.getHfov() + 12));
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (!viewerInstance || !activeProperty || !activeRoomId) return;
        const room = activeProperty.rooms.find((r) => r.id === activeRoomId);
        if (!room) return;
        viewerInstance.setPitch(room.initialPitch || 0);
        viewerInstance.setYaw(room.initialYaw || 0);
        viewerInstance.setHfov(room.initialHfov || 105);
      });
    }

    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', () => {
        if (viewerInstance) {
          viewerInstance.toggleFullscreen();
        }
      });
    }

    if (drawerToggle && drawer) {
      drawerToggle.addEventListener('click', () => {
        drawer.classList.toggle('is-open');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const overlay = document.getElementById('eaVirtualTourOverlay');
        if (overlay && overlay.classList.contains('is-open')) {
          close();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindControls);
  } else {
    bindControls();
  }

  window.EliteAssistVirtualTour = {
    open: open,
    close: close,
    hasValidPanoramas: hasValidPanoramas
  };
})();
