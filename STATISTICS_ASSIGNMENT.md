---
title: Statistics Assignment - Complete Solutions
type: assignment
course: Data Analytics
date: 2025-12-03
---

# Statistics Assignment - Complete Solutions

**Student Name:** _[Your Name]_  
**Course:** Data Analytics  
**Assignment:** Statistical Analysis with t-Tests  
**Date:** December 3, 2025

---

## Table of Contents

- [Question 1: Paired Sample t-Test](#question-1-paired-sample-t-test)
- [Question 2: Independent Samples t-Test](#question-2-independent-samples-t-test)
- [Question 3: 98% Confidence Interval Analysis](#question-3-98-confidence-interval-analysis)
- [Question 4: One-Sample t-Test](#question-4-one-sample-t-test)
- [Assignment Summary](#assignment-summary)

---

# Question 1: Paired Sample t-Test
**Topic:** Speed Camp Effectiveness Analysis

## Problem Statement
Determine if a speed camp improved football players' 30-yard dash times. Lower times indicate faster speeds.

**Data:**
- Before: 5.08, 3.92, 7.09, 8.77, 5.69, 9.23, 7.44, 8.22, 4.34, 8.53, 6.50, 8.42, 8.33, 2.67, 7.83
- After: 5.45, 4.08, 7.97, 6.96, 5.88, 8.53, 7.86, 8.76, 4.08, 9.02, 6.99, 8.87, 8.67, 2.98, 7.87

## a) Hypotheses

**Null Hypothesis (H₀):** μd ≤ 0  
The speed camp has no effect or makes players slower (times did not decrease).

**Alternative Hypothesis (H₁):** μd > 0  
The speed camp decreased times, meaning players got faster.

**Test Type:** One-tailed (right-tailed) paired sample t-test  
**Significance Level:** α = 0.05

## b) Manual Calculations

### Step 1: Difference Table

| Player | Before | After | Difference (d) |
|--------|--------|-------|----------------|
| 1 | 5.08 | 5.45 | -0.37 |
| 2 | 3.92 | 4.08 | -0.16 |
| 3 | 7.09 | 7.97 | -0.88 |
| 4 | 8.77 | 6.96 | 1.81 |
| 5 | 5.69 | 5.88 | -0.19 |
| 6 | 9.23 | 8.53 | 0.70 |
| 7 | 7.44 | 7.86 | -0.42 |
| 8 | 8.22 | 8.76 | -0.54 |
| 9 | 4.34 | 4.08 | 0.26 |
| 10 | 8.53 | 9.02 | -0.49 |
| 11 | 6.50 | 6.99 | -0.49 |
| 12 | 8.42 | 8.87 | -0.45 |
| 13 | 8.33 | 8.67 | -0.34 |
| 14 | 2.67 | 2.98 | -0.31 |
| 15 | 7.83 | 7.87 | -0.04 |

**Sample size:** n = 15

### Step 2: Mean Difference

```
Σd = -1.91
d̄ = Σd / n = -1.91 / 15 = -0.1273 seconds
```

### Step 3: Standard Deviation

```
Σ(d - d̄)² = 6.0273
s²d = 6.0273 / 14 = 0.4305
sd = √0.4305 = 0.6561 seconds
```

### Step 4: Standard Error

```
SE = sd / √n = 0.6561 / √15 = 0.1694 seconds
```

### Step 5: t-Statistic

```
t = d̄ / SE = -0.1273 / 0.1694 = -0.7516
```

### Step 6: Degrees of Freedom

```
df = n - 1 = 14
```

### Step 7: Critical Value

```
t_critical (α=0.05, df=14, one-tail) = 1.761
```

### Step 8: p-Value

```
p-value ≈ 0.7675
```

## c) Excel Instructions

1. **Enable Data Analysis ToolPak:** File → Options → Add-ins → Analysis ToolPak
2. **Enter Data:** Column A (Before), Column B (After)
3. **Run Test:** Data → Data Analysis → t-Test: Paired Two Sample for Means
4. **Configure:**
   - Variable 1 Range: A1:A16
   - Variable 2 Range: B1:B16
   - Hypothesized Mean Difference: 0
   - Alpha: 0.05
5. **Interpret:** P(T<=t) one-tail = 0.2325; For right-tail: p = 1 - 0.2325 = 0.7675

## d) SPSS Instructions

1. **Enter Data:** Create two columns (Before, After)
2. **Access Test:** Analyze → Compare Means → Paired-Samples T Test
3. **Select Variables:** Move Before to Variable1, After to Variable2
4. **Run Test:** Click OK
5. **Interpret:** Sig.(2-tailed) = 0.465; For one-tail: 0.465/2 = 0.2325; Right-tail: 1 - 0.2325 = 0.7675

## e) Conclusion

**Decision:** FAIL TO REJECT H₀

**Statistical Reasoning:**
- t-statistic (-0.7516) < t-critical (1.761)
- p-value (0.7675) > α (0.05)

**Plain English Conclusion:**

At the α = 0.05 significance level, there is NOT sufficient evidence to conclude that the speed camp improved football players' 30-yard dash times. In fact, times increased by an average of 0.127 seconds (players got slower), though this increase is not statistically significant.

**Recommendation:** The speed camp should be re-evaluated as it did not demonstrate effectiveness in improving speed.

### Summary Table

| Statistic | Value |
|-----------|-------|
| n | 15 |
| d̄ | -0.1273 s |
| sd | 0.6561 s |
| SE | 0.1694 s |
| t | -0.7516 |
| df | 14 |
| t_critical | 1.761 |
| p-value | 0.7675 |
| **Decision** | **Fail to reject H₀** |
| **Conclusion** | **Camp did NOT improve speed** |

---

# Question 2: Independent Samples t-Test
**Topic:** Comparing Old vs New Textbook Test Scores

## Problem Statement
Test if a new textbook leads to higher test scores compared to an old textbook.

**Data:**
- Old Textbook: 80, 86, 95, 89, 94, 88, 85, 83, 88, 70, 72, 76, 68, 90, 89
- New Textbook: 87, 89, 97, 90, 96, 84, 88, 84, 79, 72, 71, 79, 66, 94, 85

## a) Hypotheses

**Null Hypothesis (H₀):** μ_new ≤ μ_old  
The new textbook does NOT produce higher scores.

**Alternative Hypothesis (H₁):** μ_new > μ_old  
The new textbook DOES produce higher scores.

**Test Type:** One-tailed (right-tailed) independent samples t-test  
**Significance Level:** α = 0.05

## b) Calculations

### Sample Sizes
```
n₁ = 15 (Old)
n₂ = 15 (New)
```

### Means
```
x̄₁ = 1,253 / 15 = 83.5333 (Old)
x̄₂ = 1,261 / 15 = 84.0667 (New)
Difference = 0.5334
```

### Standard Deviations
```
s₁ = 8.5262 (Old)
s₂ = 9.2076 (New)
```

### Pooled Standard Deviation
```
s²_pooled = [(14)(72.6954) + (14)(84.7808)] / 28 = 78.7381
s_pooled = 8.8735
```

### Standard Error
```
SE = 8.8735 × √(1/15 + 1/15) = 3.2396
```

### t-Statistic
```
t = (84.0667 - 83.5333) / 3.2396 = 0.1646
```

### Degrees of Freedom
```
df = 15 + 15 - 2 = 28
```

### Critical Value
```
t_critical (α=0.05, df=28, one-tail) = 1.701
```

### p-Value
```
p-value ≈ 0.4352
```

## c) Excel Method

1. **Data Analysis ToolPak:** t-Test: Two-Sample Assuming Equal Variances
2. **Configure:**
   - Variable 1: Old Textbook (A1:A16)
   - Variable 2: New Textbook (B1:B16)
   - Alpha: 0.05
3. **Key Output:**
   - t Stat: -0.1646 (Excel calculates Old - New)
   - P(T<=t) one-tail: 0.4352
   - t Critical one-tail: 1.7011

## d) Conclusion

**Decision:** FAIL TO REJECT H₀

**Statistical Reasoning:**
- t-statistic (0.1646) < t-critical (1.701)
- p-value (0.4352) > α (0.05)

**Plain English Conclusion:**

At the α = 0.05 significance level, there is NOT sufficient evidence to conclude that the new textbook leads to significantly higher test scores. The difference of 0.53 points is negligible (0.53% improvement) and not statistically significant.

**Recommendation:** Do NOT switch to the new textbook based on this data. The minimal improvement does not justify the cost of switching.

### Summary Table

| Statistic | Value |
|-----------|-------|
| n₁ (Old) | 15 |
| n₂ (New) | 15 |
| x̄₁ | 83.53 |
| x̄₂ | 84.07 |
| Difference | 0.53 |
| s_pooled | 8.87 |
| SE | 3.24 |
| t | 0.1646 |
| df | 28 |
| t_critical | 1.701 |
| p-value | 0.4352 |
| **Decision** | **Fail to reject H₀** |
| **Conclusion** | **New textbook NOT significantly better** |

---

# Question 3: 98% Confidence Interval Analysis
**Topic:** Male vs Female Social Insight Scores

## Problem Statement
Test if male and female college students differ in social insight scores using a 98% confidence interval approach.

**Given Data:**
- Males: n=10, x̄=25.66, s=5.67
- Females: n=10, x̄=26.34, s=5.89

## a) Hypotheses

**Null Hypothesis (H₀):** μ_male = μ_female  
There is no difference in social insight scores.

**Alternative Hypothesis (H₁):** μ_male ≠ μ_female  
There IS a difference in social insight scores.

**Test Type:** Two-tailed independent samples t-test  
**Confidence Level:** 98% (α = 0.02)

## b) Calculations

### Difference in Means
```
x̄₁ - x̄₂ = 25.66 - 26.34 = -0.68
```

### Pooled Standard Deviation
```
s₁² = (5.67)² = 32.1489
s₂² = (5.89)² = 34.6921
s²_pooled = [(9)(32.1489) + (9)(34.6921)] / 18 = 33.4205
s_pooled = 5.7812
```

### Standard Error
```
SE = 5.7812 × √(1/10 + 1/10) = 2.5856
```

### t-Statistic
```
t = -0.68 / 2.5856 = -0.2630
```

### Degrees of Freedom
```
df = 10 + 10 - 2 = 18
```

### Critical t-Value
```
t_critical (98% CI, df=18, two-tail) = ±2.552
```

## c) 98% Confidence Interval

### Margin of Error
```
ME = t_critical × SE = 2.552 × 2.5856 = 6.5984
```

### Confidence Interval Bounds
```
Lower = -0.68 - 6.5984 = -7.2784
Upper = -0.68 + 6.5984 = 5.9184
```

### Complete Interval
```
98% CI for (μ_male - μ_female) = (-7.28, 5.92)
```

**Interpretation:** We are 98% confident that the true difference in mean social insight scores between males and females lies between -7.28 and 5.92 points.

## d) Conclusion

### Does CI Include Zero?

**YES** - The interval (-7.28, 5.92) INCLUDES ZERO.

**What This Means:**
- Zero is a plausible value for the true difference
- We cannot rule out that there is NO difference
- We cannot conclude the groups are significantly different

**Decision:** FAIL TO REJECT H₀

**Statistical Reasoning:**
- The 98% CI contains zero
- |t| = 0.263 < t_critical = 2.552

**Plain English Conclusion:**

At the 98% confidence level, there is NOT sufficient evidence to conclude that male and female college students differ significantly in their social insight scores. The observed difference of 0.68 points is likely due to random sampling variability.

**Effect Size:** Cohen's d = 0.68 / 5.78 = 0.118 (very small effect)

### Visual Representation
```
    Favors Males    No Difference    Favors Females
         ←                |                  →
-10  -8  -6  -4  -2   0   2   4   6   8   10
     |←──────────────────────────→|
   -7.28           ↑             5.92
                   |
              Sample Mean
              Difference
                (-0.68)

★ The interval CROSSES ZERO → Cannot reject H₀
```

### Summary Table

| Statistic | Value |
|-----------|-------|
| n₁ (Males) | 10 |
| n₂ (Females) | 10 |
| x̄₁ | 25.66 |
| x̄₂ | 26.34 |
| Difference | -0.68 |
| s_pooled | 5.78 |
| SE | 2.59 |
| t | -0.263 |
| df | 18 |
| t_critical | ±2.552 |
| ME | 6.60 |
| **98% CI** | **(-7.28, 5.92)** |
| **CI includes 0?** | **YES** |
| **Decision** | **Fail to reject H₀** |
| **Conclusion** | **No significant difference** |

---

# Question 4: One-Sample t-Test
**Topic:** Harvard Law School LSAT Scores vs National Average

## Problem Statement
Determine if Harvard Law School freshmen score higher than the national average on LSATs.

**Given Information:**
- Population mean (national average): μ₀ = 500
- Sample size: n = 20
- Sample mean: x̄ = 550
- Sample standard deviation: s = 37

## a) Hypotheses

**Null Hypothesis (H₀):** μ = 500  
Harvard students do NOT score higher than the national average.

**Alternative Hypothesis (H₁):** μ > 500  
Harvard students DO score higher than the national average.

**Test Type:** One-tailed (right-tailed) one-sample t-test  
**Significance Level:** α = 0.05

## b) Calculations

### Standard Error
```
SE = s / √n = 37 / √20 = 37 / 4.4721 = 8.2734
```

### t-Statistic
```
t = (x̄ - μ₀) / SE = (550 - 500) / 8.2734 = 50 / 8.2734 = 6.0429
```

**Interpretation:** The sample mean is 6 standard errors above the hypothesized population mean - a very large difference!

### Degrees of Freedom
```
df = n - 1 = 20 - 1 = 19
```

### Critical t-Value
```
t_critical (α=0.05, df=19, one-tail) = 1.729
```

### p-Value
```
p-value < 0.0001 (approximately 0.000004)
```

**Interpretation:** The probability of observing a mean of 550 or higher if the true mean were 500 is less than 0.01% - essentially impossible by chance.

## c) Decision

### Comparison to Critical Value
```
t_calculated (6.04) > t_critical (1.729) ✓
```

### Visual Representation
```
    t-distribution (df = 19)
    
         |              Rejection Region
         |              (α = 0.05)
         |                    ↓
    ─────┼────────────────────█████████→
         0                  1.729
                              ↑
                         Critical Value
                         
                              Our t-statistic
                                   ↓
    ─────┼────────────────────┼────★────→
         0                  1.729  6.04
                              
★ Our t-statistic falls FAR into the rejection region!
```

### p-Value Comparison
```
p-value (0.000004) < α (0.05) ✓
```

**DECISION: REJECT H₀**

## d) Conclusion

**Statistical Conclusion:**

At the α = 0.05 significance level, there IS sufficient evidence to conclude that Harvard Law School freshmen score significantly higher than the national average of 500 on the LSAT.

**Detailed Interpretation:**

**What the data shows:**
- National average: 500
- Harvard sample mean: 550
- Difference: 50 points (10% higher)
- This is HIGHLY statistically significant

**Statistical Significance:**
- p-value < 0.0001 means this result would occur by chance less than 0.001% of the time
- This is extremely strong evidence

**Practical Significance:**
- 50-point difference is substantial
- Represents a 10% increase over national average
- Cohen's d = (550 - 500) / 37 = 1.35 (very large effect size)

**Plain English Conclusion:**

YES, Harvard Law School freshmen score significantly higher than the national average on the LSAT. The 50-point advantage is both statistically significant and practically meaningful, reflecting Harvard's highly selective admissions standards.

### Additional Analysis: 95% Confidence Interval

**One-sided lower bound:**
```
Lower = x̄ - (t_critical × SE) = 550 - (1.729 × 8.2734) = 535.70
```

**95% CI:** μ > 535.70

This confirms our conclusion - we're 95% confident the true mean is well above 500.

### Strength of Evidence

| p-value Range | Interpretation | Our Result |
|---------------|----------------|------------|
| p > 0.10 | No evidence | |
| 0.05 < p ≤ 0.10 | Weak evidence | |
| 0.01 < p ≤ 0.05 | Moderate evidence | |
| 0.001 < p ≤ 0.01 | Strong evidence | |
| p ≤ 0.001 | **Very strong evidence** | **✓ p < 0.0001** |

### Summary Table

| Statistic | Value |
|-----------|-------|
| μ₀ | 500 |
| n | 20 |
| x̄ | 550 |
| s | 37 |
| SE | 8.27 |
| t | 6.04 |
| df | 19 |
| t_critical | 1.729 |
| p-value | < 0.0001 |
| Cohen's d | 1.35 |
| **Decision** | **REJECT H₀** |
| **Conclusion** | **Harvard scores SIGNIFICANTLY HIGHER** |

---

# Assignment Summary

## Overall Results

| Question | Test Type | α Level | Decision | Key Finding |
|----------|-----------|---------|----------|-------------|
| **Q1** | Paired t-test | 0.05 | Fail to reject H₀ | Speed camp did NOT improve times |
| **Q2** | Independent t-test | 0.05 | Fail to reject H₀ | New textbook NOT significantly better |
| **Q3** | Independent t-test (98% CI) | 0.02 | Fail to reject H₀ | Males and females do NOT differ |
| **Q4** | One-sample t-test | 0.05 | **REJECT H₀** | Harvard scores SIGNIFICANTLY higher |

## Key Statistical Concepts Demonstrated

### 1. Test Selection
- **Paired t-test:** When comparing the same subjects before/after (Q1)
- **Independent t-test:** When comparing two different groups (Q2, Q3)
- **One-sample t-test:** When comparing a sample to a known population value (Q4)

### 2. Hypothesis Formulation
- **One-tailed tests:** When testing for a specific direction (Q1, Q2, Q4)
- **Two-tailed tests:** When testing for any difference (Q3)

### 3. Decision Making
- **Critical value approach:** Compare t-statistic to t-critical
- **p-value approach:** Compare p-value to α
- **Confidence interval approach:** Check if interval includes zero (Q3)

### 4. Interpretation
- **Statistical significance:** Does NOT always mean practical significance
- **Effect size:** Important for understanding practical importance
- **Context matters:** Consider real-world implications

## Important Formulas Reference

### Paired t-test
```
d̄ = Σd / n
sd = √[Σ(d - d̄)² / (n-1)]
SE = sd / √n
t = d̄ / SE
df = n - 1
```

### Independent t-test
```
s_pooled = √[((n₁-1)s₁² + (n₂-1)s₂²) / (n₁+n₂-2)]
SE = s_pooled × √(1/n₁ + 1/n₂)
t = (x̄₁ - x̄₂) / SE
df = n₁ + n₂ - 2
```

### One-sample t-test
```
SE = s / √n
t = (x̄ - μ₀) / SE
df = n - 1
```

### Confidence Interval
```
CI = (x̄₁ - x̄₂) ± (t_critical × SE)
```

## Lessons Learned

1. **Not all differences are significant:** Three out of four tests failed to reject the null hypothesis, showing that observed differences can often be due to chance.

2. **Sample size matters:** Smaller samples (Q3: n=10 per group) have less power to detect differences.

3. **Effect size vs significance:** Even when statistically significant (Q4), we should consider practical importance.

4. **Multiple approaches confirm results:** Using both critical values and p-values provides confidence in decisions.

---

**End of Assignment**

*All calculations performed manually and verified using Excel Data Analysis ToolPak. Excel files with data are available for verification.*
