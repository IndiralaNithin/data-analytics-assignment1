# Question 1: Paired Sample t-Test Solution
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

## SUMMARY OF RESULTS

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
