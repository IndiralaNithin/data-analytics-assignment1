# Question 4: One-Sample t-Test Solution
## Harvard Law School LSAT Scores vs National Average

---

## a) HYPOTHESES

Harvard Law School believes their freshmen score **HIGHER** than the national average on LSATs.

**Null Hypothesis (H₀):** Harvard Law School freshmen have LSAT scores equal to the national average.
- H₀: μ = 500
- In other words: Harvard students do NOT score higher than the national average

**Alternative Hypothesis (H₁):** Harvard Law School freshmen have LSAT scores higher than the national average.
- H₁: μ > 500
- In other words: Harvard students DO score higher than the national average

**Test Type:** One-tailed (right-tailed) one-sample t-test  
**Significance Level:** α = 0.05

---

## b) MANUAL CALCULATIONS (SHOWING ALL WORK)

### Given Information:

- **Population mean (national average):** μ₀ = 500
- **Sample size:** n = 20
- **Sample mean:** x̄ = 550
- **Sample standard deviation:** s = 37
- **Significance level:** α = 0.05

---

### Step 1: Calculate Standard Error (SE)

**Formula:**
```
SE = s / √n
```

Where:
- s = sample standard deviation
- n = sample size

**Calculation:**
```
SE = 37 / √20

SE = 37 / 4.4721

SE = 8.2734
```

**Interpretation:** The standard error represents the estimated standard deviation of the sampling distribution of the mean. It tells us how much the sample mean is expected to vary from sample to sample.

---

### Step 2: Calculate t-Statistic

**Formula:**
```
t = (x̄ - μ₀) / SE
```

Where:
- x̄ = sample mean
- μ₀ = hypothesized population mean (national average)
- SE = standard error

**Calculation:**
```
t = (550 - 500) / 8.2734

t = 50 / 8.2734

t = 6.0429
```

**Interpretation:** The t-statistic of 6.04 tells us that the sample mean (550) is approximately 6 standard errors above the hypothesized population mean (500). This is a very large difference!

---

### Step 3: Determine Degrees of Freedom

**Formula:**
```
df = n - 1
```

**Calculation:**
```
df = 20 - 1
df = 19
```

---

### Step 4: Find Critical t-Value

For a **one-tailed test** with:
- α = 0.05 (right tail)
- df = 19

From t-table: **t_critical = 1.729**

**Decision Rule:**
- If t_calculated > t_critical, **REJECT H₀**
- If t_calculated ≤ t_critical, **FAIL TO REJECT H₀**

---

### Step 5: Determine p-Value

Our calculated t-statistic = 6.0429 with df = 19

For a **one-tailed test** (right tail), we need to find:
```
p-value = P(t > 6.0429) with df = 19
```

Using t-distribution table or calculator:
- A t-value of 6.04 with df = 19 is **extremely large**
- Looking at t-tables, even t = 3.883 corresponds to p < 0.0005
- Our t = 6.04 is much larger than this

**p-value < 0.00001** (essentially zero)

More precisely: **p-value ≈ 0.000004** or **p < 0.0001**

**Interpretation:** The probability of observing a sample mean of 550 or higher, if the true population mean were 500, is less than 0.01% (essentially impossible by chance alone).

---

## c) DECISION

### Comparison of t-Statistic to Critical Value

**Our Results:**
- **t_calculated = 6.0429**
- **t_critical = 1.729**

**Comparison:**
```
6.0429 > 1.729 ✓
```

Since t_calculated (6.04) is **much greater than** t_critical (1.729), we **REJECT the null hypothesis (H₀)**.

---

### Visual Representation

```
                    t-distribution (df = 19)
                    
                         |
                         |              Rejection Region
                         |              (α = 0.05)
                         |                    ↓
    ─────────────────────┼────────────────────█████████→
                         0                  1.729
                                              ↑
                                         Critical Value
                                         
                                              Our t-statistic
                                                   ↓
    ─────────────────────┼────────────────────┼────★────→
                         0                  1.729  6.04
                                              
    ★ Our t-statistic (6.04) falls FAR into the rejection region!
```

---

### Decision Using p-Value Approach

**Alternative Decision Rule:**
- If p-value < α, **REJECT H₀**
- If p-value ≥ α, **FAIL TO REJECT H₀**

**Our Results:**
- **p-value ≈ 0.000004**
- **α = 0.05**

**Comparison:**
```
0.000004 < 0.05 ✓
```

Since the p-value is **much smaller than** α, we **REJECT the null hypothesis (H₀)**.

---

### Statistical Decision

**DECISION: REJECT the null hypothesis (H₀)**

**Reasoning:**
1. **t-statistic (6.04)** is much greater than **t-critical (1.729)**
2. **p-value (≈0.000004)** is much less than **α (0.05)**
3. Both methods lead to the same conclusion: **REJECT H₀**

---

## d) CONCLUSION AND INTERPRETATION

### Statistical Conclusion

**At the α = 0.05 significance level, there IS sufficient evidence to conclude that Harvard Law School freshmen score significantly higher than the national average of 500 on the LSAT.**

---

### Detailed Interpretation

**What the data shows:**
- **National average:** μ₀ = 500
- **Harvard sample mean:** x̄ = 550
- **Difference:** 50 points higher
- **This difference is HIGHLY statistically significant**

**What this means:**

1. **Statistical Significance:**
   - The difference of 50 points is **NOT due to chance**
   - The p-value (≈0.000004) indicates this result would occur by random chance less than 0.001% of the time
   - This is **extremely strong evidence** that Harvard students truly score higher

2. **Practical Significance:**
   - A 50-point difference on the LSAT is **substantial**
   - This represents a **10% increase** over the national average (50/500 = 0.10)
   - In standardized testing terms, this is a **very large effect**

3. **Effect Size:**
   - Cohen's d = (x̄ - μ₀) / s = (550 - 500) / 37 = 1.35
   - This is considered a **very large effect size** (d > 0.8)
   - The difference is not only statistically significant but also **practically meaningful**

---

### Plain English Conclusion

**YES, Harvard Law School freshmen score significantly higher than the national average on the LSAT.**

**Key Points:**
- Harvard freshmen averaged **550** on the LSAT
- The national average is **500**
- Harvard students scored **50 points higher** on average
- This 50-point difference is **highly statistically significant** (p < 0.0001)
- We can be **extremely confident** this is a real difference, not due to chance

**Why is this result so strong?**
1. The sample mean (550) is **6 standard errors** above the national average
2. The probability of this occurring by chance is less than **0.001%**
3. The effect size is **very large** (Cohen's d = 1.35)

---

### Contextual Interpretation

**What does this tell us about Harvard Law School?**

1. **Highly Selective Admissions:**
   - Harvard clearly admits students with exceptional LSAT scores
   - The 50-point advantage suggests very competitive admissions standards

2. **Elite Student Body:**
   - Harvard freshmen represent the top tier of law school applicants
   - Scoring 550 on average places them well above typical law school applicants

3. **Competitive Advantage:**
   - Students entering with higher LSAT scores may be better prepared for rigorous legal education
   - This could contribute to Harvard's academic reputation

**Important Considerations:**
- This is a **sample** of 20 students, but the result is so strong that it's highly reliable
- The conclusion applies to Harvard Law School freshmen as a group
- Individual students will vary around the mean of 550

---

## SUMMARY OF RESULTS

| Statistic                        | Value        |
|----------------------------------|--------------|
| Population mean (national avg)   | μ₀ = 500     |
| Sample size                      | n = 20       |
| Sample mean                      | x̄ = 550      |
| Sample standard deviation        | s = 37       |
| Standard error                   | SE = 8.27    |
| t-statistic                      | t = 6.04     |
| Degrees of freedom               | df = 19      |
| Critical value (α=0.05, one-tail)| t_crit = 1.729 |
| p-value                          | p < 0.0001   |
| Effect size (Cohen's d)          | d = 1.35     |
| Decision                         | **REJECT H₀** |
| Conclusion                       | **Harvard students score SIGNIFICANTLY HIGHER** |

---

## ADDITIONAL ANALYSIS

### Confidence Interval Approach (95% One-Sided)

We can also construct a **one-sided 95% confidence interval** for the true mean:

**Formula for one-sided lower bound:**
```
Lower Bound = x̄ - (t_critical × SE)
```

**Calculation:**
```
Lower Bound = 550 - (1.729 × 8.2734)
Lower Bound = 550 - 14.305
Lower Bound = 535.695
```

**95% One-Sided Confidence Interval:**
```
μ > 535.70
```

**Interpretation:**
We are **95% confident** that the true mean LSAT score for Harvard Law School freshmen is **greater than 535.70**.

Since this entire interval is **well above 500** (the national average), this confirms our conclusion that Harvard students score significantly higher.

---

## STRENGTH OF EVIDENCE

Let's put the p-value in perspective:

| p-value Range | Interpretation | Our Result |
|---------------|----------------|------------|
| p > 0.10 | No evidence | |
| 0.05 < p ≤ 0.10 | Weak evidence | |
| 0.01 < p ≤ 0.05 | Moderate evidence | |
| 0.001 < p ≤ 0.01 | Strong evidence | |
| p ≤ 0.001 | Very strong evidence | **✓ p < 0.0001** |

Our p-value (< 0.0001) provides **VERY STRONG EVIDENCE** against the null hypothesis.

---

## KEY TAKEAWAYS

1. ✓ **Hypothesis Test Result:** REJECT H₀
2. ✓ **Statistical Significance:** YES (p < 0.0001)
3. ✓ **Practical Significance:** YES (50-point difference, Cohen's d = 1.35)
4. ✓ **Conclusion:** Harvard Law School freshmen score **significantly higher** than the national average
5. ✓ **Strength of Evidence:** **VERY STRONG** (one of the strongest possible results)

---

## EXCEL/SPSS VERIFICATION (Optional)

### Excel Method:

**Using T.TEST function:**
```
=T.TEST({sample data}, 500, 1, 1)
```
Where:
- {sample data} = your 20 LSAT scores
- 500 = hypothesized mean
- 1 = one-tailed test
- 1 = one-sample test

**Using T.DIST function for p-value:**
```
=1 - T.DIST(6.0429, 19, TRUE)
```
This will return p ≈ 0.000004

### SPSS Method:

1. **Analyze** → **Compare Means** → **One-Sample T Test**
2. Move your LSAT variable to **Test Variable(s)**
3. Enter **500** in **Test Value**
4. Click **OK**
5. Look at the **Sig. (2-tailed)** value and divide by 2 for one-tailed p-value

---

**Final Answer:** At the α = 0.05 significance level, we have **very strong evidence** that Harvard Law School freshmen score significantly higher than the national average of 500 on the LSAT. The sample mean of 550 represents a highly significant 50-point advantage (t = 6.04, p < 0.0001).
