import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-screening-tool',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">PA Screening Calculator</h2>
          <p class="text-slate-500 text-sm mt-1">Aldosterone-Renin Ratio (ARR) with Assay Adjustment</p>
        </div>
        <div class="hidden md:block">
             <span class="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">Guidelines 2025</span>
        </div>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-8">
        
        <!-- Assay Method Selector -->
        <div class="bg-slate-50 p-4 rounded-lg border border-slate-200">
          <label class="block text-sm font-semibold text-slate-900 mb-2">Measurement Method</label>
          <div class="flex gap-4">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="method" value="immunoassay" [(ngModel)]="method" class="text-blue-600 focus:ring-blue-500 h-4 w-4">
              <span class="text-sm text-slate-700">Immunoassay</span>
            </label>
             <label class="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="method" value="lcms" [(ngModel)]="method" class="text-blue-600 focus:ring-blue-500 h-4 w-4">
              <span class="text-sm text-slate-700">LC-MS/MS (Mass Spectrometry)</span>
            </label>
          </div>
          <p class="text-xs text-slate-500 mt-2">
            @if (method === 'lcms') {
              <strong>Note:</strong> LC-MS/MS is the preferred method due to higher specificity (no cross-reactivity).
            } @else {
              <strong>Note:</strong> Immunoassays are common but less specific than LC-MS/MS. Results usually correlate well but can overestimate Aldo.
            }
          </p>
        </div>

        <!-- Inputs -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- Aldosterone Input -->
          <div class="space-y-3">
            <label class="block text-sm font-semibold text-slate-700">Aldosterone (PAC)</label>
            <div class="flex rounded-lg shadow-sm">
              <input 
                type="number" 
                [(ngModel)]="aldoValue"
                placeholder="Enter value"
                class="flex-1 block w-full rounded-l-md border-slate-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border"
              />
              <select 
                [(ngModel)]="aldoUnit"
                class="inline-flex items-center rounded-r-md border border-l-0 border-slate-300 bg-slate-50 px-2 text-slate-500 sm:text-sm focus:border-blue-500 focus:ring-blue-500 max-w-[100px]"
              >
                <option value="ng/dL">ng/dL</option>
                <option value="pmol/L">pmol/L</option>
                <option value="ng/L">ng/L</option>
              </select>
            </div>
            <p class="text-xs text-slate-400">Ideally collected in morning, seated position.</p>
          </div>

          <!-- Renin Input -->
          <div class="space-y-3">
            <label class="block text-sm font-semibold text-slate-700">Renin</label>
             <div class="flex rounded-lg shadow-sm mb-2">
               <select 
                [(ngModel)]="reninType"
                class="block w-full rounded-md border-slate-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm border mb-2"
              >
                <option value="PRA">Plasma Renin Activity (PRA)</option>
                <option value="DRC">Direct Renin Concentration (DRC)</option>
              </select>
            </div>
            <div class="flex rounded-lg shadow-sm">
              <input 
                type="number" 
                [(ngModel)]="reninValue"
                placeholder="Enter value"
                class="flex-1 block w-full rounded-l-md border-slate-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border"
              />
              <select 
                [(ngModel)]="reninUnit"
                class="inline-flex items-center rounded-r-md border border-l-0 border-slate-300 bg-slate-50 px-2 text-slate-500 sm:text-sm focus:border-blue-500 focus:ring-blue-500 max-w-[120px]"
              >
                @if (reninType === 'PRA') {
                  <option value="ng/mL/h">ng/mL/h</option>
                  <option value="ng/L/s">ng/L/s</option>
                } @else {
                  <option value="mU/L">mU/L</option>
                  <option value="pg/mL">pg/mL</option>
                  <option value="ng/L">ng/L</option>
                }
              </select>
            </div>
            <p class="text-xs text-slate-400">
               @if (reninType === 'PRA') { Suppressed if &le; 1.0 ng/mL/h }
               @else { Suppressed if &le; 8.2 mU/L }
            </p>
          </div>
          
          <!-- Potassium Input (Contextual) -->
          <div class="space-y-3 md:col-span-2">
            <label class="block text-sm font-semibold text-slate-700">Serum Potassium (Optional)</label>
            <div class="flex rounded-lg shadow-sm max-w-xs">
              <input 
                type="number" 
                [(ngModel)]="kValue"
                placeholder="e.g. 3.5"
                class="flex-1 block w-full rounded-l-md border-slate-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2.5 border"
              />
              <span class="inline-flex items-center rounded-r-md border border-l-0 border-slate-300 bg-slate-50 px-3 text-slate-500 sm:text-sm">
                mmol/L
              </span>
            </div>
             <p class="text-xs text-slate-400">Hypokalemia should be corrected before screening if possible.</p>
          </div>

        </div>

        <!-- Results Section -->
        @if (result(); as res) {
          <div class="mt-8 pt-8 border-t border-slate-100">
            <div [class]="'rounded-lg p-6 ' + res.bgClass">
              <div class="flex items-start gap-4">
                <div [class]="'p-2 rounded-full ' + res.iconBgClass">
                  <span [class]="'text-xl font-bold ' + res.iconColorClass">{{ res.iconChar }}</span>
                </div>
                <div>
                  <h3 [class]="'text-lg font-bold ' + res.textClass">{{ res.title }}</h3>
                  <div class="mt-2 text-sm text-slate-700 space-y-1">
                    <p><strong>Calculated ARR:</strong> {{ res.arrFormatted }}</p>
                    <p><strong>Interpretation:</strong> {{ res.description }}</p>
                    <p class="text-xs text-slate-500 mt-1">Method: {{ res.methodDisplay }}</p>
                  </div>
                  @if (res.action) {
                    <div class="mt-4">
                      <p class="text-sm font-semibold text-slate-900">Recommended Action:</p>
                      <p class="text-sm text-slate-700">{{ res.action }}</p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
        }

        <!-- Technical Note -->
        <div class="bg-blue-50 p-4 rounded-lg text-xs text-blue-800 space-y-2">
          <p class="font-semibold">Technical Note on Cutoffs & Conversions:</p>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Positive Screen:</strong> Suppressed Renin AND Elevated Aldosterone AND Elevated ARR.</li>
            <li><strong>Standard PRA Cutoff:</strong> ARR > 20 (ng/dL / ng/mL/h).</li>
            <li><strong>Standard DRC Cutoff:</strong> ARR > 2.4 (ng/dL / mU/L).</li>
            <li><strong>Conversions Used:</strong>
              <ul class="list-disc pl-4 mt-1 text-blue-700">
                <li>Aldo: 1 ng/dL = 27.7 pmol/L = 10 ng/L</li>
                <li>Renin (PRA): 1 ng/L/s = 3.6 ng/mL/h</li>
                <li>Renin (DRC): 1 pg/mL ≈ 1.67 mU/L (Typical assay approximation)</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `
})
export class ScreeningToolComponent {
  // Underlying Signals
  protected _method = signal<'immunoassay' | 'lcms'>('immunoassay');
  protected _aldoValue = signal<number | null>(null);
  protected _aldoUnit = signal<'ng/dL' | 'pmol/L' | 'ng/L'>('ng/dL');
  protected _reninValue = signal<number | null>(null);
  protected _reninType = signal<'PRA' | 'DRC'>('PRA');
  protected _reninUnit = signal<string>('ng/mL/h');
  protected _kValue = signal<number | null>(null);

  // Getters/Setters for Template Binding
  // Setters typed loosely (any/string) to prevent strict template errors during compilation
  
  get method() { return this._method(); }
  set method(v: string) { 
    if (v === 'immunoassay' || v === 'lcms') this._method.set(v); 
  }

  get aldoValue() { return this._aldoValue(); }
  set aldoValue(v: number | null) { this._aldoValue.set(v); }

  get aldoUnit() { return this._aldoUnit(); }
  set aldoUnit(v: any) { this._aldoUnit.set(v); }

  get reninValue() { return this._reninValue(); }
  set reninValue(v: number | null) { this._reninValue.set(v); }

  get reninType() { return this._reninType(); }
  set reninType(v: any) { 
    if (v === 'PRA' || v === 'DRC') {
        this._reninType.set(v);
        // UX: Auto-switch units when type changes
        if (v === 'PRA') this._reninUnit.set('ng/mL/h');
        else this._reninUnit.set('mU/L');
    }
  }

  get reninUnit() { return this._reninUnit(); }
  set reninUnit(v: any) { this._reninUnit.set(v); }

  get kValue() { return this._kValue(); }
  set kValue(v: number | null) { this._kValue.set(v); }

  // Computed result (uses internal signals)
  result = computed(() => {
    const aldo = this._aldoValue();
    const renin = this._reninValue();
    const aUnit = this._aldoUnit();
    const rType = this._reninType();
    const rUnit = this._reninUnit();
    const method = this._method();

    if (aldo === null || renin === null) return null;

    // --- 1. Normalize Aldosterone to ng/dL ---
    let aldoNgDl = 0;
    if (aUnit === 'ng/dL') aldoNgDl = aldo;
    else if (aUnit === 'pmol/L') aldoNgDl = aldo / 27.7;
    else if (aUnit === 'ng/L') aldoNgDl = aldo / 10;

    // --- 2. Normalize Renin ---
    let reninNorm = 0;
    
    if (rType === 'PRA') {
        // Target: ng/mL/h
        if (rUnit === 'ng/mL/h') reninNorm = renin;
        else if (rUnit === 'ng/L/s') reninNorm = renin * 3.6; 
        else reninNorm = renin; 
    } else {
        // Target: mU/L
        if (rUnit === 'mU/L') reninNorm = renin;
        else if (rUnit === 'pg/mL' || rUnit === 'ng/L') reninNorm = renin * 1.67; 
        else reninNorm = renin;
    }

    // --- 3. Thresholds ---
    const aldoThresholdNg = 10; 
    
    // Suppressed Renin Thresholds
    const isReninSuppressed = rType === 'PRA' 
        ? reninNorm <= 1.0 
        : reninNorm <= 8.2;
    
    // ARR Calculation
    let arr = 0;
    let cutoff = 0;
    let arrFormatted = '';

    if (rType === 'PRA') {
      arr = aldoNgDl / reninNorm;
      cutoff = 20;
      arrFormatted = `${arr.toFixed(1)} (ng/dL / ng/mL/h)`;
    } else {
      arr = aldoNgDl / reninNorm;
      cutoff = 2.4; 
      arrFormatted = `${arr.toFixed(1)} (ng/dL / mU/L)`;
    }

    const isArrHigh = arr > cutoff;
    const isAldoHigh = aldoNgDl >= aldoThresholdNg;
    const methodDisplay = method === 'lcms' ? 'LC-MS/MS' : 'Immunoassay';

    // Logic determination
    if (isReninSuppressed && isArrHigh && isAldoHigh) {
      return {
        title: 'Positive Screen',
        description: `Renin is suppressed, Aldosterone is elevated (≥10 ng/dL), and ARR is above threshold (${cutoff}).`,
        action: 'Proceed to confirmatory testing (if lateralization probability is intermediate) or subtyping. Refer to Management Algorithm.',
        bgClass: 'bg-red-50 border border-red-200',
        textClass: 'text-red-800',
        iconBgClass: 'bg-red-100',
        iconColorClass: 'text-red-600',
        iconChar: '!',
        arrFormatted,
        methodDisplay
      };
    } else if (isReninSuppressed && isArrHigh && !isAldoHigh) {
      return {
        title: 'Inconclusive / Monitor',
        description: `ARR is elevated and Renin suppressed, but Aldosterone levels (<10 ng/dL) are not frankly elevated.`,
        action: 'Consider interfering medications (beta-blockers). Repeat testing. Ensure hypokalemia is corrected.',
        bgClass: 'bg-amber-50 border border-amber-200',
        textClass: 'text-amber-800',
        iconBgClass: 'bg-amber-100',
        iconColorClass: 'text-amber-600',
        iconChar: '?',
        arrFormatted,
        methodDisplay
      };
    } else if (!isReninSuppressed && isAldoHigh) {
       return {
        title: 'Screen Negative (Secondary?)',
        description: 'Renin is NOT suppressed. Elevated Aldosterone with elevated Renin suggests secondary causes.',
        action: 'Investigate secondary causes (renovascular, diuretic use). PA is unlikely.',
        bgClass: 'bg-slate-100 border border-slate-200',
        textClass: 'text-slate-800',
        iconBgClass: 'bg-slate-200',
        iconColorClass: 'text-slate-600',
        iconChar: 'X',
        arrFormatted,
        methodDisplay
      };
    } else {
      return {
        title: 'Screen Negative',
        description: 'Results do not meet criteria for Primary Aldosteronism.',
        action: 'Continue standard hypertension management. Re-screen if clinical picture changes.',
        bgClass: 'bg-emerald-50 border border-emerald-200',
        textClass: 'text-emerald-800',
        iconBgClass: 'bg-emerald-100',
        iconColorClass: 'text-emerald-600',
        iconChar: '✓',
        arrFormatted,
        methodDisplay
      };
    }
  });
}
