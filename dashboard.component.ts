import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="space-y-8 animate-fade-in">
      <div class="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-8 text-white shadow-lg">
        <h1 class="text-3xl font-bold mb-4">Primary Aldosteronism (PA)</h1>
        <p class="text-blue-100 text-lg max-w-2xl">
          Based on the 2025 Endocrine Society Clinical Practice Guideline.
          This tool assists clinicians in screening, diagnosing, and managing PA.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a routerLink="/screening" class="bg-white text-blue-800 hover:bg-blue-50 px-5 py-2.5 rounded-lg font-semibold transition-colors flex items-center gap-2">
            Start Screening
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          <a routerLink="/guidelines" class="bg-blue-600 bg-opacity-40 hover:bg-opacity-50 text-white border border-blue-400 border-opacity-30 px-5 py-2.5 rounded-lg font-semibold transition-colors">
            View Recommendations
          </a>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Card 1 -->
        <a routerLink="/screening" class="group bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all">
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">Screening Tool</h3>
          <p class="text-slate-600 text-sm">Calculate ARR (Aldosterone-Renin Ratio) and interpret results based on assay units.</p>
        </a>

        <!-- Card 2 -->
        <a routerLink="/treatment" class="group bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all">
          <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 12h10"/><path d="M11 16h10"/><path d="M11 8h10"/><path d="M3 17l3-3"/><path d="M6 17l-3-3"/></svg>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">Management Algorithm</h3>
          <p class="text-slate-600 text-sm">Step-by-step guide for diagnosis confirmation, subtyping, and MRA titration.</p>
        </a>

        <!-- Card 3 -->
        <a routerLink="/meds" class="group bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-blue-300 transition-all">
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 18 13V7H4v6l7.5 7.5"/><path d="M6 7V2"/><path d="M10 7V2"/><path d="M14 7V2"/><path d="M18 7V2"/></svg>
          </div>
          <h3 class="text-lg font-bold text-slate-900 mb-2">Interfering Meds</h3>
          <p class="text-slate-600 text-sm">Check which antihypertensives affect screening results and find washout periods.</p>
        </a>
      </div>

      <div class="bg-slate-100 border-l-4 border-blue-500 p-4 rounded-r-lg">
        <h4 class="text-sm font-bold text-slate-800 uppercase tracking-wide mb-1">Key Recommendation</h4>
        <p class="text-slate-700">"In all individuals with hypertension, we suggest screening for primary aldosteronism (PA)." (Rec 1)</p>
      </div>
    </div>
  `
})
export class DashboardComponent {}
