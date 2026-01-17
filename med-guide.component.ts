import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-med-guide',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <div>
           <h2 class="text-2xl font-bold text-slate-900">Interfering Medications</h2>
           <p class="text-slate-500">Impact on Renin/Aldosterone and Washout Periods (Table 6 & 7)</p>
        </div>
      </div>

      <!-- Strategy Tabs -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div class="border-b border-slate-200 flex bg-slate-50">
          <button 
            (click)="activeTab.set('effects')"
            [class]="'flex-1 py-4 text-sm font-semibold text-center transition-colors ' + (activeTab() === 'effects' ? 'bg-white text-blue-600 border-t-2 border-blue-600' : 'text-slate-500 hover:text-slate-700')"
          >
            Effect on Tests
          </button>
          <button 
             (click)="activeTab.set('washout')"
             [class]="'flex-1 py-4 text-sm font-semibold text-center transition-colors ' + (activeTab() === 'washout' ? 'bg-white text-blue-600 border-t-2 border-blue-600' : 'text-slate-500 hover:text-slate-700')"
          >
            Washout Strategy
          </button>
        </div>

        <div class="p-6">
          @if (activeTab() === 'effects') {
             <div class="overflow-x-auto">
              <table class="min-w-full divide-y divide-slate-200">
                <thead>
                  <tr>
                    <th class="px-3 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Medication Class</th>
                    <th class="px-3 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Renin</th>
                    <th class="px-3 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Aldosterone</th>
                    <th class="px-3 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Result Interpretation</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-slate-200 text-sm">
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">Beta-blockers</td>
                    <td class="px-3 py-4 text-red-600">↓ Decrease</td>
                    <td class="px-3 py-4 text-red-600">↓ Decrease</td>
                    <td class="px-3 py-4">False Positive (Low Renin)</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">Central Alpha-agonists (Clonidine)</td>
                    <td class="px-3 py-4 text-red-600">↓ Decrease</td>
                    <td class="px-3 py-4 text-red-600">↓ Decrease</td>
                    <td class="px-3 py-4">False Positive</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">MRAs (Spironolactone, Eplerenone)</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase</td>
                    <td class="px-3 py-4">False Negative (Elevated Renin masks PA)</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">ACE Inhibitors / ARBs</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase</td>
                    <td class="px-3 py-4 text-red-600">↓ Decrease</td>
                    <td class="px-3 py-4">False Negative</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">Diuretics (Thiazide/Loop)</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase (variable)</td>
                    <td class="px-3 py-4">False Negative</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-4 font-medium text-slate-900">CCBs (Dihydropyridine)</td>
                    <td class="px-3 py-4 text-emerald-600">↑ Increase (mild)</td>
                    <td class="px-3 py-4 text-slate-400">No major effect</td>
                    <td class="px-3 py-4">False Negative (Rarely)</td>
                  </tr>
                </tbody>
              </table>
             </div>
          } @else {
            <div class="space-y-6">
              <div class="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <h3 class="text-blue-900 font-bold mb-2">General Rule</h3>
                <p class="text-blue-800 text-sm">
                  If the initial screen is negative but suspicion is high, repeat after washout. 
                  If screen is positive while on renin-suppressing drugs (Beta-blockers), it is likely a True Positive, but consider washout if borderline.
                </p>
              </div>

              <div class="grid gap-4 md:grid-cols-2">
                <div class="border rounded-lg p-4 bg-white shadow-sm">
                  <div class="flex items-center justify-between mb-2">
                    <h4 class="font-bold text-slate-900">4 Weeks Washout</h4>
                    <span class="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-bold">Critical</span>
                  </div>
                  <ul class="list-disc pl-4 text-sm text-slate-600 space-y-1">
                    <li>MRAs (Spironolactone, Eplerenone)</li>
                    <li>ENaC Inhibitors (Amiloride, Triamterene)</li>
                    <li>Potassium-sparing diuretics</li>
                    <li>Loop/Thiazide diuretics (if severe volume depletion)</li>
                  </ul>
                </div>

                <div class="border rounded-lg p-4 bg-white shadow-sm">
                  <div class="flex items-center justify-between mb-2">
                    <h4 class="font-bold text-slate-900">2 Weeks Washout</h4>
                    <span class="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-bold">Recommended</span>
                  </div>
                   <ul class="list-disc pl-4 text-sm text-slate-600 space-y-1">
                    <li>Beta-blockers</li>
                    <li>Central alpha-agonists (Clonidine)</li>
                    <li>ACE Inhibitors / ARBs</li>
                    <li>Dihydropyridine CCBs</li>
                    <li>SGLT2 Inhibitors</li>
                  </ul>
                </div>
              </div>

              <div class="border rounded-lg p-4 bg-slate-50">
                <h4 class="font-bold text-slate-900 mb-2">Safe Alternatives during Washout</h4>
                <p class="text-sm text-slate-600 mb-2">These have minimal effect on the ARR:</p>
                <ul class="list-disc pl-4 text-sm text-slate-600 space-y-1">
                  <li>Verapamil (slow release)</li>
                  <li>Hydralazine (with verapamil to prevent tachycardia)</li>
                  <li>Alpha-blockers (Doxazosin, Prazosin)</li>
                </ul>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class MedGuideComponent {
  activeTab = signal<'effects' | 'washout'>('effects');
}
