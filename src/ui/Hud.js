/**
 * DOM overlay showing information about the hovered body.
 */
export class Hud {
  constructor(element, focusElement) {
    this.element = element;
    this.focusElement = focusElement;
    this.currentName = null;
  }

  setFocus(name) {
    if (this.focusElement) {
      this.focusElement.textContent = `🎯 ${name}`;
    }
  }

  showBody(body) {
    if (!body || body.name === this.currentName) {
      return;
    }
    this.currentName = body.name;
    const data = body.userData?.body?.data ?? body.userData?.data;
    this.element.innerHTML = `
      <h2 class="hud__body-name">${body.name}</h2>
      ${data ? `<dl class="hud__facts">
        <div><dt>Radius</dt><dd>${data.radiusKm.toLocaleString('en-US')} km</dd></div>
        ${data.distanceAU ? `<div><dt>Semi-major axis</dt><dd>${data.distanceAU} AU</dd></div>` : ''}
        ${data.orbitalPeriodDays ? `<div><dt>Orbit</dt><dd>${data.orbitalPeriodDays} days</dd></div>` : ''}
      </dl>` : ''}
    `;
  }

  clear() {
    this.currentName = null;
    this.element.innerHTML = '';
  }
}
