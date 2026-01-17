import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex flex-col md:flex-row">
      <!-- Sidebar Navigation -->
      <aside class="w-full md:w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col">
        <div class="p-6 border-b border-slate-700">
          <h1 class="text-xl font-bold tracking-tight text-blue-400">PA Guidelines</h1>
          <p class="text-xs text-slate-400 mt-1">Endocrine Society 2025</p>
        </div>
        
        <nav class="flex-1 overflow-y-auto py-4">
          <ul class="space-y-1 px-3">
            <li>
              <a routerLink="/" routerLinkActive="bg-blue-600 text-white" [routerLinkActiveOptions]="{exact: true}" class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
                Dashboard
              </a>
            </li>
            <li>
              <a routerLink="/screening" routerLinkActive="bg-blue-600 text-white" class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>
                Screening Tool
              </a>
            </li>
            <li>
              <a routerLink="/meds" routerLinkActive="bg-blue-600 text-white" class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 18 13V7H4v6l7.5 7.5"/><path d="M6 7V2"/><path d="M10 7V2"/><path d="M14 7V2"/><path d="M18 7V2"/></svg>
                Medications
              </a>
            </li>
            <li>
              <a routerLink="/treatment" routerLinkActive="bg-blue-600 text-white" class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 12h10"/><path d="M11 16h10"/><path d="M11 8h10"/><path d="M3 17l3-3"/><path d="M6 17l-3-3"/></svg>
                Mgmt Algorithm
              </a>
            </li>
            <li>
              <a routerLink="/guidelines" routerLinkActive="bg-blue-600 text-white" class="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
                Recommendations
              </a>
            </li>
          </ul>
        </nav>
        
        <div class="p-4 border-t border-slate-800">
          <p class="text-xs text-slate-500">This app is for educational purposes. Refer to full guideline for clinical decisions.</p>
          <div class="mt-4 pt-4 border-t border-slate-800">
            <p class="text-[10px] text-slate-600 uppercase tracking-wider font-semibold">Developed By</p>
            <p class="text-xs text-blue-400 font-medium mt-1">Dr. Vardhan Kumar Reddy</p>
          </div>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto h-screen bg-slate-50 relative">
        <div class="max-w-5xl mx-auto p-4 md:p-8 pb-20">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `
})
export class AppComponent {}