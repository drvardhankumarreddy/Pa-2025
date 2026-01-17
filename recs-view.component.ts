import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recs-view',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8 animate-fade-in max-w-4xl mx-auto pb-12">
      <div class="border-b border-slate-200 pb-4">
        <h2 class="text-3xl font-bold text-slate-900">Clinical Practice Recommendations</h2>
        <p class="text-slate-500 mt-2">Endocrine Society 2025 Guidelines • Developer: Dr. Vardhan Kumar Reddy</p>
      </div>
      
      <div class="space-y-8">
        @for (rec of recommendations; track rec.id) {
          <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <!-- Header/Main Text -->
            <div class="p-6">
              <div class="flex items-start gap-4">
                 <div class="flex-shrink-0">
                    <span class="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-700 text-sm font-bold">
                      {{rec.id}}
                    </span>
                 </div>
                 <div class="space-y-3">
                    <p class="text-lg text-slate-900 font-semibold leading-relaxed">{{ rec.text }}</p>
                    
                    <!-- Rationale Section (Comprehensive) -->
                    <div class="bg-slate-50 border-l-4 border-blue-400 p-4 rounded-r-lg mt-2">
                       <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Rationale</h4>
                       <p class="text-sm text-slate-700 leading-relaxed">{{ rec.rationale }}</p>
                    </div>
                 </div>
              </div>
              
              <!-- Technical Remarks Accordion -->
              <div class="mt-4 pt-4 border-t border-slate-100 ml-12">
                <details class="group">
                  <summary class="flex items-center gap-2 text-sm text-blue-600 cursor-pointer hover:text-blue-800 font-medium list-none select-none">
                    <span class="transition-transform group-open:rotate-90">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                    </span>
                    Technical Remarks & Nuances
                  </summary>
                  <div class="mt-3 text-sm text-slate-600 space-y-2 pl-2">
                    @for (remark of rec.remarks; track remark) {
                      <div class="flex items-start gap-2">
                         <span class="text-blue-300 mt-1">•</span>
                         <span>{{ remark }}</span>
                      </div>
                    }
                  </div>
                </details>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class RecsViewComponent {
  recommendations = [
    {
      id: 1,
      text: "In all individuals with hypertension, we suggest screening for primary aldosteronism (PA).",
      rationale: "PA is now recognized as a major public health issue, affecting over 10% of hypertensive patients and up to 25% of those with resistant hypertension. Early detection is critical because PA confers a significantly higher risk of cardiovascular events (stroke, atrial fibrillation, heart failure) and kidney damage compared to essential hypertension, independent of blood pressure levels. The previous approach of screening only 'high-risk' groups missed a substantial number of cases.",
      remarks: [
        "This is a conditional recommendation depending on available resources and patient preference.",
        "Screening should include plasma aldosterone and renin (concentration or activity).",
        "A positive screen is the critical first step to targeted therapy."
      ]
    },
    {
      id: 2,
      text: "In individuals with hypertension and PA, we suggest PA-specific therapy (medical or surgical) over standard antihypertensive management.",
      rationale: "Blocking the mineralocorticoid receptor or removing the source of excess aldosterone reverses the specific cardiovascular and renal toxicity caused by aldosterone. Studies show that patients treated with specific therapy (Adrenalectomy or MRAs) have significantly better long-term outcomes than those treated with non-specific blood pressure medications.",
      remarks: [
        "Specific therapy includes Adrenalectomy for unilateral disease.",
        "Mineralocorticoid Receptor Antagonists (MRAs) for bilateral disease or non-surgical candidates.",
        "Goal is normalization of BP and potassium, and un-suppression of renin."
      ]
    },
    {
      id: 3,
      text: "We suggest screening with serum/plasma aldosterone concentration and plasma renin (concentration or activity).",
      rationale: "The Aldosterone-Renin Ratio (ARR) is the most reliable screening tool. While aldosterone levels alone can be misleading, the suppression of renin in the presence of 'normal' or high aldosterone is the hallmark of autonomous secretion. Testing should ideally be performed in the morning when aldosterone secretion is highest due to circadian rhythm.",
      remarks: [
        "Samples should be collected in the morning, with the patient seated.",
        "Hypokalemia should be corrected prior to testing to avoid false negatives (low potassium suppresses aldosterone).",
        "A positive screen requires suppressed renin AND elevated ARR."
      ]
    },
    {
      id: 4,
      text: "In patients with a positive screen, we suggest aldosterone suppression testing (AST) when results suggest intermediate probability.",
      rationale: "Screening tests can have false positives. Suppression testing (like Oral Sodium Loading or Saline Infusion) confirms the diagnosis by proving that aldosterone cannot be suppressed by volume expansion. However, in patients with a very high pre-test probability (High Probability phenotype), confirmatory testing adds cost without changing management and can be skipped.",
      remarks: [
        "Skip AST if: Spontaneous hypokalemia + Suppressed Renin + Aldo > 20 ng/dL.",
        "Skip AST if: Patient declines surgery (proceed to medical trial).",
        "Perform AST if: Intermediate probability and patient desires potential surgical cure."
      ]
    },
    {
      id: 5,
      text: "We suggest medical therapy or surgical therapy with choice based on lateralization and candidacy.",
      rationale: "The distinction between unilateral (adenoma) and bilateral (hyperplasia) disease is fundamental. Unilateral disease can be cured surgically, often eliminating the need for lifelong medication. Bilateral disease requires lifelong MRA therapy. Patient values regarding surgery vs. medication adherence play a major role.",
      remarks: [
        "Bilateral disease -> Medical Therapy (MRA).",
        "Unilateral disease + Surgical Candidate -> Laparoscopic Adrenalectomy.",
        "Unilateral disease + Poor Candidate -> Medical Therapy."
      ]
    },
    {
      id: 6,
      text: "In PA patients considering surgery, we suggest adrenal lateralization with CT and Adrenal Venous Sampling (AVS).",
      rationale: "Imaging (CT/MRI) alone is insufficient because non-functioning adrenal nodules are common in the general population (incidentalomas), and small functioning micro-adenomas may be invisible on CT. AVS allows functional assessment by measuring aldosterone secretion directly from each gland. Relying solely on CT can lead to removing the wrong adrenal gland.",
      remarks: [
        "AVS is the gold standard for lateralization.",
        "Exception: Young patients (<35 years) with marked PA and a clear unilateral adenoma on CT may proceed to surgery without AVS, as incidentalomas are rare in this age group."
      ]
    },
    {
      id: 7,
      text: "In PA patients on medical therapy whose BP is uncontrolled and renin suppressed, we suggest increasing therapy to raise renin.",
      rationale: "Suppressed renin indicates that the mineralocorticoid receptor is still over-activated by aldosterone and the patient is volume-expanded. The goal of MRA therapy is not just BP control, but the 'un-suppression' of renin (getting renin to rise), which serves as a biomarker that the aldosterone excess is effectively blocked.",
      remarks: [
        "Renin is a biomarker for therapeutic efficacy.",
        "If BP is controlled but renin remains suppressed, increase MRA dose.",
        "If renin is not suppressed (normal/high) but BP is high, add a different class of antihypertensive (e.g., CCB)."
      ]
    },
    {
      id: 8,
      text: "In PA patients with adrenal adenoma, we suggest a dexamethasone suppression test.",
      rationale: "Co-secretion of cortisol (autonomous cortisol secretion) is increasingly recognized in adrenal adenomas. If present, it can affect surgical risk (post-op adrenal insufficiency) and metabolic outcomes. It is crucial to identify 'Conn-shing' syndrome (PA + mild Cushing's).",
      remarks: [
        "1mg overnight dexamethasone suppression test.",
        "Rules out autonomous cortisol co-secretion."
      ]
    },
    {
      id: 9,
      text: "We suggest spironolactone over other MRAs due to cost/availability, but suggest eplerenone if side effects occur.",
      rationale: "Spironolactone is potent and inexpensive but blocks androgen and progesterone receptors, leading to side effects like gynecomastia in men and menstrual irregularities in women. Eplerenone is more selective and avoids these side effects, but has a shorter half-life (requires twice-daily dosing) and is less potent.",
      remarks: [
        "Spironolactone: Once daily, monitor for anti-androgenic effects.",
        "Eplerenone: Twice daily, fewer hormonal side effects.",
        "Finerenone: Emerging option (non-steroidal MRA), primarily studied in kidney disease."
      ]
    },
    {
      id: 10,
      text: "We suggest using MRAs rather than ENaC inhibitors (amiloride) for medical treatment.",
      rationale: "MRAs block the deleterious effects of aldosterone on the heart and blood vessels directly. ENaC inhibitors (like amiloride) only block the sodium channel to lower BP/raise potassium but do not prevent aldosterone-mediated fibrosis and inflammation in tissues.",
      remarks: [
        "MRAs provide specific cardiovascular protection.",
        "Amiloride can be an add-on if intolerant to MRAs."
      ]
    }
  ];
}
