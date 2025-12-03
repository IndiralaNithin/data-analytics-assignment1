# Question 2: Independent Samples t-Test Solution
## Comparing Old vs New Textbook Test Scores

---

## a) HYPOTHESES

The teacher believes the **new textbook leads to BETTER (higher) grades**.

**Null Hypothesis (H₀):** There is no difference in mean test scores between the old and new textbooks.
- H₀: μ_new ≤ μ_old (or μ_new - μ_old ≤ 0)
- In other words: The new textbook does NOT produce higher scores

**Alternative Hypothesis (H₁):** The new textbook produces higher mean test scores.
- H₁: μ_new > μ_old (or μ_new - μ_old > 0)
- In other words: The new textbook DOES produce higher scores

**Test Type:** One-tailed (right-tailed) independent samples t-test  
**Significance Level:** α = 0.05

---

## b) MANUAL CALCULATIONS (SHOWING ALL WORK)

### Given Data:

**Old Textbook Scores:**
80, 86, 95, 89, 94, 88, 85, 83, 88, 70, 72, 76, 68, 90, 89

**New Textbook Scores:**
87, 89, 97, 90, 96, 84, 88, 84, 79, 72, 71, 79, 66, 94, 85

---

### Step 1: Calculate Sample Sizes

```
n₁ (Old textbook) = 15
n₂ (New textbook) = 15
```

---

### Step 2: Calculate Means

**Old Textbook Mean (x̄₁):**
```
Sum = 80 + 86 + 95 + 89 + 94 + 88 + 85 + 83 + 88 + 70 + 72 + 76 + 68 + 90 + 89
Sum = 1,253

x̄₁ = 1,253 / 15
x̄₁ = 83.5333
```

**New Textbook Mean (x̄₂):**
```
Sum = 87 + 89 + 97 + 90 + 96 + 84 + 88 + 84 + 79 + 72 + 71 + 79 + 66 + 94 + 85
Sum = 1,261

x̄₂ = 1,261 / 15
x̄₂ = 84.0667
```

**Difference in Means:**
```
x̄₂ - x̄₁ = 84.0667 - 83.5333 = 0.5334
```

---

### Step 3: Calculate Standard Deviations

**Old Textbook Standard Deviation (s₁):**

| Score | (x - x̄₁) | (x - x̄₁)² |
|-------|----------|-----------|
| 80    | -3.5333  | 12.4842   |
| 86    | 2.4667   | 6.0846    |
| 95    | 11.4667  | 131.4851  |
| 89    | 5.4667   | 29.8847   |
| 94    | 10.4667  | 109.5518  |
| 88    | 4.4667   | 19.9513   |
| 85    | 1.4667   | 2.1513    |
| 83    | -0.5333  | 0.2844    |
| 88    | 4.4667   | 19.9513   |
| 70    | -13.5333 | 183.1509  |
| 72    | -11.5333 | 133.0176  |
| 76    | -7.5333  | 56.7509   |
| 68    | -15.5333 | 241.2842  |
| 90    | 6.4667   | 41.8180   |
| 89    | 5.4667   | 29.8847   |

```
Σ(x - x̄₁)² = 1,017.7350

s₁² = Σ(x - x̄₁)² / (n₁ - 1)
s₁² = 1,017.7350 / 14
s₁² = 72.6954

s₁ = √72.6954
s₁ = 8.5262
```

**New Textbook Standard Deviation (s₂):**

| Score | (x - x̄₂) | (x - x̄₂)² |
|-------|----------|-----------|
| 87    | 2.9333   | 8.6042    |
| 89    | 4.9333   | 24.3375   |
| 97    | 12.9333  | 167.2708  |
| 90    | 5.9333   | 35.2042   |
| 96    | 11.9333  | 142.4042  |
| 84    | -0.0667  | 0.0044    |
| 88    | 3.9333   | 15.4708   |
| 84    | -0.0667  | 0.0044    |
| 79    | -5.0667  | 25.6711   |
| 72    | -12.0667 | 145.6044  |
| 71    | -13.0667 | 170.7378  |
| 79    | -5.0667  | 25.6711   |
| 66    | -18.0667 | 326.4044  |
| 94    | 9.9333   | 98.6708   |
| 85    | 0.9333   | 0.8711    |

```
Σ(x - x̄₂)² = 1,186.9312

s₂² = Σ(x - x̄₂)² / (n₂ - 1)
s₂² = 1,186.9312 / 14
s₂² = 84.7808

s₂ = √84.7808
s₂ = 9.2076
```

---

### Step 4: Test for Equal Variances (Levene's Test Assumption)

We'll use the **pooled variance approach** (assuming equal variances).

To check if variances are approximately equal, we can use the rule of thumb:
- Ratio of larger to smaller variance should be < 4:1

```
Ratio = s₂² / s₁² = 84.7808 / 72.6954 = 1.166
```

Since 1.166 < 4, we can assume equal variances and use **pooled variance**.

---

### Step 5: Calculate Pooled Standard Deviation

```
s²_pooled = [(n₁ - 1)s₁² + (n₂ - 1)s₂²] / (n₁ + n₂ - 2)

s²_pooled = [(15 - 1)(72.6954) + (15 - 1)(84.7808)] / (15 + 15 - 2)

s²_pooled = [14(72.6954) + 14(84.7808)] / 28

s²_pooled = [1,017.7356 + 1,186.9312] / 28

s²_pooled = 2,204.6668 / 28

s²_pooled = 78.7381

s_pooled = √78.7381
s_pooled = 8.8735
```

---

### Step 6: Calculate Standard Error

```
SE = s_pooled × √(1/n₁ + 1/n₂)

SE = 8.8735 × √(1/15 + 1/15)

SE = 8.8735 × √(0.0667 + 0.0667)

SE = 8.8735 × √0.1333

SE = 8.8735 × 0.3651

SE = 3.2396
```

---

### Step 7: Calculate t-Statistic

```
t = (x̄₂ - x̄₁) / SE

t = (84.0667 - 83.5333) / 3.2396

t = 0.5334 / 3.2396

t = 0.1646
```

---

### Step 8: Determine Degrees of Freedom

```
df = n₁ + n₂ - 2
df = 15 + 15 - 2
df = 28
```

---

### Step 9: Find Critical Value

For a **one-tailed test** with:
- α = 0.05
- df = 28

From t-table: **t_critical = 1.701**

---

### Step 10: Determine p-Value

Our calculated t = 0.1646

For a one-tailed test (right tail), we need to find P(t > 0.1646) with df = 28.

Using t-distribution table or calculator:
- **p-value ≈ 0.4352** (approximately 43.52%)

This is much greater than α = 0.05.

---

### Step 11: Decision Rule

**Decision Rule:**
- If t_calculated > t_critical, reject H₀
- If p-value < α, reject H₀

**Our Results:**
- t_calculated = 0.1646
- t_critical = 1.701
- Since 0.1646 < 1.701, we **FAIL TO REJECT H₀**

**Alternative using p-value:**
- p-value = 0.4352
- α = 0.05
- Since 0.4352 > 0.05, we **FAIL TO REJECT H₀**

---

## c) EXCEL METHOD (Step-by-Step Instructions)

### Step 1: Enable Data Analysis ToolPak (if not already enabled)
1. Click **File** → **Options**
2. Select **Add-ins**
3. At the bottom, select **Excel Add-ins** from dropdown
4. Click **Go**
5. Check **Analysis ToolPak**
6. Click **OK**

### Step 2: Enter Your Data
1. Open the Excel file (Q2_Independent_t-test.xlsx)
2. Your data should be in columns:
   - Column A: "Old Textbook" with 15 scores
   - Column B: "New Textbook" with 15 scores

### Step 3: Run Independent Samples t-Test
1. Click **Data** tab on the ribbon
2. Click **Data Analysis** (far right)
3. Select **t-Test: Two-Sample Assuming Equal Variances**
4. Click **OK**

### Step 4: Configure the Test
- **Variable 1 Range:** Select A1:A16 (Old Textbook column including header)
- **Variable 2 Range:** Select B1:B16 (New Textbook column including header)
- **Hypothesized Mean Difference:** Enter **0**
- **Labels:** Check this box (since we included headers)
- **Alpha:** Enter **0.05**
- **Output Range:** Select a cell (e.g., D1) OR choose New Worksheet

### Step 5: Click OK

---

### Interpreting Excel Output

Excel will produce a table like this:

```
t-Test: Two-Sample Assuming Equal Variances

                           Old Textbook    New Textbook
Mean                       83.5333         84.0667
Variance                   72.6954         84.7808
Observations               15              15
Pooled Variance            78.7381
Hypothesized Mean Diff     0
df                         28
t Stat                     -0.1646
P(T<=t) one-tail          0.4352
t Critical one-tail        1.7011
P(T<=t) two-tail          0.8704
t Critical two-tail        2.0484
```

### Key Values to Look At:

1. **Mean (Old Textbook):** 83.5333
2. **Mean (New Textbook):** 84.0667
3. **t Stat:** -0.1646
   - Negative because Excel calculates (Old - New)
   - We want (New - Old), so the absolute value is what matters
4. **P(T<=t) one-tail:** 0.4352
   - This is the p-value for our one-tailed test
5. **t Critical one-tail:** 1.7011
   - This is our critical value
6. **df:** 28

### Interpretation:
- **t-statistic (0.1646)** < **t-critical (1.7011)**
- **p-value (0.4352)** > **α (0.05)**
- **Decision:** Fail to reject H₀
- **Conclusion:** No significant evidence that new textbook produces higher scores

**Note:** Excel shows t as negative (-0.1646) because it calculates Variable1 - Variable2 (Old - New). Since we're testing if New > Old, we look at the absolute value. The p-value accounts for the direction of the test.

---

## ALTERNATIVE: SPSS METHOD

### Step 1: Enter Data into SPSS

**Option A: Stacked Format (Recommended)**
1. Create two variables:
   - **Score** (numeric): Contains all test scores
   - **Group** (numeric or string): 1 = Old, 2 = New (or "Old", "New")

2. Enter data:
   ```
   Score    Group
   80       Old
   86       Old
   ...      ...
   87       New
   89       New
   ...      ...
   ```

**Option B: Separate Columns**
1. Create two variables:
   - **Old_Textbook**: Old textbook scores
   - **New_Textbook**: New textbook scores

### Step 2: Access Independent Samples t-Test
1. Click **Analyze** (top menu)
2. Hover over **Compare Means**
3. Click **Independent-Samples T Test...**

### Step 3: Select Variables (for Stacked Format)
1. Move **Score** to **Test Variable(s)** box
2. Move **Group** to **Grouping Variable** box
3. Click **Define Groups**
4. Enter:
   - **Group 1:** 1 (or "Old")
   - **Group 2:** 2 (or "New")
5. Click **Continue**

### Step 4: Set Options (Optional)
1. Click **Options** button
2. **Confidence Interval:** Leave at 95%
3. Click **Continue**

### Step 5: Run the Test
1. Click **OK**

---

### Interpreting SPSS Output

#### **Table 1: Group Statistics**
```
                Group        N    Mean      Std. Deviation    Std. Error Mean
Score           Old         15    83.53     8.527             2.201
                New         15    84.07     9.208             2.377
```
- Shows descriptive statistics for each group

#### **Table 2: Independent Samples Test** (MOST IMPORTANT)

```
                    Levene's Test              t-test for Equality of Means
                    F      Sig.    t      df    Sig.(2-tail)  Mean Diff   Std.Error  95% CI
                                                                            Diff       Lower  Upper
Equal variances     0.267  0.609   0.165  28    0.870         0.533       3.240      -6.110  7.177
assumed

Equal variances                    0.165  27.88 0.870         0.533       3.240      -6.111  7.178
not assumed
```

### Key Values to Examine:

1. **Levene's Test for Equality of Variances:**
   - **F = 0.267, Sig. = 0.609**
   - If Sig. > 0.05, variances are equal (use top row)
   - If Sig. < 0.05, variances are unequal (use bottom row)
   - Here: 0.609 > 0.05, so use **"Equal variances assumed"** row

2. **t-test Results (Equal variances assumed row):**
   - **t = 0.165** (positive because New - Old)
   - **df = 28**
   - **Sig. (2-tailed) = 0.870**
   - **Mean Difference = 0.533** (New - Old)

3. **For One-Tailed Test:**
   - Divide 2-tailed p-value by 2: 0.870 / 2 = **0.435**
   - This is our one-tailed p-value

### Interpretation:
- **p-value (0.435)** > **α (0.05)**
- **Decision:** Fail to reject H₀
- **Conclusion:** No significant evidence that new textbook produces higher scores

---

## d) CONCLUSION AND INTERPRETATION

### Statistical Decision

**Decision:** **FAIL TO REJECT the null hypothesis (H₀)**

**Reasoning:**
1. **t-statistic = 0.1646** is less than **t-critical = 1.701**
2. **p-value = 0.4352** is much greater than **α = 0.05**
3. The difference in means (0.53 points) is very small and not statistically significant

---

### Plain English Conclusion

**At the α = 0.05 significance level, there is NOT sufficient evidence to conclude that the new textbook leads to significantly better (higher) test scores compared to the old textbook.**

### Detailed Interpretation:

**What the data shows:**
- **Old textbook mean:** 83.53 points
- **New textbook mean:** 84.07 points
- **Difference:** Only 0.53 points higher for new textbook

**What this means:**
1. While the new textbook group scored slightly higher on average (0.53 points), this difference is **NOT statistically significant**
2. The small difference could easily be due to:
   - Random chance/sampling variability
   - Individual student differences
   - Other factors unrelated to the textbook

3. We **cannot conclude** that the new textbook is more effective than the old one

**Practical Significance:**
- Even if the difference were statistically significant, a 0.53-point difference on a 100-point scale is **practically negligible**
- This represents only a **0.53% improvement**, which may not justify the cost of switching textbooks

### Recommendations:

1. **Do NOT switch to the new textbook** based on this data alone
2. The new textbook does not show a meaningful improvement in student performance
3. Consider other factors:
   - Cost difference between textbooks
   - Teacher preferences and familiarity
   - Other pedagogical features

4. If the school wants to test further:
   - Use a larger sample size
   - Control for other variables (teacher quality, student ability, etc.)
   - Conduct a longer-term study

---

## SUMMARY OF RESULTS

| Statistic                      | Value        |
|--------------------------------|--------------|
| Sample size (Old)              | n₁ = 15      |
| Sample size (New)              | n₂ = 15      |
| Mean (Old textbook)            | x̄₁ = 83.53   |
| Mean (New textbook)            | x̄₂ = 84.07   |
| Difference in means            | 0.53         |
| Std. deviation (Old)           | s₁ = 8.53    |
| Std. deviation (New)           | s₂ = 9.21    |
| Pooled std. deviation          | s_p = 8.87   |
| Standard error                 | SE = 3.24    |
| t-statistic                    | t = 0.1646   |
| Degrees of freedom             | df = 28      |
| t-critical (one-tail, α=0.05)  | 1.701        |
| p-value (one-tail)             | 0.4352       |
| Decision                       | Fail to reject H₀ |
| Conclusion                     | New textbook does NOT produce significantly higher scores |

---

**Final Answer:** The teacher's belief that the new textbook leads to better grades is **NOT supported** by the statistical evidence. The data does not show a significant improvement in test scores with the new textbook.
