import { Routes } from '@angular/router';
import { ScreeningToolComponent } from './components/screening-tool.component';
import { MedGuideComponent } from './components/med-guide.component';
import { TreatmentAlgoComponent } from './components/treatment-algo.component';
import { RecsViewComponent } from './components/recs-view.component';
import { DashboardComponent } from './components/dashboard.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'screening', component: ScreeningToolComponent },
  { path: 'meds', component: MedGuideComponent },
  { path: 'treatment', component: TreatmentAlgoComponent },
  { path: 'guidelines', component: RecsViewComponent },
  { path: '**', redirectTo: '' }
];
