# Statistics Assignment - Complete Solutions
## Data Analytics Assignment 1

**Student Name:** _[Your Name]_  
**Date:** December 3, 2025  
**Course:** Data Analytics

---

# Table of Contents

1. [Question 1: Paired Sample t-Test](#question-1-paired-sample-t-test)
2. [Question 2: Independent Samples t-Test](#question-2-independent-samples-t-test)
3. [Question 3: Independent Samples t-Test with 98% Confidence Interval](#question-3-independent-samples-t-test-with-98-confidence-interval)
4. [Question 4: One-Sample t-Test](#question-4-one-sample-t-test)

---
---

# Question 1: Paired Sample t-Test
## Speed Camp Effectiveness Analysis

---

## a) HYPOTHESES

Since **lower times = faster speeds**, we want to test if times DECREASED (Before - After > 0).

**Null Hypothesis (H₀):** The speed camp has no effect on 30-yard dash times.
- H₀: μd ≤ 0 (mean difference is less than or equal to zero)
- In other words: The camp did NOT improve speed (times did not decrease)

**Alternative Hypothesis (H₁):** The speed camp decreased 30-yard dash times (improved speed).
- H₁: μd > 0 (mean difference is greater than zero)
- In other words: The camp DID improve speed (times decreased)

**Test Type:** One-tailed (right-tailed) paired sample t-test  
**Significance Level:** α = 0.05

---

## b) MANUAL CALCULATIONS (SHOWING ALL WORK)

### Step 1: Create Difference Table

| Player | Before | After | Difference (d = Before - After) |
|--------|--------|-------|--------------------------------|
| 1      | 5.08   | 5.45  | -0.37                          |
| 2      | 3.92   | 4.08  | -0.16                          |
| 3      | 7.09   | 7.97  | -0.88                          |
| 4      | 8.77   | 6.96  | 1.81                           |
| 5      | 5.69   | 5.88  | -0.19                          |
| 6      | 9.23   | 8.53  | 0.70                           |
| 7      | 7.44   | 7.86  | -0.42                          |
| 8      | 8.22   | 8.76  | -0.54                          |
| 9      | 4.34   | 4.08  | 0.26                           |
| 10     | 8.53   | 9.02  | -0.49                          |
| 11     | 6.50   | 6.99  | -0.49                          |
| 12     | 8.42   | 8.87  | -0.45                          |
| 13     | 8.33   | 8.67  | -0.34                          |
| 14     | 2.67   | 2.98  | -0.31                          |
| 15     | 7.83   | 7.87  | -0.04                          |

**Sample size:** n = 15

---

### Step 2: Calculate Mean Difference (d̄)

Sum of differences (Σd):
```
Σd = -0.37 + (-0.16) + (-0.88) + 1.81 + (-0.19) + 0.70 + (-0.42) + (-0.54) + 0.26 + (-0.49) + (-0.49) + (-0.45) + (-0.34) + (-0.31) + (-0.04)
Σd = -1.91
```

Mean difference:
```
d̄ = Σd / n
d̄ = -1.91 / 15
d̄ = -0.1273 seconds
```

---

### Step 3: Calculate Standard Deviation of Differences (sd)

First, calculate (d - d̄)² for each difference:

| Player | d      | (d - d̄)        | (d - d̄)²      |
|--------|--------|----------------|---------------|
| 1      | -0.37  | -0.2427        | 0.0589        |
| 2      | -0.16  | -0.0327        | 0.0011        |
| 3      | -0.88  | -0.7527        | 0.5666        |
| 4      | 1.81   | 1.9373         | 3.7531        |
| 5      | -0.19  | -0.0627        | 0.0039        |
| 6      | 0.70   | 0.8273         | 0.6844        |
| 7      | -0.42  | -0.2927        | 0.0857        |
| 8      | -0.54  | -0.4127        | 0.1703        |
| 9      | 0.26   | 0.3873         | 0.1500        |
| 10     | -0.49  | -0.3627        | 0.1315        |
| 11     | -0.49  | -0.3627        | 0.1315        |
| 12     | -0.45  | -0.3227        | 0.1041        |
| 13     | -0.34  | -0.2127        | 0.0452        |
| 14     | -0.31  | -0.1827        | 0.0334        |
| 15     | -0.04  | 0.0873         | 0.0076        |

Sum of squared deviations:
```
Σ(d - d̄)² = 6.0273
```

Sample variance:
```
s²d = Σ(d - d̄)² / (n - 1)
s²d = 6.0273 / 14
s²d = 0.4305
```

Sample standard deviation:
```
sd = √(s²d)
sd = √0.4305
sd = 0.6561 seconds
```

---

### Step 4: Calculate Standard Error (SE)

```
SE = sd / √n
SE = 0.6561 / √15
SE = 0.6561 / 3.8730
SE = 0.1694 seconds
```

---

### Step 5: Calculate t-Statistic

```
t = d̄ / SE
t = -0.1273 / 0.1694
t = -0.7516
```

---

### Step 6: Determine Degrees of Freedom

```
df = n - 1
df = 15 - 1
df = 14
```

---

### Step 7: Find Critical Value

For a **one-tailed test** with:
- α = 0.05
- df = 14

From t-table: **t_critical = 1.761**

Since we're testing if times DECREASED (d > 0), we need d̄ to be positive and t > 1.761.

---

### Step 8: Determine p-Value

Our calculated t = -0.7516

For a one-tailed test (right tail), we need to find P(t > -0.7516) with df = 14.

Since our t-statistic is negative and we're testing for a positive difference:
- **p-value ≈ 0.7675** (approximately 76.75%)

This is much greater than α = 0.05.

---

### Step 9: Decision Rule

**Decision Rule:**
- If t_calculated > t_critical, reject H₀
- If p-value < α, reject H₀

**Our Results:**
- t_calculated = -0.7516
- t_critical = 1.761
- Since -0.7516 < 1.761, we **FAIL TO REJECT H₀**

**Alternative using p-value:**
- p-value = 0.7675
- α = 0.05
- Since 0.7675 > 0.05, we **FAIL TO REJECT H₀**

---

## c) EXCEL INSTRUCTIONS

### Step-by-Step Guide Using Data Analysis ToolPak

#### **Step 1: Enable Data Analysis ToolPak (if not already enabled)**
1. Click **File** → **Options**
2. Select **Add-ins**
3. At the bottom, select **Excel Add-ins** from the dropdown
4. Click **Go**
5. Check **Analysis ToolPak**
6. Click **OK**

#### **Step 2: Enter Your Data**
1. Open the Excel file (Q1_Paired_t-test.xlsx)
2. Your data should be in columns:
   - Column A: "Before" with values
   - Column B: "After" with values

#### **Step 3: Run Paired t-Test**
1. Click **Data** tab on the ribbon
2. Click **Data Analysis** (far right)
3. Select **t-Test: Paired Two Sample for Means**
4. Click **OK**

#### **Step 4: Configure the Test**
- **Variable 1 Range:** Select A1:A16 (Before column including header)
- **Variable 2 Range:** Select B1:B16 (After column including header)
- **Hypothesized Mean Difference:** Enter **0**
- **Labels:** Check this box (since we included headers)
- **Alpha:** Enter **0.05**
- **Output Range:** Select a cell (e.g., D1) OR choose New Worksheet

#### **Step 5: Click OK**

### Interpreting Excel Output

Excel will produce a table with these key values:

| Statistic                    | Value      |
|------------------------------|------------|
| Mean (Before)                | ~6.8040    |
| Mean (After)                 | ~6.9313    |
| Variance (Before)            | ~3.5849    |
| Variance (After)             | ~3.5524    |
| Observations                 | 15         |
| Pearson Correlation          | ~0.9344    |
| Hypothesized Mean Difference | 0          |
| df                           | 14         |
| t Stat                       | -0.7516    |
| P(T<=t) one-tail            | ~0.2325    |
| t Critical one-tail          | 1.7613     |
| P(T<=t) two-tail            | ~0.4650    |
| t Critical two-tail          | 2.1448     |

**Important Notes:**
- Excel calculates t as (Before - After), so negative t means After > Before (times increased)
- For our hypothesis (testing if times DECREASED), look at **P(T<=t) one-tail**
- However, Excel gives the left-tail p-value. For right-tail: p = 1 - 0.2325 = 0.7675

**Interpretation:**
- Since p-value (0.7675) > α (0.05), we fail to reject H₀
- The camp did NOT significantly improve speed

---

## d) SPSS INSTRUCTIONS

### Step-by-Step Guide for Paired Samples t-Test

#### **Step 1: Enter Data into SPSS**
1. Open SPSS
2. In **Data View**, create two columns:
   - Name first column: **Before**
   - Name second column: **After**
3. Enter the 15 pairs of data

#### **Step 2: Access Paired Samples t-Test**
1. Click **Analyze** (top menu)
2. Hover over **Compare Means**
3. Click **Paired-Samples T Test...**

#### **Step 3: Select Variables**
1. In the left box, you'll see your variables (Before, After)
2. Click **Before**, then click the arrow to move it to **Variable1**
3. Click **After**, then click the arrow to move it to **Variable2**
4. You should see "Before - After" under **Paired Variables**

#### **Step 4: Set Options (Optional)**
1. Click **Options** button
2. **Confidence Interval:** Leave at 95% (for α = 0.05)
3. **Missing Values:** Choose appropriate option (usually "Exclude cases analysis by analysis")
4. Click **Continue**

#### **Step 5: Run the Test**
1. Click **OK**

### Interpreting SPSS Output

SPSS produces three tables:

#### **Table 1: Paired Samples Statistics**
```
                    Mean      N    Std. Deviation    Std. Error Mean
Pair 1  Before     6.8040    15      1.8933           0.4888
        After      6.9313    15      1.8848           0.4866
```
- Shows descriptive statistics for each condition

#### **Table 2: Paired Samples Correlations**
```
                        N    Correlation    Sig.
Pair 1  Before & After  15      0.934      0.000
```
- Shows correlation between Before and After (r = 0.934 indicates strong positive correlation)
- High correlation is expected in paired data

#### **Table 3: Paired Samples Test** (MOST IMPORTANT)
```
                                    Paired Differences
                        Mean    Std.Dev   Std.Error   95% CI of Difference    t       df    Sig.(2-tailed)
                                          Mean        Lower      Upper
Pair 1  Before - After  -0.127  0.6561   0.1694      -0.4906    0.2359      -0.752   14      0.465
```

**Key Values:**
- **Mean difference:** -0.127 (Before - After)
- **t-value:** -0.752
- **df:** 14
- **Sig. (2-tailed):** 0.465

**For One-Tailed Test:**
- Divide the 2-tailed p-value by 2: 0.465 / 2 = 0.2325
- BUT, since our t is negative (opposite direction), the one-tailed p = 1 - 0.2325 = 0.7675

**Interpretation:**
- Negative mean difference (-0.127) means After times were HIGHER than Before (slower, not faster)
- p-value (0.7675) > α (0.05)
- **Conclusion:** Fail to reject H₀

---

## e) INTERPRETATION AND CONCLUSION

### Statistical Decision

**Decision:** **FAIL TO REJECT the null hypothesis (H₀)**

**Reasoning:**
1. **t-statistic = -0.7516** is less than **t-critical = 1.761**
2. **p-value = 0.7675** is greater than **α = 0.05**
3. The mean difference is negative (-0.127), indicating times actually INCREASED slightly (players got slower, not faster)

---

### Plain English Conclusion

**At the α = 0.05 significance level, there is NOT sufficient evidence to conclude that the speed camp improved football players' 30-yard dash times.**

In fact, the data shows that:
- The average 30-yard dash time **increased** by 0.127 seconds after the camp
- This means players were actually slightly **slower** after the camp, not faster
- However, this increase is not statistically significant (could be due to random chance)

**Practical Interpretation:**
The speed camp did **NOT** have a significant positive effect on improving players' speed. The slight increase in times (slower performance) could be due to:
- Fatigue from the camp
- Random variation
- Measurement error
- Other factors not controlled in the study

**Recommendation:**
The speed camp should be re-evaluated. Consider:
- Was the training methodology effective?
- Did players have adequate recovery time?
- Were there confounding variables (weather, time of day, etc.)?
- Should a larger sample size be tested?

---

## SUMMARY OF RESULTS - QUESTION 1

| Statistic                  | Value      |
|----------------------------|------------|
| Sample size (n)            | 15         |
| Mean difference (d̄)        | -0.1273 s  |
| Standard deviation (sd)    | 0.6561 s   |
| Standard error (SE)        | 0.1694 s   |
| t-statistic                | -0.7516    |
| Degrees of freedom (df)    | 14         |
| t-critical (one-tail, α=0.05) | 1.761   |
| p-value (one-tail)         | 0.7675     |
| Decision                   | Fail to reject H₀ |
| Conclusion                 | Camp did NOT improve speed |

---

**Note:** The negative mean difference indicates that times INCREASED (players got slower), which is the opposite of what we hoped to find. The camp was not effective at improving 30-yard dash times.

---
---

# Question 2: Independent Samples t-Test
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

## SUMMARY OF RESULTS - QUESTION 2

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

---
---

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

## SUMMARY OF RESULTS - QUESTION 3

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

## KEY TAKEAWAYS - QUESTION 3

1. ✓ **Confidence Interval Calculated:** (-7.28, 5.92) at 98% confidence
2. ✓ **Interval Includes Zero:** YES - this is the critical finding
3. ✓ **Statistical Conclusion:** No significant difference between males and females
4. ✓ **Practical Conclusion:** The small observed difference (0.68 points) is not meaningful
5. ✓ **Recommendation:** Treat males and females as having similar social insight scores

---

**Final Answer:** At the 98% confidence level, we **cannot conclude** that male and female college students differ in social insight scores. The confidence interval includes zero, indicating that the observed difference could simply be due to chance.

---
---

# Question 4: One-Sample t-Test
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

## SUMMARY OF RESULTS - QUESTION 4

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

## KEY TAKEAWAYS - QUESTION 4

1. ✓ **Hypothesis Test Result:** REJECT H₀
2. ✓ **Statistical Significance:** YES (p < 0.0001)
3. ✓ **Practical Significance:** YES (50-point difference, Cohen's d = 1.35)
4. ✓ **Conclusion:** Harvard Law School freshmen score **significantly higher** than the national average
5. ✓ **Strength of Evidence:** **VERY STRONG** (one of the strongest possible results)

---

**Final Answer:** At the α = 0.05 significance level, we have **very strong evidence** that Harvard Law School freshmen score significantly higher than the national average of 500 on the LSAT. The sample mean of 550 represents a highly significant 50-point advantage (t = 6.04, p < 0.0001).

---
---

# OVERALL ASSIGNMENT SUMMARY

## Summary of All Four Questions

| Question | Test Type | Decision | Key Finding |
|----------|-----------|----------|-------------|
| Q1 | Paired t-test | Fail to reject H₀ | Speed camp did NOT improve 30-yard dash times |
| Q2 | Independent t-test | Fail to reject H₀ | New textbook does NOT produce higher test scores |
| Q3 | Independent t-test (98% CI) | Fail to reject H₀ | Males and females do NOT differ in social insight scores |
| Q4 | One-sample t-test | REJECT H₀ | Harvard students DO score significantly higher on LSATs |

---

## Key Statistical Concepts Demonstrated

1. **Paired vs Independent Samples:** Understanding when to use each test type
2. **One-tailed vs Two-tailed Tests:** Appropriate hypothesis formulation
3. **Manual Calculations:** Complete step-by-step calculations for all statistics
4. **Software Instructions:** Excel and SPSS procedures
5. **Confidence Intervals:** Construction and interpretation
6. **Effect Sizes:** Practical vs statistical significance
7. **Decision Making:** Using both critical value and p-value approaches

---

**End of Assignment**
