import { Component } from '@angular/core';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  template: `
    <div class="page-placeholder">
      <h2>Configuración</h2>
      <p>Contenido de Configuración próximamente...</p>
    </div>
  `,
  styles: [`
    .page-placeholder { padding: 32px; }
    h2 { color: #6b0f2b; font-size: 22px; font-weight: 700; margin: 0 0 8px; }
    p  { color: #6b7280; font-size: 14px; margin: 0; }
  `],
})
export class ConfiguracionComponent {}
