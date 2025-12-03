# Question 3: Independent Samples t-Test with 98% Confidence Interval
## Comparing Male vs Female Social Insight Scores

---

## a) HYPOTHESES

We want to test if there is a difference in social insight scores between male and female college students.

**Null Hypothesis (H₀):** There is no difference in mean social insight scores between males and females.
- H₀: μ_male = μ_female (or μ_male - μ_female = 0)
- In other words: Males and females have the same mean social insight scores

**Alternative Hypothesis (H₁):** There IS a difference in mean social insight scores between males and females.
- H₁: μ_male ≠ μ_female (or μ_male - μ_female ≠ 0)
- In other words: Males and females have different mean social insight scores

**Test Type:** Two-tailed independent samples t-test  
**Confidence Level:** 98% (α = 0.02)  
**Significance Level:** α = 0.02 (two-tailed)

---

## b) MANUAL CALCULATIONS (SHOWING ALL WORK)

### Given Data:

**Males (Group 1):**
- Sample size: n₁ = 10
- Mean: x̄₁ = 25.66
- Standard deviation: s₁ = 5.67

**Females (Group 2):**
- Sample size: n₂ = 10
- Mean: x̄₂ = 26.34
- Standard deviation: s₂ = 5.89

---

### Step 1: Calculate Difference in Means

```
Difference = x̄₁ - x̄₂
Difference = 25.66 - 26.34
Difference = -0.68
```

**Interpretation:** Females scored 0.68 points higher on average than males.

---

### Step 2: Calculate Pooled Standard Deviation

**Formula:**
```
s_pooled = √[((n₁ - 1)s₁² + (n₂ - 1)s₂²) / (n₁ + n₂ - 2)]
```

**Step-by-step calculation:**

First, calculate the variances:
```
s₁² = (5.67)² = 32.1489
s₂² = (5.89)² = 34.6921
```

Calculate the numerator:
```
(n₁ - 1)s₁² = (10 - 1)(32.1489) = 9 × 32.1489 = 289.3401
(n₂ - 1)s₂² = (10 - 1)(34.6921) = 9 × 34.6921 = 312.2289

Sum = 289.3401 + 312.2289 = 601.5690
```

Calculate the denominator:
```
n₁ + n₂ - 2 = 10 + 10 - 2 = 18
```

Calculate pooled variance:
```
s²_pooled = 601.5690 / 18 = 33.4205
```

Calculate pooled standard deviation:
```
s_pooled = √33.4205
s_pooled = 5.7812
```

---

### Step 3: Calculate Standard Error of the Difference

**Formula:**
```
SE = s_pooled × √(1/n₁ + 1/n₂)
```

**Calculation:**
```
SE = 5.7812 × √(1/10 + 1/10)

SE = 5.7812 × √(0.1 + 0.1)

SE = 5.7812 × √0.2

SE = 5.7812 × 0.4472

SE = 2.5856
```

---

### Step 4: Calculate t-Statistic

**Formula:**
```
t = (x̄₁ - x̄₂) / SE
```

**Calculation:**
```
t = (25.66 - 26.34) / 2.5856

t = -0.68 / 2.5856

t = -0.2630
```

---

### Step 5: Determine Degrees of Freedom

**Formula:**
```
df = n₁ + n₂ - 2
```

**Calculation:**
```
df = 10 + 10 - 2
df = 18
```

---

### Step 6: Find Critical t-Value for 98% Confidence Interval

For a **two-tailed test** with:
- Confidence level = 98%
- α = 0.02 (so α/2 = 0.01 in each tail)
- df = 18

From t-table: **t_critical = 2.552** (for α/2 = 0.01, df = 18)

---

## c) 98% CONFIDENCE INTERVAL

### Formula for Confidence Interval

**General Formula:**
```
CI = (x̄₁ - x̄₂) ± (t_critical × SE)
```

Where:
- (x̄₁ - x̄₂) = difference in sample means
- t_critical = critical value from t-distribution
- SE = standard error of the difference

---

### Calculate Margin of Error

**Formula:**
```
Margin of Error (ME) = t_critical × SE
```

**Calculation:**
```
ME = 2.552 × 2.5856
ME = 6.5984
```

---

### Calculate Confidence Interval Bounds

**Lower Bound:**
```
Lower = (x̄₁ - x̄₂) - ME
Lower = -0.68 - 6.5984
Lower = -7.2784
```

**Upper Bound:**
```
Upper = (x̄₁ - x̄₂) + ME
Upper = -0.68 + 6.5984
Upper = 5.9184
```

---

### Complete 98% Confidence Interval

```
98% CI for (μ_male - μ_female) = (-7.2784, 5.9184)
```

**Or rounded to 2 decimal places:**
```
98% CI = (-7.28, 5.92)
```

---

### Interpretation of the Confidence Interval

**What this means:**
We are **98% confident** that the true difference in mean social insight scores between males and females (μ_male - μ_female) lies between **-7.28 and 5.92** points.

**In other words:**
- Males could score as much as **7.28 points lower** than females
- Males could score as much as **5.92 points higher** than females
- The most likely scenario (based on our sample) is that males score **0.68 points lower** than females

---

## d) CONCLUSION AND INTERPRETATION

### Does the Confidence Interval Include Zero?

**YES**, the 98% confidence interval **(-7.28, 5.92) INCLUDES ZERO**.

---

### What Does This Tell Us?

**Critical Insight:**
When a confidence interval for the difference between two means **includes zero**, it means that:

1. **Zero is a plausible value** for the true difference
2. It is **possible that there is NO difference** between the groups
3. We **cannot conclude** that the groups are significantly different

**Statistical Reasoning:**
- If the true difference were exactly zero (μ_male - μ_female = 0), this would mean males and females have identical mean scores
- Since zero falls within our 98% CI, we cannot rule out this possibility
- Therefore, we **fail to reject the null hypothesis**

---

### Decision at 98% Confidence Level

**Decision:** **FAIL TO REJECT the null hypothesis (H₀)**

**Reasoning:**
1. The 98% confidence interval **(-7.28, 5.92) contains zero**
2. This means the difference could plausibly be zero (no difference)
3. Our t-statistic (|t| = 0.263) is much smaller than t_critical (2.552)
4. We do not have sufficient evidence to conclude that males and females differ

---

### Plain English Conclusion

**At the 98% confidence level, there is NOT sufficient evidence to conclude that male and female college students differ significantly in their social insight scores.**

### Detailed Interpretation:

**What the data shows:**
- **Male mean:** 25.66 points
- **Female mean:** 26.34 points
- **Observed difference:** 0.68 points (females slightly higher)

**What we can conclude:**
1. While females scored slightly higher on average (0.68 points), this difference is **NOT statistically significant** at the 98% confidence level

2. The true difference between males and females could be:
   - As large as 7.28 points in favor of females
   - As large as 5.92 points in favor of males
   - Or anywhere in between (including zero - no difference)

3. The observed difference of 0.68 points is likely due to:
   - Random sampling variability
   - Individual differences within each group
   - Chance

4. We **cannot conclude** that males and females truly differ in social insight scores based on this data

---

### Additional Statistical Insights

**Effect Size:**
The observed difference (0.68 points) is very small compared to:
- The pooled standard deviation (5.78 points)
- Cohen's d = 0.68 / 5.78 = 0.118 (very small effect)

**Practical Significance:**
Even if the difference were statistically significant, a 0.68-point difference on a scale with standard deviations around 5.7-5.9 is **practically negligible** and unlikely to be meaningful in real-world applications.

**Sample Size Consideration:**
With only n=10 per group, we have limited statistical power to detect small differences. A larger sample size might provide more precise estimates, but the current data does not support a significant difference.

---

## SUMMARY OF RESULTS

| Statistic                          | Value              |
|------------------------------------|-------------------|
| Sample size (Males)                | n₁ = 10           |
| Sample size (Females)              | n₂ = 10           |
| Mean (Males)                       | x̄₁ = 25.66        |
| Mean (Females)                     | x̄₂ = 26.34        |
| Difference in means                | -0.68             |
| Std. deviation (Males)             | s₁ = 5.67         |
| Std. deviation (Females)           | s₂ = 5.89         |
| Pooled std. deviation              | s_p = 5.78        |
| Standard error                     | SE = 2.59         |
| t-statistic                        | t = -0.263        |
| Degrees of freedom                 | df = 18           |
| t-critical (98% CI, two-tailed)    | ±2.552            |
| Margin of Error                    | 6.60              |
| **98% Confidence Interval**        | **(-7.28, 5.92)** |
| Does CI include zero?              | **YES**           |
| Decision                           | Fail to reject H₀ |
| Conclusion                         | No significant difference |

---

## VISUAL REPRESENTATION OF CONFIDENCE INTERVAL

```
                    Favors Males          No Difference          Favors Females
                         ←                      |                      →
    -10    -8    -6    -4    -2    0    2    4    6    8    10
           |←────────────────────────────────────→|
          -7.28                  ↑               5.92
                                 |
                            Sample Mean
                            Difference
                              (-0.68)

    98% Confidence Interval: (-7.28, 5.92)
    
    ★ Notice: The interval CROSSES ZERO (the vertical line)
    ★ This means we cannot rule out "no difference"
```

---

## KEY TAKEAWAYS

1. ✓ **Confidence Interval Calculated:** (-7.28, 5.92) at 98% confidence
2. ✓ **Interval Includes Zero:** YES - this is the critical finding
3. ✓ **Statistical Conclusion:** No significant difference between males and females
4. ✓ **Practical Conclusion:** The small observed difference (0.68 points) is not meaningful
5. ✓ **Recommendation:** Treat males and females as having similar social insight scores

---

**Final Answer:** At the 98% confidence level, we **cannot conclude** that male and female college students differ in social insight scores. The confidence interval includes zero, indicating that the observed difference could simply be due to chance.
