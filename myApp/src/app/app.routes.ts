import { Routes } from '@angular/router';
import { PublicLayout } from './layout/public-layout/public-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Skills } from './pages/skills/skills';
import { Contact } from './pages/contact/contact';
import { AdminLayout } from './admin/layout/admin-layout/admin-layout';
import { AdminDashboard } from './admin/pages/dashboard/dashboard';
import { AdminProfile } from './admin/pages/profile/profile';
import { AdminAbout } from './admin/pages/about/about';
import { AdminProjects } from './admin/pages/projects/projects';
import { AdminSkills } from './admin/pages/skills/skills';
import { AdminSocial } from './admin/pages/social/social';
import { AdminContact } from './admin/pages/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: Home
      },
      {
        path: 'about',
        component: About
      },
      {
        path: 'projects',
        component: Projects
      },
      {
        path: 'skills',
        component: Skills
      },
      {
        path: 'contact',
        component: Contact
      }
    ]
  },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: AdminDashboard
      },
      {
        path: 'profile',
        component: AdminProfile
      },
      {
        path: 'about',
        component: AdminAbout
      },
      {
        path: 'projects',
        component: AdminProjects
      },
      {
        path: 'skills',
        component: AdminSkills
      },
      {
        path: 'social',
        component: AdminSocial
      },
      {
        path: 'contact',
        component: AdminContact
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
