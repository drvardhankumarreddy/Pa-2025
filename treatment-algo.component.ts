import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-treatment-algo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6 animate-fade-in max-w-5xl mx-auto pb-12">
      <div class="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
           <h2 class="text-2xl font-bold text-slate-900">Clinical Management Algorithm</h2>
           <p class="text-slate-500">Diagnosis Confirmation, Subtyping (AVS Decision), and Treatment</p>
        </div>
      </div>

      <!-- Workflow Stages Navigation -->
      <div class="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-xl">
        <button 
          (click)="stage.set('confirmation')"
          [class]="'py-2.5 text-sm font-semibold rounded-lg transition-all ' + (stage() === 'confirmation' ? 'bg-white text-blue-800 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700')"
        >
          1. Confirmation
        </button>
        <button 
          (click)="stage.set('subtyping')"
          [class]="'py-2.5 text-sm font-semibold rounded-lg transition-all ' + (stage() === 'subtyping' ? 'bg-white text-blue-800 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700')"
        >
          2. Subtyping & AVS
        </button>
        <button 
          (click)="stage.set('treatment')"
           [class]="'py-2.5 text-sm font-semibold rounded-lg transition-all ' + (stage() === 'treatment' ? 'bg-white text-blue-800 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700')"
        >
          3. Treatment
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[400px]">
        
        <!-- STAGE 1: CONFIRMATION -->
        @if (stage() === 'confirmation') {
          <div class="p-6 md:p-8 animate-fade-in space-y-8">
             <div class="flex items-start gap-4">
               <div class="bg-blue-100 p-3 rounded-full text-blue-600">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14 2z"/><polyline points="14 2 14 8 20 8"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
               </div>
               <div class="space-y-2">
                 <h3 class="text-xl font-bold text-slate-900">Do you need Confirmatory Testing?</h3>
                 <p class="text-slate-600">
                   After a positive screen (Elevated ARR + Suppressed Renin), not all patients require functional suppression testing.
                 </p>
               </div>
             </div>

             <div class="grid md:grid-cols-2 gap-8">
               <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
                 <h4 class="font-bold text-slate-900 mb-4 flex items-center gap-2">
                   <span class="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs">A</span>
                   Bypass Criteria (High Probability)
                 </h4>
                 <p class="text-sm text-slate-600 mb-4">If the patient meets <strong>ALL</strong> of the following, confirm PA diagnosis immediately:</p>
                 <ul class="space-y-3">
                   <li class="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                     <input type="checkbox" [(ngModel)]="confSpontHypo" class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500">
                     <span class="text-sm font-medium text-slate-700">Spontaneous Hypokalemia</span>
                   </li>
                   <li class="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                     <input type="checkbox" [(ngModel)]="confSuppRenin" class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500">
                     <span class="text-sm font-medium text-slate-700">Undetectable / Suppressed Renin</span>
                   </li>
                   <li class="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                     <input type="checkbox" [(ngModel)]="confHighAldo" class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500">
                     <span class="text-sm font-medium text-slate-700">Aldosterone > 20 ng/dL (550 pmol/L)</span>
                   </li>
                 </ul>
                 
                 @if (confSpontHypo && confSuppRenin && confHighAldo) {
                   <div class="mt-4 p-4 bg-emerald-100 border border-emerald-200 rounded-lg text-emerald-800 text-sm font-bold text-center animate-pulse">
                     Diagnosis Confirmed. Proceed to Subtyping.
                   </div>
                 }
               </div>

               <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
                 <h4 class="font-bold text-slate-900 mb-4 flex items-center gap-2">
                   <span class="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">B</span>
                   Indication for Testing
                 </h4>
                 <p class="text-sm text-slate-600 mb-4">If criteria on left are NOT met, the probability is <strong>Intermediate</strong>.</p>
                 
                 <div class="space-y-4">
                   <div class="p-4 bg-white rounded-lg border border-slate-200">
                     <p class="font-semibold text-slate-900 text-sm">Does the patient desire surgery?</p>
                     <div class="mt-2 flex gap-3">
                        <button class="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded hover:bg-blue-200">Yes</button>
                        <span class="text-slate-400 text-sm flex items-center">&rarr; Perform Suppression Test</span>
                     </div>
                     <div class="mt-2 flex gap-3">
                        <button class="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded hover:bg-slate-200">No</button>
                         <span class="text-slate-400 text-sm flex items-center">&rarr; Treat Medically (Skip Testing)</span>
                     </div>
                   </div>

                   <div class="text-xs text-slate-500 bg-blue-50 p-3 rounded border border-blue-100">
                     <strong>Preferred Test:</strong> Seated Saline Suppression Test (SSST) or Oral Sodium Loading.
                     <br/><br/>
                     <em>Positive Result:</em> Post-infusion Aldosterone > 10 ng/dL usually confirms PA.
                   </div>
                 </div>
               </div>
             </div>
          </div>
        }

        <!-- STAGE 2: SUBTYPING (AVS) -->
        @if (stage() === 'subtyping') {
          <div class="p-6 md:p-8 animate-fade-in space-y-6">
            <div class="flex items-start gap-4 mb-6">
               <div class="bg-purple-100 p-3 rounded-full text-purple-600">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="m5.45 5.11 4 2.57"/><path d="m18.55 18.89-4-2.57"/><path d="m18.55 5.11-4 2.57"/><path d="m5.45 18.89 4-2.57"/></svg>
               </div>
               <div class="space-y-2">
                 <h3 class="text-xl font-bold text-slate-900">Adrenal Venous Sampling (AVS) Decision Guide</h3>
                 <p class="text-slate-600 max-w-3xl">
                   AVS is the gold standard for distinguishing unilateral (surgically curable) from bilateral disease. Imaging alone is insufficient. However, select patients with a <strong>very high probability of unilateral disease</strong> may bypass AVS.
                 </p>
               </div>
             </div>

             <!-- AVS DECISION CALCULATOR -->
             <div class="bg-slate-900 rounded-xl p-6 md:p-8 text-white shadow-lg">
                <h4 class="text-lg font-bold text-purple-300 mb-6 border-b border-slate-700 pb-2">AVS Bypass Probability Assessment</h4>
                
                <div class="grid md:grid-cols-2 gap-8">
                  <div class="space-y-4">
                    <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <span class="text-sm font-medium">Age &lt; 35 years</span>
                      <input type="checkbox" [(ngModel)]="avsAge" class="w-5 h-5 rounded text-purple-500 focus:ring-purple-500 bg-slate-600 border-slate-500">
                    </label>

                    <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <span class="text-sm font-medium">Spontaneous Hypokalemia</span>
                      <input type="checkbox" [(ngModel)]="avsHypo" class="w-5 h-5 rounded text-purple-500 focus:ring-purple-500 bg-slate-600 border-slate-500">
                    </label>

                    <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <span class="text-sm font-medium">Aldosterone &gt; 30 ng/dL (830 pmol/L)</span>
                      <input type="checkbox" [(ngModel)]="avsAldo" class="w-5 h-5 rounded text-purple-500 focus:ring-purple-500 bg-slate-600 border-slate-500">
                    </label>

                    <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <span class="text-sm font-medium">CT: Unilateral adenoma (&gt;1cm)</span>
                      <input type="checkbox" [(ngModel)]="avsMass" class="w-5 h-5 rounded text-purple-500 focus:ring-purple-500 bg-slate-600 border-slate-500">
                    </label>
                    
                    <label class="flex items-center justify-between p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
                      <span class="text-sm font-medium">CT: Contralateral gland is normal</span>
                      <input type="checkbox" [(ngModel)]="avsContra" class="w-5 h-5 rounded text-purple-500 focus:ring-purple-500 bg-slate-600 border-slate-500">
                    </label>
                  </div>

                  <div class="bg-slate-800 rounded-xl p-6 flex flex-col justify-center items-center text-center border border-slate-700">
                     @if (avsRecommendation().bypass) {
                        <div class="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-500/30">
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                        </div>
                        <h5 class="text-xl font-bold text-white mb-2">Bypass AVS</h5>
                        <p class="text-emerald-300 text-sm font-medium">High Probability of Unilateral Disease</p>
                        <p class="text-slate-400 text-xs mt-4 leading-relaxed">
                          Patient meets strict criteria (Young age + Marked biochemical phenotype + clear anatomical target). Proceed directly to <strong>Unilateral Adrenalectomy</strong>.
                        </p>
                     } @else {
                        <div class="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-purple-500/30">
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                        </div>
                        <h5 class="text-xl font-bold text-white mb-2">Perform AVS</h5>
                        <p class="text-purple-300 text-sm font-medium">Standard of Care</p>
                        <p class="text-slate-400 text-xs mt-4 leading-relaxed">
                          Imaging alone is insufficient (discordance rate ~40%). If patient is a surgical candidate, AVS is required to confirm lateralization.
                        </p>
                     }
                  </div>
                </div>
             </div>
             
             <!-- Technical Note for AVS -->
             <div class="bg-slate-50 p-4 rounded-lg border-l-4 border-slate-400 text-slate-600 text-sm">
               <strong>Note:</strong> AVS should be performed by an experienced interventional radiologist. Success is defined by the Selectivity Index (Cortisol gradient between Adrenal Vein and IVC). Lateralization is defined by the Lateralization Index (Aldo/Cortisol ratio dominant vs non-dominant).
             </div>
          </div>
        }

        <!-- STAGE 3: MANAGEMENT -->
        @if (stage() === 'treatment') {
          <div class="p-6 md:p-8 animate-fade-in space-y-8">
             <div class="grid md:grid-cols-2 gap-8">
               
               <!-- Surgical Path -->
               <div class="space-y-4">
                 <div class="flex items-center gap-3 mb-2">
                   <span class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">S</span>
                   <h3 class="text-lg font-bold text-slate-900">Surgical Management</h3>
                 </div>
                 <div class="bg-emerald-50 rounded-xl p-5 border border-emerald-100 h-full">
                    <h4 class="font-bold text-emerald-900 text-sm uppercase tracking-wide mb-3">Laparoscopic Adrenalectomy</h4>
                    <ul class="space-y-3 text-sm text-slate-700">
                      <li class="flex items-start gap-2">
                        <span class="text-emerald-500 font-bold">•</span>
                        <span><strong>Indication:</strong> Proven unilateral disease (via AVS or high-prob bypass criteria).</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-emerald-500 font-bold">•</span>
                        <span><strong>Outcome:</strong> Cures hypokalemia in >98%. Cures hypertension in ~40-60% (significantly improves control in remainder).</span>
                      </li>
                      <li class="flex items-start gap-2">
                        <span class="text-emerald-500 font-bold">•</span>
                        <span><strong>Pre-op:</strong> Correct hypokalemia. Treat with MRA for 3-4 weeks pre-op to control BP and reverse metabolic effects.</span>
                      </li>
                       <li class="flex items-start gap-2">
                        <span class="text-emerald-500 font-bold">•</span>
                        <span><strong>Post-op:</strong> Stop MRA/K+ supplements day 1. Monitor BP/K+. Evaluate biochem cure (Aldo/Renin) at 3 months.</span>
                      </li>
                    </ul>
                 </div>
               </div>

               <!-- Medical Path -->
               <div class="space-y-4">
                 <div class="flex items-center gap-3 mb-2">
                   <span class="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">M</span>
                   <h3 class="text-lg font-bold text-slate-900">Medical Management</h3>
                 </div>
                 <div class="bg-blue-50 rounded-xl p-5 border border-blue-100 h-full">
                    <h4 class="font-bold text-blue-900 text-sm uppercase tracking-wide mb-3">MRA Titration Protocol</h4>
                    
                    <div class="space-y-4 text-sm">
                      <div class="bg-white p-3 rounded border border-blue-100 shadow-sm">
                        <p class="font-bold text-slate-900">1. Initiation</p>
                        <p class="text-slate-600 mt-1">Start Spironolactone 12.5–25 mg OD (or Eplerenone 25 mg BID).</p>
                      </div>

                      <div class="bg-white p-3 rounded border border-blue-100 shadow-sm">
                        <p class="font-bold text-slate-900">2. Target Goals</p>
                        <ul class="list-disc pl-4 mt-1 text-slate-600 space-y-1">
                          <li>Normal BP</li>
                          <li>Normal Potassium</li>
                          <li><strong>Un-suppressed Renin</strong> (Crucial Biomarker)</li>
                        </ul>
                      </div>

                      <div class="bg-white p-3 rounded border border-blue-100 shadow-sm">
                        <p class="font-bold text-slate-900">3. Titration Logic</p>
                        <p class="text-slate-600 mt-1 mb-2">Check Renin/BP/K+ every 3 months.</p>
                        <div class="grid grid-cols-2 gap-2 text-xs">
                          <div class="p-2 bg-slate-50 rounded text-slate-700">
                             <strong>Renin Low?</strong> Increase MRA dose.
                          </div>
                          <div class="p-2 bg-slate-50 rounded text-slate-700">
                             <strong>Renin Normal?</strong> Add CCB/Thiazide if BP still high.
                          </div>
                        </div>
                      </div>
                    </div>
                 </div>
               </div>

             </div>
          </div>
        }

      </div>
    </div>
  `
})
export class TreatmentAlgoComponent {
  stage = signal<'confirmation' | 'subtyping' | 'treatment'>('confirmation');
  
  // Internal Signals for State
  protected _confSpontHypo = signal(false);
  protected _confSuppRenin = signal(false);
  protected _confHighAldo = signal(false);

  protected _avsAge = signal(false);
  protected _avsHypo = signal(false);
  protected _avsAldo = signal(false);
  protected _avsMass = signal(false);
  protected _avsContra = signal(false);

  // Getters and Setters for binding (Proxy Pattern)
  // This allows strict template type checking to work with ngModel + Signals
  get confSpontHypo() { return this._confSpontHypo(); }
  set confSpontHypo(v: boolean) { this._confSpontHypo.set(v); }

  get confSuppRenin() { return this._confSuppRenin(); }
  set confSuppRenin(v: boolean) { this._confSuppRenin.set(v); }

  get confHighAldo() { return this._confHighAldo(); }
  set confHighAldo(v: boolean) { this._confHighAldo.set(v); }

  get avsAge() { return this._avsAge(); }
  set avsAge(v: boolean) { this._avsAge.set(v); }

  get avsHypo() { return this._avsHypo(); }
  set avsHypo(v: boolean) { this._avsHypo.set(v); }

  get avsAldo() { return this._avsAldo(); }
  set avsAldo(v: boolean) { this._avsAldo.set(v); }

  get avsMass() { return this._avsMass(); }
  set avsMass(v: boolean) { this._avsMass.set(v); }

  get avsContra() { return this._avsContra(); }
  set avsContra(v: boolean) { this._avsContra.set(v); }

  // AVS Recommendation Logic (Computed derived from signals)
  avsRecommendation = computed(() => {
    // Guidelines suggest bypassing AVS if ALL criteria are met
    const allCriteriaMet = this._avsAge() && this._avsHypo() && this._avsAldo() && this._avsMass() && this._avsContra();
    
    return {
      bypass: allCriteriaMet
    };
  });
}
