import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <header>
      <h1>Plant Shop</h1>
    </header>
    <main>
      <p>Your digital plants marketplace.</p>
    </main>
  `,
  styles: `
    :host {
      display: block;
      padding: 2rem;
    }
  `,
})
export class HomeComponent {}
