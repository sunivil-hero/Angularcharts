import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ServerComponent } from './pages/server/server.component';
import { NetworkComponent } from './pages/network/network.component';
import { AlertsComponent } from './pages/alerts/alerts.component';
import { LogsComponent } from './pages/logs/logs.component';
import { SettingComponent } from './pages/setting/setting.component';
import { LogoutComponent } from './pages/logout/logout.component';

export const routes: Routes = [

     { path: '', redirectTo: '/dashboard', 
      pathMatch: 'full' }, // default route

  { path: 'dashboard',
     component: 
     DashboardComponent },

  { path: 'server', 
    component: 
    ServerComponent },

  { path: 'network',
     component: 
     NetworkComponent },

  { path: 'alerts',
     component: AlertsComponent },
     
  { path: 'logs',
     component: LogsComponent },
  
       { path: 'setting',
          component: SettingComponent },
  

      { path: 'logout',
     component: LogoutComponent },
  



];
