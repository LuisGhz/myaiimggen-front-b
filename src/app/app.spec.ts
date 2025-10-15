import { provideZonelessChangeDetection } from '@angular/core';
import { render, screen } from '@testing-library/angular';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await render(App);
  });

  it('should render title', () => {
    expect(screen.getByText('Hello, myaiimggen')).toBeTruthy();
  });
});
