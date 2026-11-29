import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProgramDetail } from './pages/program-detail/program-detail';
import { Privacy } from './pages/privacy/privacy';
import { Blog } from './pages/blog/blog';

export const routes: Routes = [
  { path: '', component: Home, title: 'Joanna Obrębska · L&D Partner · Leadership & Resilience' },
  { path: 'oferta/:slug', component: ProgramDetail },
  { path: 'polityka-prywatnosci', component: Privacy, title: 'Polityka prywatności' },
  { path: 'blog', component: Blog, title: 'Blog' },
  { path: '**', redirectTo: '' },
];
