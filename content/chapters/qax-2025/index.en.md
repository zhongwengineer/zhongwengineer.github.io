---
title: QAX 2025 Annual Cybersecurity Vulnerability Threat Landscape Report
weight: 1
transition: slide
tags: [nonfiction, security, qax]
---

# 2025 Annual Cybersecurity Vulnerability Threat Landscape Report

> QiAnXin Threat Intelligence Center · January 2026
>
> Source: QiAnXin CERT WeChat official account article "Annual Report | A Full Review of the 2025 Vulnerability Landscape!" (https://mp.weixin.qq.com/s/NeNJMvrTvgHMXEgw75hUZg). This document is a transcription of the report page images embedded in the article. Charts are given as text or tables.

---

## Preface

In 2025, global cybersecurity threats became more complex and more acute. The vulnerability landscape showed the clear characteristics of **a surge in numbers, a concentration of high severity, faster exploitation and intelligent attacks**. According to multi-source monitoring data from QiAnXin CERT, CNVD/CNNVD and others, the number of new vulnerabilities for the year is expected to break the historical peak, and the share of high and critical vulnerabilities continued to grow, with double-digit year-on-year growth. The large-scale use of cloud computing, IoT, AI systems and Chinese domestic software keeps enlarging the exposed attack surface. New attack methods such as supply chain attacks, weaponized 0-day vulnerabilities and AI-driven automated penetration are increasingly mature, and the threat landscape is quickly evolving from "single-vulnerability exploitation" to "systematic, compound attack chains".

Based on QiAnXin CERT's full-year 2025 vulnerability monitoring data, combined with authoritative Chinese and international vulnerability databases and threat intelligence platforms such as CNVD, CNNVD and VulnCheck, this report uses multi-source cross-analysis and in-depth analysis to systematically review 2025 vulnerability trends, the evolution of attack techniques, industry impact and key cases. It also builds a full-picture protection framework that covers "monitoring–analysis–response–defense". Its aim is to give government, enterprises and other customers accurate, timely and actionable vulnerability intelligence and defense recommendations, and to help them build proactive, resilient and intelligent security capabilities in increasingly intense cyber confrontation.

---

## Summary

### Key findings on the 2025 vulnerability landscape

**Both the number of vulnerabilities and the high-severity share rose:** The number of new vulnerabilities for the year stayed high, and the share of high-severity and above vulnerabilities exceeded 44%, a significant increase from 2024. This shows that system weakness became more severe.

**The exploitation window has almost disappeared:** The average time from public disclosure to exploitation in the wild fell to less than 3 days. More than 50% of high-severity vulnerabilities were weaponized within one week of disclosure. The "patch window" is extremely compressed, and traditional patch management faces serious challenges.

**Attacks became more industrialized and AI-driven:** Vulnerability exploitation shows an "as-a-service" (EaaS) trend, and attack chains are automated and built from cooperating modules. AI technology is widely used for vulnerability discovery, payload generation and detection evasion. Attack efficiency increased 3 to 5 times, and pressure on defenders rose sharply.

**Compound attack chains became the new normal:** Attackers skillfully combine vulnerabilities. Through multi-stage penetration such as initial intrusion, lateral movement, privilege escalation and persistent control, they build deeply hidden attack paths that single-point defenses can no longer handle.

**Risk from Chinese domestic software and supply chain vulnerabilities stood out:** The number of vulnerabilities in Chinese domestic OSes, ERP systems, network devices and similar products kept rising. Some of these vulnerabilities are not recorded in international vulnerability databases, which creates a "shadow risk". Vulnerabilities in open-source components and third-party libraries made up more than 60%, and supply chain attacks became routine and more stealthy.

### Outlook for vulnerability trends in 2026

**AI attack and defense become intense:** Attackers use large models to automate vulnerability discovery and exploit code generation. Defenders must build AI-enhanced vulnerability prediction, intelligent detection and automated response systems.

**The quantum computing threat enters a preparation period:** Although it is not yet in large-scale practical use, the potential risk that quantum algorithms break traditional public-key encryption has drawn attention. Migration to post-quantum cryptography has become a key mid- to long-term security strategy.

**Cloud-native and IoT become the worst-hit areas:** Kubernetes misconfigurations, container escape and service mesh vulnerabilities cause cluster-level risk. Firmware vulnerabilities in IoT devices are exploited at scale to build botnets, and DDoS attack peaks keep exceeding the Tbps level.

**Supply chain and third-party vulnerabilities stand out:** Third-party software plugins and configuration flaws in outsourced operations become shortcuts for attacks. Vulnerabilities in data migration and permission configuration during enterprise compliance transition periods are a main target.

**Vulnerability governance evolves toward operations:** Vulnerability prioritization based on threat intelligence, automated patching and closed-loop management become core capabilities of enterprise security operations, and zero-trust architecture is gradually integrated into vulnerability defense.

---

## Table of contents

- **Chapter 1: 2025 Annual Vulnerability Landscape Analysis**
  - 1. Vulnerability Counts and Trends
  - 2. Vulnerability Type Distribution and Threat Analysis
  - 3. Distribution of Affected Vendors and Industries
  - 4. Share of Key Vulnerabilities
  - 5. Vulnerability Tag Distribution
  - 6. Top 10 Vulnerabilities by Popularity
  - 7. Most Dangerous CWE Types of 2025
  - 8. Timeliness of Vulnerability Remediation
  - 9. CVSS 10.0 Vulnerabilities: Appearance and Reality
- **Chapter 2: Analysis of Major Vulnerability Cases**
  - 1. React2Shell Endangers the Security of Millions of React Applications Worldwide
  - 2. Two Fortinet FortiWeb Vulnerabilities Used Together Threaten Enterprise Web Application Security
  - 3. More Than 28000 Citrix Devices at Risk of Intrusion Through a Critical 0-day Vulnerability
  - 4. Two WinRAR Path Traversal Vulnerabilities Disclosed, Malicious Archives Become the Main Attack Vector
  - 5. Critical Microsoft WSUS Vulnerability Fixed in the Latest Update Is Already Actively Exploited
  - 6. Unpatched Gogs 0-day Vulnerability Actively Exploited on More Than 700 Instances
  - 7. Clop Steals "Large Amounts" of Data Through an Oracle EBS 0-day Vulnerability
  - 8. Spring Cloud Gateway Hit by a Maximum-Severity CVSS 10.0 Vulnerability
  - 9. First Chrome 0-day Vulnerability of 2025 Exploited in Espionage Activity
  - 10. Disclosure Fiasco Casts a Shadow over CrushFTP Exploitation
- **Chapter 3: Analysis of Key Vulnerability Categories**
  - 1. Exploitation Status and Trends
  - 2. 0-day Vulnerabilities
  - 3. Vulnerabilities Exploited in the Wild
  - 4. APT and Ransomware Vulnerabilities
  - 5. Vulnerabilities in Chinese Domestic Software
  - 6. Key Vulnerabilities in Other Categories
- **Chapter 4: Outlook on Emerging Technology Trends in 2026 Vulnerabilities**
  - 1. AI-Driven Attacks Will Become Mainstream
  - 2. The Quantum Computing Threat Will Begin to Appear
  - 3. Cloud-Native Vulnerability Risk Will Keep Rising
  - 4. Supply Chain Attacks Will Become the Preferred Path for APT Groups
  - 5. Vulnerabilities in AI Models Themselves Will Become a New Attack Surface
- **Chapter 5: Vulnerability Handling Recommendations**
- **Chapter 6: Conclusion**
- **Chapter 7: QiAnXin Vulnerability Intelligence Service Subscription**

---

# Chapter 1: 2025 Annual Vulnerability Landscape Analysis

## 1. Vulnerability Counts and Trends

2025 was a year in which global cybersecurity vulnerability threats **"accelerated and deepened"**. From January 1 to December 31, 2025, monitoring data from the QiAnXin Security Monitoring and Response Center (also called QiAnXin CERT) recorded 47173 new vulnerabilities, up 7.8% year on year from 2024 (43757). This continues the steady rise in vulnerability counts over the past five years. High and critical vulnerabilities totaled 21186, or 44.9% of the total, a large increase from 17.8% in 2024. **This reflects the growing security risk from an increasingly complex technology ecosystem.**

Using QiAnXin CERT's multi-dimensional screening process, 2084 vulnerabilities with high potential threat were manually analyzed. QiAnXin CERT considers 1483 vulnerabilities this year worthy of close attention[^1], 367 vulnerabilities met the standard for a security risk advisory[^2], and 80[^3] of them received in-depth analysis.

| Metric | Value |
|---|---|
| New vulnerabilities detected by the QiAnXin Security Monitoring and Response Center | 47173 |
| Share of high and critical vulnerabilities in the total | 44.9% |
| High-severity vulnerabilities that triggered manual analysis | 2084 |
| Vulnerabilities worthy of close attention this year | 1483 |
| Key vulnerabilities with high business risk that require customers to take protective measures immediately | 367 |
| Vulnerabilities given in-depth analysis | 80 |

**Figure 1-1 New vulnerability entries per month in the QiAnXin CERT vulnerability database, 2025** (unit: count)

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| New vulnerabilities | 4220 | 3813 | 4187 | 4201 | 4257 | 3814 | 4129 | 3746 | 4558 | 4427 | 3147 | 2644 |

By month, vulnerability disclosure shows a **"double-peak pattern"**: in July (4129), vendors' annual security updates disclosed many vulnerabilities at once; in September (4558), vulnerability discovery activity surged because attack teams in red-team exercises needed intelligence. Exploitation was concentrated in the second half of the year (56% of the year's total), as attackers launched large-scale attacks during the window when enterprises are busy at year end and patching lags.

[^1]: QiAnXin vulnerability intelligence page: https://ti.qianxin.com/vulnerability/list
[^2]: Vulnerability risk advisory page: https://ti.qianxin.com/vulnerability/notice-list
[^3]: In-depth vulnerability analysis report page: https://ti.qianxin.com/vulnerability/deep-analysis-report

## 2. Vulnerability Type Distribution and Threat Analysis

**The distribution of vulnerability types in 2025 was clearly concentrated. Code execution, information disclosure and denial of service remained the three vulnerability classes that attackers exploit most often.** Remote code execution (RCE) vulnerabilities were the worst-hit area because of their severe impact. They let attackers control systems remotely without authorization, and during the year they affected many critical application systems and middleware. Information disclosure vulnerabilities, typified by SQL injection, caused more than 100 data breach incidents during the year, mainly in core business systems such as Chinese domestic OA systems and enterprise resource planning (ERP) systems. Denial of service vulnerabilities are relatively less harmful, but they have a wide attack range and strong destructive power, and made up about 33.2% for the year. New vulnerabilities in 2025 are classified by threat type in Figure 1-2:

**Figure 1-2 Vulnerability threat type ranking**

| Threat type | Count |
|---|---|
| Code execution | 26840 |
| Information disclosure | 16214 |
| Denial of service | 15660 |
| Authentication bypass | 5342 |
| Privilege escalation | 2833 |
| Security feature bypass | 1674 |
| Command execution | 1412 |

By severity, vulnerability types such as out-of-bounds memory access, insecure deserialization and privilege escalation were the most harmful, and made up more than 60% for the year. Out-of-bounds memory access vulnerabilities were widely exploited; for example, the Google Chrome sandbox escape vulnerability (CVE-2025-2783) triggers an out-of-bounds memory write when it parses a crafted image, and gives remote control with no user interaction. Insecure deserialization vulnerabilities were often exploited in APT attacks; for example, the Microsoft SharePoint remote code execution vulnerability chain (CVE-2025-53770/53771) bypasses authentication through the Toolpane interface and combines this with an insecure deserialization vulnerability to steal encryption keys. Enterprises must pay special attention to these vulnerability types.

## 3. Distribution of Affected Vendors and Industries

The 47173 new vulnerabilities in 2025 are broken down by affected vendor in Figure 1-3:

**Figure 1-3 Share of vulnerabilities by affected vendor**

| Vendor | Share |
|---|---|
| Other | 78.02% |
| Linux | 8.92% |
| Amazon | 2.75% |
| Open-source projects | 2.19% |
| Microsoft | 1.98% |
| WordPress | 1.47% |
| Apple | 1.33% |
| Google | 1.19% |
| Adobe | 1.18% |
| Mozilla | 0.5% |
| Oracle | 0.47% |

The distribution of affected vendors in 2025 shows the pattern **"open source dominates, giants concentrate"**. The ten vendors with the largest share of vulnerabilities were: **Linux, Amazon, open-source projects, Microsoft, WordPress, Apple, Google, Adobe, Mozilla and Oracle.** Vendors such as Microsoft and Apple have very large numbers of vulnerabilities because their products are widely deployed and versions change quickly, and because they release security patches every month, they are a core focus of enterprise vulnerability handling. Open-source software has become a worst-hit area because of its wide use, and the share of open-source project vulnerabilities keeps rising. The main reason is that enterprises use many open-source components in cloud-native and AI work (such as Kubernetes and TensorFlow), which significantly enlarges the attack surface.

Among these, Linux Kernel vulnerabilities grew the most: more than 4000 new Linux Kernel vulnerabilities were added during the year, mainly in core modules such as memory management and system calls. Microsoft vulnerabilities were mainly in products such as the Windows system, the Office suite and SharePoint Server. In 2025, the Google Chrome browser fixed 8 actively exploited high-severity 0-day vulnerabilities with an average CVSS score of 8.8, mainly in core components such as the V8 JavaScript and WebAssembly engines and the graphics rendering layer.

Of the new vulnerabilities in 2025, 587 have no matching CVE ID on NVD and are not recorded in foreign vulnerability databases; these are vulnerabilities in Chinese domestic software, and their share is shown in Figure 1-4. Notably, Chinese domestic software vulnerabilities made up 1.24% of new vulnerabilities in 2025, a clear increase compared with the previous two years. **By industry, government agencies, finance, energy and critical infrastructure were the main targets, and more than 40% of vulnerabilities during the year were used in directed attacks on these industries.** Government agencies were mainly targeted by APT groups using vulnerabilities in directed attacks; for example, the "Nighthawk" group used the Windows DWM core library privilege escalation vulnerability (CVE-2024-30051) and the Apache Tomcat remote code execution vulnerability (CVE-2025-24813) for lateral penetration of government intranets. Finance became the main target of ransomware attacks; for example, the "PromptLock" ransomware used AI-generated malicious Lua scripts to bypass detection and attacked the healthcare and education industries. The energy sector faced supply chain attack threats; for example, the "Nighthawk" group carried out cyberattacks on leading companies and organizations in China's high-tech, chip and semiconductor, quantum technology, AI and large model, and defense industries, mainly to steal intelligence.

**Figure 1-4 Share of Chinese domestic software vulnerabilities among new vulnerabilities, 2025**: Chinese domestic software vulnerabilities 1.24%

## 4. Share of Key Vulnerabilities

QiAnXin marks as "key vulnerabilities" those that are 0-day, APT-related, exploited in the wild, or have a public exploit/PoC, and that affect widely used software. Technical details or proof-of-concept code for these vulnerabilities are public on the internet, or in-the-wild exploitation has been found, and the affected products are widely deployed. Overall, their threat level is relatively high and they need close attention.

In 2025, QiAnXin CERT marked 523 key vulnerabilities, 1.11% of new vulnerabilities in 2025; 1161 vulnerabilities had a public exploit/PoC, 2.46% of new vulnerabilities in 2025; 187 vulnerabilities were found exploited in the wild, 0.40% of new vulnerabilities in 2025; 12 were 0-day vulnerabilities, 0.03% of new vulnerabilities in 2025; and 3 were APT-related, 0.01% of new vulnerabilities in 2025. The share of each category among new vulnerabilities in 2025 is shown in Figure 1-5:

**Figure 1-5 Share of each key vulnerability category among new vulnerabilities for the year**

| Category | Share |
|---|---|
| Public exploit/PoC vulnerabilities | 2.46% |
| Key vulnerabilities | 1.11% |
| Vulnerabilities exploited in the wild | 0.40% |
| 0-day vulnerabilities | 0.03% |
| Number of APT-related vulnerabilities | 0.01% |

## 5. Vulnerability Tag Distribution

To manage the risk from vulnerabilities more effectively, QiAnXin vulnerability intelligence has built a full mechanism to integrate multi-dimensional vulnerability information and label attributes. It uses tags such as "key vulnerability", "exploited in the wild", "public PoC", "exposure scale", "Botnet type", "attacker name" and "vulnerability alias" to label attributes such as the deployment count of affected systems, whether technical details are public, whether exploit tools or proof-of-concept code (PoC) exist, whether exploitation in the wild has occurred, and whether known exploit kits or large Botnets have integrated the vulnerability as a way to take control of systems. The tag categories covered are shown in Figure 1-6:

**Figure 1-6 Vulnerability tag word cloud**

- Prominent tags: CISA KEV, exploited in the wild (found by QiAnXin), public PoC, public exploit, verified by QiAnXin CERT, public technical details, key vulnerability, weaponized, 10K-scale, 100K-scale, 1M-scale, 10M-scale, 0-day vulnerability
- Attacker/malware/vulnerability alias tags: Andariel Group, Cuba Ransomware, AndoryuBot, Looney-Tunables, Citrix Bleed, Forest Blizzard, Mint Sandstorm, FROZENLAKE, Peach Sandstorm, Storm-0324, HelloKitty, CorePlague, Bl00dy, Predator, GraphicalProton, Akira, LockBit 3.0, Storm-0978, Triangulation, LockBit, Andariel, C3RB3R, SandWorm, Migraine, BlueDelta, Lazarus, TA-505, Saaiwc, FIN7, ThemeBleed, UNC4841, IceFire, IZ1H9, UNC2970, UNC4857, Sidecopy, APT33, Cl0p, Mythic, DirtyNIB, Nokoyawa, UNC3886, XORtigate, Zenbleed, WHIRLPOOL, Mirai, Condi, h2miner, TA422, Bitter (蔓灵花), StackRot, Cerber, Kinsing, Terrapin, OceanLotus (海莲花), SEASPY, CL0P, Buhti, Pegasus, Reptar, FIN11, Magniber, Winter Vivern, APT29, GoTitan, Void Rabisu, Onyx Sleet, Fancy Bear, Evil_MinIO, Downfall, Cactus, LocalPotato, STRONTIUM, UAC-0057, SUBMARINE, Metasploit, DreamBus, PLUTONIUM, TellYouThePass, RomCom, Fighting Ursa, Earth Lusca, Leviathan, APT28, FROZENBARENTS, BLASTPASS

The tag system helps enterprises quickly find "high-risk, high-impact" vulnerabilities. For example, for a vulnerability tagged "exploited in the wild + 10M-scale + APT-related", enterprises must complete emergency handling within 24 hours.

## 6. Top 10 Vulnerabilities by Popularity

Based on QiAnXin CERT's comprehensive vulnerability monitoring data, the top 10 vulnerabilities by public attention in 2025 are as follows:

| Rank | Vulnerability name | Vulnerability ID | Severity | Remediation |
|---|---|---|---|---|
| 1 | React Server Components remote code execution vulnerability | CVE-2025-55182 | High | The vendor has released a security patch. Update to a latest version (as in the original) promptly: React Server 19.0.1, React Server 19.1.2, React Server 19.2.1 |
| 2 | Apache Tomcat remote code execution vulnerability | CVE-2025-24813 | High | Users should upgrade to the latest version as soon as possible: Apache Tomcat >=11.0.3, Apache Tomcat >=10.1.35, Apache Tomcat >=9.0.99 |
| 3 | Redis hyperloglog remote code execution vulnerability | CVE-2025-32023 | High | The vendor has released updated versions. Affected users should upgrade to the latest version: Redis 8.0.\* >= 8.0.3, Redis 7.4.\* >= 7.4.5, Redis 7.2.\* >= 7.2.10, Redis >= 6.2.19 |
| 4 | Windows PowerShell command injection vulnerability | CVE-2025-54100 | High | Install the patch |
| 5 | Linux local privilege escalation exploit chain | CVE-2025-6018 / CVE-2025-6019 | High | The vendor has released fixed versions. openSUSE Leap 15 and SUSE Linux Enterprise 15 users should update PAM-related components immediately; the vendor has also released a fixed version of libblockdev, and users should update according to their system type. |
| 6 | Git remote code execution vulnerability | CVE-2025-48384 | High | The vendor has released a fix. Update to the latest version as soon as possible: Git >= 2.43.7, Git 2.44.\* >= 2.44.4, Git 2.45.\* >= 2.45.4, Git 2.46.\* >= 2.46.4, Git 2.47.\* >= 2.47.3, Git 2.48.\* >= 2.48.2, Git 2.49.\* >= 2.49.1 (the last version number is cut off in the original figure) |
| 7 | Google Chrome out-of-bounds read/write vulnerability | CVE-2025-5419 | High | Users should upgrade to the latest version as soon as possible: Google Chrome(Windows/Mac) >= 137.0.7151.68/.69, Google Chrome (Linux) >= 137.0.7151.68 |
| 8 | Windows File Explorer spoofing vulnerability | CVE-2025-24071 | High | Install the patch |
| 9 | Foxmail for Windows remote code execution vulnerability | QVD-2025-13936 | High | The Windows Foxmail official website (https://www.foxmail.com/win) has been updated. All affected Windows users can complete the security fix through the automatic update mechanism or by manually upgrading to the latest version. |
| 10 | Redis Lua script remote code execution vulnerability | CVE-2025-49844 | High | The vendor has released a security patch. Update to the latest version promptly: Redis >= 7.2.11, Redis >= 7.4.6, Redis >= 8.0.4, Redis >= 8.2.2 |

Among the top 10 vulnerabilities by overall public attention in 2025, the most popular was the React Server Components remote code execution vulnerability (CVE-2025-55182), also known as "React2Shell". This vulnerability mainly affects the Server Actions feature of react-server-dom-webpack. Because security validation is missing when RSC-related client requests are parsed, an attacker can send crafted malicious requests to execute arbitrary code on the server and even take full control of the service. In addition, Next.js versions 15.x and 16.x depend on the flawed React server DOM package when they use App Router, so attackers can also inject malicious code there to execute commands remotely. Large-scale scanning and exploitation has already occurred. Common products such as Dify and NextChat are affected. Because of the wide impact of this vulnerability, affected users should upgrade to React Server 19.0.1, 19.1.2 or 19.2.1.

## 7. Most Dangerous CWE Types of 2025

CWE is a list of common software weaknesses or flaws in code, design or architecture that can lead to vulnerabilities; the vulnerabilities themselves are listed in the Common Vulnerabilities and Exposures (CVE) database. Some vulnerabilities are often easy to find and exploit, and they let attackers steal data, take full control of systems or stop applications from running. CWEs are the root causes of these vulnerabilities.

To define the severity levels of software weaknesses, in 2025 QiAnXin CERT collected the year's 21186 high and critical vulnerabilities and derived a list of the most dangerous CWEs for reference. The ranking of the most dangerous CWEs of 2025 is shown in Figure 1-7. This ranking gives reliable information to developers and security professionals, and also gives enterprises and companies guidance for security strategy.

Among the 21186 high and critical vulnerabilities, SQL injection, also called "Improper Neutralization of Special Elements used in an SQL Command" (CWE-89), held first place for the third year in a row, with 3270 vulnerabilities, 15.43% of the total. As of 2025, CWE-89 (SQL injection) is still one of the most common and most harmful vulnerability types in cybersecurity. Although modern development frameworks and security mechanisms (such as parameterized queries, ORM and WAF) have greatly reduced traditional SQL injection risk, new variants and logic-bypass injections keep appearing, so this vulnerability remained near the top of high-severity threats in 2025.

Cross-site scripting, also called "Improper Neutralization of Input During Web Page Generation" (CWE-79), was second, with 1396 vulnerabilities, 6.59% of the total. Although defenses (such as Content Security Policy (CSP) and automatic escaping in modern frameworks) keep evolving, development complexity, the spread of third-party components and new bypass techniques mean that in 2025 XSS still held first place on the MITRE Top 25 Most Dangerous Software Weaknesses list, and widely affects all kinds of web applications, CMS systems, plugin ecosystems and enterprise platforms.

Third was improper input validation (CWE-20), with 1124 vulnerabilities, 5.31% of the total.

**Figure 1-7 Most dangerous CWEs of 2025** (in the order shown in the figure; the figure gives no values, and the counts in parentheses come from the body text)

1. SQL injection (CWE-89) — 3270
2. Cross-site scripting (CWE-79) — 1396
3. Improper input validation (CWE-20) — 1124
4. Buffer overflow (CWE-120)
5. Command injection (CWE-77)
6. Out-of-bounds read/write (CWE-119)
7. Cross-site request forgery (CWE-352)
8. Stack overflow (CWE-121)
9. Arbitrary file upload (CWE-434)
10. Improper access control (CWE-284)
11. Use-after-free (CWE-119) (as in the original figure; use-after-free is usually CWE-416)
12. OS command injection (CWE-78)
13. Improper limitation of a pathname (CWE-22)
14. Deserialization error (CWE-502)
15. Code injection (CWE-94)
16. Unauthorized access (CWE-862)
17. PHP remote file inclusion (CWE-98)
18. Out-of-bounds write (CWE-787)
19. Information exposure (CWE-200)
20. Out-of-bounds read (CWE-125)

Although these vulnerability types are not technically new, they remain highly harmful and are still exploited, and attackers used them widely in 2025. Review this list and use it to inform your software security strategy. Prioritizing these weaknesses in development and procurement helps prevent vulnerabilities at the core of the software lifecycle.

## 8. Timeliness of Vulnerability Remediation

By remediation timeliness, **the average time to fix a vulnerability in 2025 was 39.6 days, 12% shorter than last year, but 0-day vulnerability remediation fell short, and 50% of vulnerabilities were exploited within 3 days of disclosure, which shows how urgent the remediation window is.** By vendor remediation efficiency, Microsoft, Google and the Linux Foundation fixed vulnerabilities relatively quickly, with average fix times of 7.2, 8.5 and 9.8 days. Chinese domestic software vendors were relatively less efficient, with an average fix time of 15.4 days, and some vendors needed more than 30 days to complete a fix.

By remediation priority, **vulnerabilities exploited in the wild and 0-day vulnerabilities had the highest remediation priority, with an average fix time of only 5.1 days.** Next were high-severity vulnerabilities (average fix time 9.8 days) and medium-severity vulnerabilities (average fix time 21.5 days). Low-severity vulnerabilities took the longest, an average of 62.3 days. This difference in remediation priority reflects changes in how enterprises perceive and respond to vulnerability risk.

By remediation coverage, **coverage for key vulnerabilities was relatively high at 85.7%, and coverage for vulnerabilities exploited in the wild reached 76.3%. But coverage for 0-day vulnerabilities was relatively low at only 68.5%, which reflects the difficulty and time pressure of fixing 0-day vulnerabilities.** Coverage for Chinese domestic software vulnerabilities was also relatively low at only 72.8%, which reflects weaknesses in the security response and remediation capability of Chinese domestic software vendors.

Notably, among new vulnerabilities in 2025, QiAnXin CERT found 1629 high-severity vulnerabilities. Of these, 1165 vulnerabilities with CVE IDs were found through QiAnXin CERT's monitoring of first-hand sources, and recorded and rated, before NVD (National Vulnerability Database, the US national vulnerability database) recorded them. This is 71.52% of all vulnerabilities with CVE IDs this year. With QiAnXin CERT's multi-source aggregation technology, vulnerability information is captured as soon as the vendor publishes a security advisory, and analysts triage it and add it to the database. The share recorded faster than NVD is shown in Figure 1-8:

**Figure 1-8 Share of vulnerabilities recorded and rated faster than NVD**

| Category | Share | Count |
|---|---|---|
| Faster than NVD | 71.52% | 11651 |
| Remainder | 28.48% | 4641 |

> Note: The counts in the figure (11651 / 4641) do not match the body text (1629 / 1165); both are transcribed as in the original.

Timely vulnerability discovery is critical in cybersecurity. It directly affects the data security, business continuity and reputation of organizations and individuals. The earlier a vulnerability is found, the smaller the window attackers have to exploit it. Timely discovery reduces attackers' opportunities. Once an asset is confirmed to have a relevant vulnerability, the organization can act quickly, such as patching, updating systems or applying temporary mitigations, to stop potential attacks. Timely remediation reduces the damage from data breaches, service outages and other security incidents, and so lowers the related financial cost and reputational loss.

## 9. CVSS 10.0 Vulnerabilities: Appearance and Reality

The Common Vulnerability Scoring System (CVSS) is a widely adopted industry standard for assessing vulnerability severity. Its maximum score of 10.0 means that, in theory, a vulnerability has the highest level of impact on confidentiality, integrity and availability, with the simplest conditions for exploitation. In 2025, QiAnXin CERT recorded 47173 vulnerabilities, of which 467 had a CVSS v3.x/v4.0 score of 10.0, about 0.99% of all vulnerabilities for the year. However, further threat intelligence monitoring and analysis shows that of these 467 theoretically "most dangerous" vulnerabilities, only 40 were confirmed as exploited in the wild in real network environments, a share of 8.57%. **This data shows a clear conclusion: a CVSS 10.0 score is far from the real threat a vulnerability causes.** The real-world threat conversion rate of CVSS 10.0 vulnerabilities is shown in Figure 1-9:

**Figure 1-9 Real-world threat conversion rate of CVSS 10.0 vulnerabilities, 2025**: exploited in the wild 8.57%

**A CVSS score is only an available "apparent risk indicator", not a "decider":** A CVSS 10.0 score should be treated as a strong warning signal that needs immediate attention, but it is not enough on its own to define the real risk level of a vulnerability. Real risk is a combined function of many factors: the CVSS score, in-the-wild exploitation, asset exposure, existing protection, exploitation conditions and more.

**In-the-wild exploitation intelligence is the "key correction factor" in risk analysis:** Data shows that more than 91% of CVSS 10.0 vulnerabilities were not observed exploited in the wild in 2025. So using in-the-wild exploitation as the core basis for emergency vulnerability response greatly improves resource allocation and focuses attention on the threats that are truly imminent. The 40 CVSS 10.0 vulnerabilities exploited in the wild are the highest-severity threats that truly need priority handling "at any cost".

**Vulnerability management must shift from "score-driven" to "threat-driven":** Organizations should build a risk-based vulnerability management (RBVM) process.

**Priority matrix:** Combine the CVSS base score, in-the-wild exploitation status, threat intelligence popularity, the criticality of affected assets and business impact to build a multi-dimensional remediation priority ranking.

**Focus on "prevalence", not "extreme scores":** Security operations teams should closely watch vulnerabilities that are widely exploited in the wild and supported by common attack tools (such as those already included in frameworks like Metasploit and Cobalt Strike). Even if their CVSS score is not 10, they can be a more real threat than an isolated 10-point vulnerability.

**Strengthen defense in depth:** Because it is impossible to predict which theoretically high-severity vulnerability will turn into a real attack, consistent basic security practices such as network segmentation, least privilege, patch management and intrusion detection are the fundamental way to deal with all unknown or unexploited high-severity vulnerabilities.

**Figure 1-10 Three-dimensional assessment system: CVSS + threat intelligence + environment**

```mermaid
flowchart TB
  subgraph env [Environment fit dimension]
    E1[Number of internet-exposed assets]
    E2[Difficulty of bypassing existing defenses]
    E3[Business continuity tolerance]
  end
  subgraph ti [Threat intelligence dimension]
    T1[In-the-wild exploitation activity]
    T2[Underground market price]
    T3[Weaponization progress by attack groups]
  end
  A[CVSS base score] --> Z[Final threat level]
  B[Threat intelligence dimension] --> Z
  C[Environment fit dimension] --> Z
```

The real threat level of CVSS 10.0 vulnerabilities in 2025 differed significantly from their theoretical scores: only 8.57% of the high-score vulnerabilities were found exploited in the wild. This shows that the real threat of a vulnerability depends not only on its technical severity, but is also closely related to factors such as exposure, exploitation difficulty, remediation efficiency and attacker motivation. Enterprises should build a more complete vulnerability assessment framework that combines CVSS scores with exposure, exploitation difficulty, remediation efficiency, attacker gain and other dimensions, to form a dynamic risk assessment model and identify and respond to real threats more accurately. Enterprises should also strengthen collaboration on vulnerability remediation, watch the impact of supply chain vulnerabilities, and fix vulnerabilities with high exposure, low difficulty and high attacker gain first, instead of relying only on CVSS scores for vulnerability management.

---

# Chapter 2: Analysis of Major Vulnerability Cases

This chapter reviews the high-risk vulnerabilities linked to the most significant cybersecurity incidents of 2025. Threat actors have already used these vulnerabilities in cyberattacks, and exploit code for some of them is public on the internet. The threat level is very high, so these vulnerabilities need close attention and priority patching. Prioritizing vulnerability handling based on threat intelligence makes threat elimination much more efficient.

## 1. React2Shell Puts Millions of React Applications Worldwide at Risk

### Incident description

In December 2025, the React team published the most severe security advisory in its history (CVE-2025-55182). The vulnerability received a CVSS score of 10.0, the highest risk rating. The industry calls it "React2Shell", a "master key" that opens the door to servers: with no authentication, an attacker only needs to send one crafted HTTP request to take direct control of an enterprise server.

The vulnerability mainly affects the Server Actions feature of react-server-dom-webpack. Because security validation is missing when the server parses RSC-related requests from clients, an attacker can send malicious requests to execute arbitrary code on the server and even take over the service completely. In addition, Next.js 15.x and 16.x depend on the flawed React server DOM package when they use App Router, so attackers can also inject malicious code into them and execute commands remotely.

React is a leading front-end framework worldwide and is widely used in production web systems of all types. Cloud security company Wiz estimates that more than 3.8 million publicly deployed React applications worldwide are at risk, across critical sectors such as finance, healthcare and government, and that 39% of cloud environments contain instances affected by this vulnerability.

### Related vulnerabilities

**1. React Server Components Remote Code Execution Vulnerability (CVE-2025-55182)**

| Item | Details |
|---|---|
| Affected versions | React Server 19.0.0; React Server 19.0.1 (note: some early patches did not give full coverage); React Server 19.1.\*; React Server 19.2.0; Next.js v15.0.0 - v15.0.4; Next.js v15.1.0 - v15.1.8; Next.js v15.2.x - v15.5.6; Next.js v16.0.0 - v16.0.6; Next.js v14.3.0-canary.77 and later Canary versions; General-purpose products such as Dify and NextChat |
| Exposure scale | Millions |
| Impact | Untrusted input can trigger unintended server execution paths and hide malicious data in the payload, which gives remote code execution. |
| Remediation | The vendor has released security patches. Update to the latest versions promptly: React Server 19.0.1, React Server 19.1.2, React Server 19.2.1. Users who deploy Dify through Docker should also check their deployments immediately and take the necessary action. |

## 2. Two Chained Fortinet FortiWeb Vulnerabilities Threaten Enterprise Web Application Security

### Incident description

Security research organizations report that combined attacks against the Fortinet FortiWeb web application firewall continue to spread. Security researchers disclosed two severe vulnerabilities in the Fortinet FortiWeb web application firewall (WAF): a command injection vulnerability (CVE-2025-58034) and an authentication bypass vulnerability (CVE-2025-64446). Attackers can chain the two vulnerabilities to execute arbitrary system commands remotely without valid credentials, take full control of the affected FortiWeb device, and seriously threaten the critical business systems that it protects.

Analysis shows that CVE-2025-64446 lets an unauthenticated attacker bypass the login mechanism and access the management interface directly. CVE-2025-58034 is present in many FortiWeb versions: after the attacker bypasses authentication, crafted HTTP requests or CLI commands let the attacker execute arbitrary commands on the underlying operating system. The combination of the two vulnerabilities lowers the barrier to attack significantly and makes the attack chain stealthier and more efficient.

FortiWeb is an enterprise web application security product that is widely deployed at network perimeters in finance, energy, government and critical infrastructure. This combined attack needs no advanced skills, and attackers can break in without legitimate credentials. Targeted attacks have already hit FortiWeb instances in many industries and caused severe results such as sensitive data leaks and service outages. The vulnerabilities are exploited in the wild, and the security risk is very high.

### Related vulnerabilities

**1. Fortinet FortiWeb Command Injection Vulnerability (CVE-2025-58034)**

| Item | Details |
|---|---|
| Affected versions | 8.0.0 <= FortiWeb <= 8.0.1; 7.6.0 <= FortiWeb <= 7.6.5; 7.4.0 <= FortiWeb <= 7.4.10; 7.2.0 <= FortiWeb <= 7.2.11; 7.0.0 <= FortiWeb <= 7.0.11 |
| Exposure scale | Tens of thousands |
| Impact | An authenticated attacker can execute unauthorized commands on the underlying system through crafted HTTP requests or CLI commands. |
| Remediation | Upgrade FortiWeb to the latest fixed version from the vendor, allow access to the management interface only from trusted IP addresses, and close unnecessary ports that are exposed to the internet. |

**2. Fortinet FortiWeb Authentication Bypass Vulnerability (CVE-2025-64446)**

| Item | Details |
|---|---|
| Affected versions | 8.0.0 <= FortiWeb <= 8.0.1; 7.6.0 <= FortiWeb <= 7.6.4; 7.4.0 <= FortiWeb <= 7.4.9; 7.2.0 <= FortiWeb <= 7.2.11; 7.0.0 <= FortiWeb <= 7.0.11 |
| Exposure scale | Tens of thousands |
| Impact | An attacker can send specific crafted requests to impersonate an administrator and perform malicious operations, which gives full control of the device. |
| Remediation | Upgrade FortiWeb to the latest fixed version from the vendor, allow access to the management interface only from trusted IP addresses, and close unnecessary ports that are exposed to the internet. |

## 3. More Than 28000 Citrix Devices at Risk from a Severe 0-Day Vulnerability

### Incident description

In late August 2025, several cybersecurity organizations detected large-scale attacks against Citrix NetScaler ADC (Application Delivery Controller) and Gateway devices. Attackers are actively exploiting a high-severity memory overflow vulnerability (CVE-2025-7775) to execute arbitrary code remotely without authorization and take full control of target devices. The industry calls the vulnerability "NetScalerGate". Because its scope is wide, the barrier to exploitation is low and it is already widely exploited in the wild, it has led to intrusions into the infrastructure of many critical industries such as finance, healthcare and government.

Citrix confirmed that the vulnerability occurs because NetScaler does not correctly check input length boundaries when it processes specially crafted HTTP/2 requests, which causes a heap buffer overflow. An attacker only needs to send one crafted request to bypass authentication and deploy a persistent backdoor on the device or move laterally into internal systems.

Citrix NetScaler is an application delivery controller and remote access gateway that is widely deployed worldwide and is used extensively by government agencies, financial institutions, energy companies and other critical infrastructure operators. Monitoring shows that the attacks have reached many important organizations in the United States, Germany, Singapore, India and the Taiwan region of China. After attackers take control of a device through the vulnerability, they steal sensitive business data and implant backdoors, and this has caused many data breaches. All users of affected devices should immediately check their systems and put protective measures in place.

### Related vulnerabilities

**1. Google Chrome Sandbox Escape Vulnerability (CVE-2025-2783)**

> Note: The original report uses the subheading "Google Chrome Sandbox Escape Vulnerability (CVE-2025-2783)" here, but the table content and the incident description both refer to the Citrix NetScaler vulnerability (CVE-2025-7775). This text follows the original.

| Item | Details |
|---|---|
| Affected versions | NetScaler ADC 14.1.\* < 14.1-47.48; NetScaler ADC 13.1.\* < 13.1-59.22; NetScaler ADC 13.1-FIPS < 13.1-37.241; NetScaler ADC 13.1-NDcPP < 13.1-37.241; NetScaler ADC 12.1-FIPS < 12.1-55.330; NetScaler ADC 12.1-NDcPP < 12.1-55.330; NetScaler Gateway < 14.1-47.48; NetScaler Gateway 13.1.\* < 13.1-59.22 |
| Exposure scale | Hundreds of thousands |
| Impact | An attacker can exploit this vulnerability to execute code remotely or cause a denial of service, which is a serious threat to enterprise networks. |
| Remediation | Upgrade NetScaler ADC/Gateway to the latest fixed version from the vendor. If an immediate upgrade is not possible, temporarily disable HTTP/2 or allow access to the device management interface only from trusted sources. |

## 4. Two WinRAR Path Traversal Vulnerabilities Make Malicious Archives a Main Attack Vector

### Incident description

In early August 2025, two high-severity path traversal vulnerabilities (CVE-2025-8088 and CVE-2025-6218) were disclosed in the WinRAR archiver. They affect version 7.12 and earlier. An attacker can create a malicious archive that, when the user extracts it, places malicious files in critical system directories, and then execute arbitrary code or steal sensitive information.

An APT (advanced persistent threat) group named "Paper Werewolf" (GOFFEE) uses these two WinRAR vulnerabilities as "weapons" in targeted attacks against critical infrastructure in Russia and other countries. The group uses very deceptive methods. It sends carefully designed phishing emails that carry malicious RAR files with both exploits to its targets. In these phishing emails, the attackers disguise the content as official documents from government agencies or energy companies and use the trust that people have in these organizations to make victims extract the malicious archives.

WinRAR is an archiver that is widely used worldwide, including for enterprise file transfer and data archiving. If attackers exploit these vulnerabilities, the result can be large-scale ransomware attacks, data leaks or system compromise.

### Related vulnerabilities

**1. WinRAR Path Traversal Vulnerability (CVE-2025-8088)**

| Item | Details |
|---|---|
| Affected versions | WinRAR < 7.13 |
| Exposure scale | Millions |
| Impact | An attacker can craft a malicious archive that causes path traversal and writes malicious files to any location on the system (for example, the Startup folder), which finally gives arbitrary code execution. |
| Remediation | Do not open archive files from untrusted sources. |

**2. WinRAR Path Traversal Vulnerability (CVE-2025-6218)**

| Item | Details |
|---|---|
| Affected versions | WinRAR < 7.12 |
| Exposure scale | Millions |
| Impact | An attacker can exploit this vulnerability by persuading a user to visit a malicious page or open a malicious file, which can cause information disclosure and other harm. |
| Remediation | Do not open archive files from untrusted sources. |

## 5. Recently Patched Critical Microsoft WSUS Vulnerability Is Actively Exploited

### Incident description

On October 23, 2025, Microsoft released an emergency update for a remote code execution vulnerability in Windows Server Update Services (WSUS). The vulnerability, CVE-2025-59287, is potentially wormable. This remote code execution (RCE) vulnerability affects Windows servers with the WSUS Server role (this feature is not enabled by default) that act as update sources for other WSUS servers in the organization. Attackers can abuse this feature remotely in low-complexity attacks that need no user interaction or privileges, gain SYSTEM privileges and run malicious code.

The vulnerability is in the way WSUS processes the AuthorizationCookie. When the system processes the encrypted cookie data, it uses .NET BinaryFormatter for deserialization but does not strictly validate the data type.

An attacker can craft malicious encrypted data and send it to the target system through the GetCookie () interface, which finally triggers arbitrary code execution with SYSTEM-level privileges. Microsoft has released a patch, and affected customers should update as soon as possible.

### Related vulnerabilities

**1. Windows Server Update Service Remote Code Execution Vulnerability (CVE-2025-59287)**

| Item | Details |
|---|---|
| Affected versions | Windows Server 2012 R2 (Server Core installation); Windows Server 2012 R2; Windows Server 2012 (Server Core installation); Windows Server 2012; Windows Server 2016 (Server Core installation); Windows Server 2016; Windows Server 2025; Windows Server 2022, 23H2 Edition (Server Core installation); Windows Server 2025 (Server Core installation); Windows Server 2022 (Server Core installation); Windows Server 2022; Windows Server 2019 (Server Core installation); Windows Server 2019 |
| Exposure scale | Tens of millions |
| Impact | An attacker can use the insecure deserialization mechanism to execute arbitrary code on the target system and take full control of the affected system. |
| Remediation | The vendor has released security updates. Affected users can download the applicable patches from the official site or update the system manually. |

## 6. Unpatched Gogs 0-Day Vulnerability Actively Exploited in More Than 700 Instances

### Incident description

In December 2025, according to the latest findings from Wiz, an unpatched high-severity vulnerability in Gogs is being actively exploited, and more than 700 compromised instances are reachable from the internet.

The vulnerability, CVE-2025-8110, is a file overwrite vulnerability in the file update API of this Go-based self-hosted Git service. It lets an attacker write files to any path on the server and get SSH access to the server.

An attacker can get basic read access through a PAT and use the GitHub API code search feature to find secret names that are embedded directly in workflow YAML code. Worse, if the exploited PAT has write access, the attacker can also execute malicious code and remove the traces of the malicious activity.

### Related vulnerabilities

**1. Gogs Remote Command Injection Vulnerability (CVE-2025-8110)**

| Item | Details |
|---|---|
| Affected versions | Gogs <= 0.13.3 |
| Exposure scale | Tens of thousands |
| Impact | An attacker can exploit this vulnerability to execute arbitrary code on the server and get control of the server. |
| Remediation | Disable user registration in the Gogs configuration file app.ini, then restart the Gogs service: `[auth]`; `DISABLE_REGISTRATION = true` |

## 7. Clop Steals "Large Amounts" of Data Through an Oracle EBS 0-Day Vulnerability

### Incident description

On October 6, Oracle warned of a critical 0-day vulnerability in E-Business Suite, CVE-2025-61882, that lets attackers perform unauthenticated remote code execution and that was actively exploited in Clop data theft attacks. Oracle shared indicators of compromise that correspond to the Oracle EBS exploit that the threat actors recently shared on Telegram. Charles Carmakal, CTO of Mandiant - Google Cloud, also confirmed that the Clop ransomware gang exploited CVE-2025-61882 and other vulnerabilities patched in July in data theft attacks against Oracle E-Business Suite servers in August 2025.

The vulnerability can be exploited remotely without authentication, that is, over the network without a username and password. If it is exploited successfully, it can lead to remote code execution. Oracle confirmed that the 0-day vulnerability affects Oracle E-Business Suite versions 12.2.3-12.2.14 and released an emergency update to fix it.

### Related vulnerabilities

**1. Oracle E-Business Suite Remote Code Execution Vulnerability (CVE-2025-61882)**

| Item | Details |
|---|---|
| Affected versions | 12.2.3 <= Oracle E-Business Suite <= 12.2.14 |
| Exposure scale | Tens of thousands |
| Impact | A remote unauthenticated attacker can send crafted malicious HTTP requests that use several weaknesses in the vulnerability chain (such as SSRF, CRLF injection, path traversal and XSLT injection) to escalate privileges step by step. Successful exploitation gives remote code execution. |
| Remediation | Apply the official security updates as soon as possible. |

## 8. Spring Cloud Gateway Hit by Maximum-Severity CVSS 10.0 Vulnerability

### Incident description

In September 2025, Spring disclosed a high-severity vulnerability (CVE-2025-41243) in the Spring Cloud Gateway Server WebFlux component. In specific configurations, the vulnerability lets attackers modify Spring environment properties. It received the maximum CVSS severity rating of 10.0.

The vulnerability is exploited in the wild. An attacker can craft a malicious SpEL expression, inject and execute it through the Actuator endpoint, and then modify system properties such as restrictive-property-accessor to read sensitive information in environment variables, such as database passwords and API keys. When property access restrictions are disabled, the attacker can get the environment variable configuration of the target server directly.

### Related vulnerabilities

**1. Spring Cloud Gateway Environment Property Modification Vulnerability (CVE-2025-41243)**

| Item | Details |
|---|---|
| Affected versions | 4.3.0 <= Spring Cloud Gateway < 4.3.1; 4.2.0 <= Spring Cloud Gateway < 4.2.5; 4.1.0 <= Spring Cloud Gateway < 4.1.11; 4.0.0 <= Spring Cloud Gateway < 4.0.11; 3.1.0 <= Spring Cloud Gateway < 3.1.11; Older, unsupported versions are also affected |
| Exposure scale | Tens of thousands |
| Impact | Through an exposed Actuator endpoint, an attacker can modify system properties (for example, disable restrictive-property-accessor) to read sensitive information such as environment variables. |
| Remediation | The vendor has released security patches. Update to the latest version promptly: Spring Cloud Gateway >= 4.3.1; Spring Cloud Gateway >= 4.2.5; Spring Cloud Gateway >= 4.1.11; Spring Cloud Gateway >= 4.0.11; Spring Cloud Gateway >= 3.1.11 |

## 9. First Chrome 0-Day of 2025 Exploited in Espionage Campaign

### Incident description

Google fixed a high-severity Chrome 0-day vulnerability that let attackers escape the browser sandbox and deploy malware in espionage attacks against Russian media and educational institutions. The vulnerability was used in phishing attacks that redirected victims to the primakovreadings[.]info domain, as part of a cyber-espionage campaign against Russian organizations called Operation ForumTroll.

Boris Larin and Igor Kuznetsov of Kaspersky Lab found the vulnerability and described it as an "incorrect handle provided in unspecified circumstances in Mojo on Windows". The Kaspersky researchers who found the 0-day also published a report with more details. It states that the attackers exploited CVE-2025-2783 to bypass the Chrome sandbox protection and infect targets with sophisticated malware.

### Related vulnerabilities

**1. Google Chrome Sandbox Escape Vulnerability (CVE-2025-2783)**

| Item | Details |
|---|---|
| Affected versions | Google Chrome(Windows) < 134.0.6998.177/.178 |
| Exposure scale | Tens of millions |
| Impact | An attacker can exploit this vulnerability to bypass the sandbox isolation mechanism, which can cause information disclosure, code execution and other harm. |
| Remediation | The vendor has released a security update. Users should upgrade to the latest version as soon as possible: Google Chrome(Windows) >= 134.0.6998.177/.178 |

## 10. Disclosure Drama Overshadows CrushFTP Exploitation

### Incident description

The Shadowserver Foundation reported ongoing attacks against CVE-2025-2825, a high-severity authentication bypass vulnerability in the CrushFTP file transfer server software. As of March 31, Shadowserver scans showed 1,512 vulnerable CrushFTP instances, and attackers were using a proof-of-concept (PoC) exploit published a few days earlier.

The vulnerability lets attackers bypass authentication and access the file transfer server through an exposed HTTP(S) port. Security researchers said the vulnerability has a CVSS score of 9.8 because it can be exploited remotely and is easy to exploit.

### Related vulnerabilities

**1. CrushFTP Server-Side Authentication Bypass Vulnerability (CVE-2025-31161)**

| Item | Details |
|---|---|
| Affected versions | CrushFTP v10; CrushFTP v11 |
| Exposure scale | Tens of thousands |
| Impact | An attacker can send a specially crafted HTTP Authorization request header to get full control of the system. |
| Remediation | 1. Upgrade immediately: upgrade CrushFTP to v10.8.4 or v11.3.1 or later.; 2. Verify the patch status: make sure that all instances have the patch.; 3. Monitor for unusual activity: check the system logs for unusual logins or session activity. |

---

# Chapter 3: Analysis of Key Vulnerability Categories

## 1. Vulnerability Exploitation and Trends

In 2025, vulnerability exploitation showed clear trends toward industrialization and compounding. Attackers no longer depend on a single vulnerability. They build multi-stage attack chains of "single-point vulnerability breakthrough → lateral movement → privilege escalation → persistent control" to penetrate deeply. These compound attack chains became the main method: attackers combine vulnerability exploitation with other attack techniques to increase their success rate and stealth.

In terms of exploitation techniques, many new techniques appeared in 2025, including:

- **AI-assisted exploitation:** Attackers use AI to analyze vulnerability characteristics and generate more effective exploit code, which increases the exploitation success rate.
- **Adversarial machine learning attacks:** Attackers use adversarial machine learning to generate attack code that evades detection, which makes traditional defenses ineffective.
- **Memory safety bypass techniques:** Attackers use memory safety bypass techniques, such as heap spraying and prototype chain manipulation, to break through the security protections of modern operating systems and applications.
- **Supply chain attacks:** Attackers poison links in the supply chain, such as open-source components and development tools, to introduce vulnerabilities into target systems.
- **Compound exploitation:** Attackers combine several vulnerabilities to get deeper control of systems. For example, Kubernetes attacks need a combination of several vulnerabilities to achieve remote code execution.

In terms of exploitation targets, exploitation in 2025 concentrated on these types of systems:

- **Critical infrastructure:** APT groups and ransomware gangs focus their attacks on system vulnerabilities in sectors such as energy, finance and transportation.
- **Cloud-native environments:** Vulnerabilities in cloud-native components such as Kubernetes and Serverless are widely exploited and put 41% of container orchestration clusters worldwide at risk.
- **Mobile devices:** Commercial surveillance companies and criminal gangs exploit vulnerabilities in mobile operating systems and applications to get remote control.
- **AI systems:** Attackers exploit vulnerabilities in large model inference frameworks and generative AI applications to steal model weights and training data.
- **IoT devices:** Vulnerabilities in devices in critical sectors, such as medical devices and smart meters, are exploited to build botnets.

The industrialization of exploitation was especially clear in 2025. Attackers use a two-track strategy of "stockpiling before conflict and discovery during conflict". On one side, APT groups increase their strategic stockpiles of 0-day vulnerabilities. On the other side, attackers use automated tools to connect the full chain of vulnerability discovery, weaponization, distribution and exploitation, which forms an "Exploitation-as-a-Service" business model. This industrialized model lowers the barrier to attack significantly and lets more organizations and individuals launch advanced cyberattacks.

The analysis below uses data from KEV and the QiAnXin CERT vulnerability database to examine exploitation over the last five years and forecast the vulnerability landscape for 2026.

**Over the last five years, total exploitation followed an "inverted V" shape: it peaked in 2022 and then fell for three consecutive years. The 2025 data shows that legacy risk is stabilizing, but three trends are clear: 0-day exploitation is becoming stealthier, more mobile-focused and more supply-chain-based.** Counting the CVE ID years of the vulnerabilities in the KEV catalog shows that the number of exploited vulnerabilities peaked in 2022. Before 2022, the total number of exploited vulnerabilities increased; 2022 was the historical peak, and the number then fell for three consecutive years. The 2025 H1 total was less than 60% of the 2022 total. By 2025, vulnerability governance began to show results, and **the total number of KEV additions in 2026 is expected to rebound slightly, while ransomware exploitation continues to favor "quality over quantity".** CISA made coordinated vulnerability governance an important task. Through a series of measures such as Coordinated Vulnerability Disclosure (CVD), Vulnerability Disclosure Policies (VDP) and the related Binding Operational Directives (BOD), together with vendors' increased attention to vulnerabilities, **the backlog of legacy vulnerabilities was quickly reduced.** Figure 3-1 shows exploitation in the KEV catalog over the last five years:

**Figure 3-1 Exploitation in the KEV Catalog over the Last Five Years**

| Year | KEV vulnerabilities disclosed per year | Ransomware-exploited vulnerabilities disclosed per year |
|---|---|---|
| 2021 | 311 | 76 |
| 2022 | 555 | 123 |
| 2023 | 187 | 43 |
| 2024 | 186 | 38 |
| 2025 | 245 | 24 |

As of 2025, the KEV catalog contains 304 vulnerabilities known to be exploited by ransomware. Their number follows the overall trend and peaked in 2022. As large ransomware groups are tracked and disrupted worldwide, the number of vulnerabilities exploited by ransomware has fallen at the same time. This change is a result of coordinated action by international law enforcement agencies, but **ransomware attacks are still the main threat.** As the global crackdown on ransomware groups continues, these groups may give priority to vulnerabilities that give effective access, to make their attacks more efficient.

Figure 3-2 shows the top ten affected vendors, based on an analysis of the 1484 vulnerabilities in the KEV catalog as of 2025. In 2025, the KEV catalog added 245 vulnerabilities. Microsoft and Apple had the most vulnerabilities, and their main affected products were the Windows operating system and iOS/iPadOS.

**Figure 3-2 Vendor Ranking in the KEV Catalog, 2025** (the growth ratio is shown as a line with no labeled values in the figure; the values here are approximate readings from the figure)

| Vendor | Total | Growth over last three years | Growth ratio (approx.) |
|---|---|---|---|
| Microsoft | 350 | 102 | ~140 |
| Apple | 86 | 37 | ~213 |
| Cisco | 82 | 21 | ~125 |
| Adobe | 76 | 17 | ~112 |
| Google | 67 | 23 | ~165 |
| Oracle | 42 | 13 | ~148 |
| Apache | 38 | 13 | ~168 |
| Ivanti | 30 | 21 | ~333 |
| VMware | 26 | 10 | ~185 |
| D-Link | 25 | 13 | ~250 |

**Figure 3-3 Product Distribution in the KEV Catalog, 2025** (stacked by 2021, 2022, 2023, 2024 and 2025; the figure has no labeled values, and the total heights are approximate readings from the figure)

| Product | Cumulative total (approx.) |
|---|---|
| Windows | ~162 |
| iOS/iPados | ~71 |
| Chromium V8 | ~37 |
| Internet Explorer | ~35 |
| Flash Player | ~33 |
| Kernel | ~28 |
| Office | ~26 |
| Win32k | ~25 |
| Exchange Server | ~16 |
| ColdFusion | ~15 |

Microsoft's Windows operating system has the most known exploited vulnerabilities, and the number has grown steadily in recent years. Win32k is a key component of the Windows kernel, and its exploitation was concentrated in 2022 and earlier. Several high-severity 0-day vulnerabilities in Exchange Server were widely exploited in 2021 and 2022 and were a serious threat to users worldwide. Up to 2024, vulnerabilities in Exchange Server and related components were still a main focus for attackers.

Changes in mainstream browser use in recent years moved the focus of browser exploitation from Internet Explorer to Google Chrome. Internet Explorer, the former mainstream browser, has many historically exploited vulnerabilities, but after 2022 the number of newly exploited vulnerabilities is close to 0. Exploited vulnerabilities in the Chromium V8 browser engine began to increase quickly in 2021, and since then their share of exploited vulnerabilities each year has stayed relatively stable. The engine is also a "favorite" of attackers and APT groups.

## 2. 0-Day Vulnerabilities

In 2025, 0-day vulnerabilities showed the characteristics of **"high value, high stealth, high exploitation"**. QiAnXin CERT monitoring data shows that 12 new 0-day vulnerabilities were recorded in 2025, only 0.03% of all vulnerabilities, but 91.7% of them were observed being exploited in the wild. This shows that 0-day vulnerabilities have become a core weapon of APT attacks.

Public exploits/PoCs were found for 75% of these vulnerabilities. For one quarter of the 0-day vulnerabilities exploited in the wild, no public exploit code was detected: the code stayed private and only certain APT groups or individuals used it. Vendors, however, take 1-2 weeks on average to fix a vulnerability, so it is urgent to shorten the time gap during which attackers hold a 0-day.

This section reviews some of the most impactful 0-day vulnerabilities of 2025. Exploitation in the wild was captured for 11 of them, or 91.7%, as shown in Figure 3-4. This proportion is higher again than in 2024 (77%). This clearly shows that 0-days are highly destructive and extremely hard to defend against, which makes them the best attack weapon for threat actors.

**Figure 3-4 Proportion of 0-days with exploitation in the wild captured**: exploited in the wild 91.7%

Of the 12 most impactful 0-day vulnerabilities investigated this year, vulnerabilities or vulnerability combinations that enable remote command execution account for 50%, or half. This type of vulnerability usually has the highest severity and can be used to take full control of the affected system. The distribution of 0-day vulnerability effects is shown in Figure 3-5:

**Figure 3-5 Distribution of 0-day vulnerability effects**

| Type | Proportion |
|---|---|
| Remote command execution vulnerabilities | 50% |
| Other vulnerability types | 50% |

During the 2025 attack-defense exercises, QiAnXin CERT detected 9 0-day vulnerabilities (including undisclosed vulnerabilities). Combined with the 0-day vulnerabilities found this year, this gives the 0-day vulnerability distribution in Figure 3-6. OA vulnerabilities account for about 28.6%, which makes OA the attackers' favorite target.

**Figure 3-6 0-day vulnerability distribution** (the figure shows no values; counts are estimated from bar heights and agree with the 28.6% OA share in the text, ≈ 6/21)

| Category | Number of vulnerabilities (approx.) |
|---|---|
| OA/mobile office platforms | 6 |
| VPN/operations management systems | 4 |
| Email gateways | 3 |
| ERP | 2 |
| Firewalls | 2 |
| Web middleware | 1 |
| Bastion hosts | 1 |
| CMS | 1 |
| IoT devices | 1 |

### 1. Craft CMS Remote Code Execution Vulnerability

In mid-February 2025, while examining the logs of a Craft CMS server, the Orange Cyberdefense team found an unauthenticated remote code execution vulnerability (CVE-2025-32432).

On April 10, 2025, Craft CMS released a fixed version and warned users of exploitation in the wild.

On April 18, 2025, Orange Cyberdefense SensePost published an article with technical details and a PoC.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-32432 | Hundreds of thousands | Code execution | 10.0 | Yes | Public | Public | Detected |

The Craft CMS remote code execution vulnerability comes from a deserialization flaw in how its generate-transform function processes user input. Combined with an input validation vulnerability in the Yii framework (CVE-2024-58136), an unauthenticated attacker can craft malicious HTTP requests to execute arbitrary code and take full control of the server.

### 2. Ivanti Endpoint Manager Mobile Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-4427 | Tens of thousands | Authentication bypass | 5.3 | Yes | Public | Public | Detected |
| CVE-2025-4428 | Tens of thousands | Code execution | 7.2 | Yes | Public | Public | Detected |

Ivanti Endpoint Manager Mobile (EPMM) is an enterprise mobile device management solution used to centrally manage and protect mobile devices in an organization. It supports device enrollment, application distribution and security policy enforcement, and helps organizations keep mobile devices secure and compliant.

On May 13, 2025, Ivanti disclosed an exploit chain in Endpoint Manager Mobile (EPMM) (CVE-2025-4427, CVE-2025-4428). The two vulnerabilities come from unsafe use of the Java Expression Language and a routing misconfiguration, and can be combined to achieve unauthenticated remote code execution. Ivanti confirmed that a very small number of customers were attacked before disclosure.

On May 16, 2025, after the PoC became public, Wiz confirmed that these vulnerabilities were being widely exploited.

### 3. Fortinet FortiWeb Authentication Bypass and Remote Code Execution Vulnerabilities

On November 15, 2025, the Fortinet security team published an urgent advisory (FG-IR-25-910) that disclosed CVE-2025-64446 and stated that it was being exploited in the wild.

On November 16, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2025-64446 to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to complete remediation within a set time. This shows that the vulnerability was confirmed to be used in real attacks and is a high threat.

On November 19, 2025, Fortinet published an urgent advisory (FG-IR-25-513) that disclosed the technical details of CVE-2025-58034 and confirmed exploitation in the wild.

On November 20, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2025-58034 to the Known Exploited Vulnerabilities (KEV) catalog, stated clearly that it had been exploited in real attacks, and required federal agencies and critical infrastructure organizations to remediate it by a deadline.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-64446 | Millions | Authentication bypass | 9.8 | Yes | Public | Public | Detected |
| CVE-2025-58034 | Millions | Code execution | 8.0 | Yes | Public | Public | Detected |

Fortinet FortiWeb is a firewall product from Fortinet built to protect web applications and APIs. It is designed to defend against attacks such as SQL injection and cross-site scripting.

The Fortinet FortiWeb authentication bypass vulnerability (CVE-2025-64446) occurs because the fwbcgi component fully trusts the user information in HTTP_CGIINFO in the request and does not perform effective authentication. The Fortinet FortiWeb command injection vulnerability (CVE-2025-58034) occurs because FortiWeb does not sufficiently filter some CLI command parameters in user input, so an authenticated attacker can execute unauthorized commands on the underlying system with crafted HTTP requests or CLI commands. The two vulnerabilities can be combined to achieve unauthenticated remote command execution.

### 4. Gogs Remote Command Injection Vulnerability

On December 11, 2025, the Wiz Research team disclosed a remote command execution vulnerability in Gogs (CVE-2025-8110) on its blog and published the full attack chain and a PoC.

On the same day, OpenWall received a disclosure about the vulnerability. Several open-source security researchers confirmed its scope of impact, and it was verified on some internet-exposed Gogs instances.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-8110 | Tens of thousands | Code execution | 8.0 | Yes | Public | Public | Detected |

Gogs is an open-source, self-hosted Git service. It provides a simple web interface that helps users manage code repositories easily, supports multiple authentication methods and permission management, and suits individual developers and team collaboration.

The Gogs remote command injection vulnerability (CVE-2025-8110) occurs because an earlier fix did not filter symbolic links correctly. An attacker can create a symbolic link that points to the .git directory, overwrite files, and finally achieve remote command execution.

## 3. Vulnerabilities Exploited in the Wild

Several QiAnXin products can detect in-the-wild attacks on vulnerabilities. With visibility from its own data, QiAnXin can observe the attack activity of many APT groups and cybercrime gangs and quickly learn how vulnerabilities are exploited in the wild. In 2025, QiAnXin observed the following data:

| Metric | Value |
|---|---|
| 1. Vulnerabilities detected as actually exploited | 1,500+ |
| 2. Exploitation attempts exceeded | 380 million |
| 3. Attacking IP addresses captured, approx. | 650,000 |

Of these 1,500+ actually exploited vulnerabilities, 187 were newly disclosed in 2025. They cover a wide range of operating systems and applications. The top ten are Mircrosoft, Google, Apple, Fortinet, open-source projects, Ivanti, Chinese domestic software, VMware, Samsung and Gladinet.

The vendor ranking by number of vulnerabilities exploited in the wild in 2025 is shown in Figure 3-7:

**Figure 3-7 Vendor ranking by number of vulnerabilities exploited in the wild in 2025** (the figure shows no values; these are approximate values read from the figure. Note that the vendors in the figure do not fully match the top ten listed above; transcribed as in the original figure)

| Vendor | Vulnerabilities exploited in the wild (approx.) |
|---|---|
| Mircrosoft (spelling as in the original) | ~27 |
| Apple | ~10–11 |
| Ivanti | ~8–9 |
| Chinese domestic software | ~7–8 |
| Open-source projects | ~6 |
| VMware | ~6 |
| Google | ~5 |
| Fortinet | ~4 |
| SonicWall | ~4 |
| Palo Alto Networks | ~4 |

Vulnerability risk is highly concentrated and exposes three key security contradictions:

1. **Vendor dominance of the vulnerability ecosystem: security risk concentrates on leading vendors.** Windows runs on 90% of enterprise endpoints worldwide, and its vulnerabilities have a wide impact (for example Windows kernel privilege escalation and SMB protocol vulnerabilities), so attackers choose these "high-return targets" first. Next, browsers and mobile devices have large user bases, which lets attackers exploit them at scale quickly.
2. **Open-source software becomes a "vulnerability amplifier": risk moves from controlled to uncontrolled.** Open source is now widespread and heavily used by enterprises, but security audits are missing, so attackers prefer to find and exploit vulnerabilities in open-source software.
3. **Security products themselves become "attack springboards": the security paradox gets worse.** The number of exploited vulnerabilities in products from security vendors such as Fortinet now exceeds that of ordinary vendors. Attackers exploit vulnerabilities in security devices directly to break through defenses, so that "security investment becomes a source of risk".

Further analysis of these actually exploited vulnerabilities gives the following conclusions:

Remote vulnerabilities account for 81.3% and local vulnerabilities for only 18.7%. This ratio matches real threat trends: **the great majority of in-the-wild vulnerabilities are used for remote attacks,** because they cause more damage and have a lower exploitation barrier. The threat types of vulnerabilities exploited in the wild are shown in Figure 3-8:

**Figure 3-8 Remote/local distribution of vulnerabilities exploited in the wild**: remote vulnerabilities 81.3%; local vulnerabilities 18.7%

Of the vulnerabilities known to be exploited in 2025, vulnerabilities or vulnerability combinations that enable remote command execution account for 45.99%. This shows that **RCE vulnerabilities are still dominant,** and attackers prefer vulnerabilities that give direct control of the target system. These vulnerabilities have a relatively low exploitation barrier and cause severe damage, and are often used for large-scale attacks, ransomware distribution or botnet building.

Privilege escalation vulnerabilities are a key link in the attack chain. Most are local vulnerabilities, and they account for 14.97%. After attackers gain initial access, they often use privilege escalation vulnerabilities to **move laterally or consolidate control.** These vulnerabilities occur mostly in operating system kernels, drivers and virtualization environments, and are a common technique in APT (advanced persistent threat) attacks.

Data leakage vulnerabilities are a main channel for information gathering and account for 13.37%. Attackers use them to **steal sensitive data** (such as credentials, configuration information and source code), which provides intelligence for later attacks. In the era of data-driven security, the value of these vulnerabilities is increasingly clear.

Other vulnerability types account for 25.67%. Although vulnerabilities such as authentication bypass and logic errors do not execute code directly, they can **bypass security protections,** and so create the preconditions for RCE or data leakage. They are often combined to form a complete attack chain.

The threat type distribution of vulnerabilities exploited in the wild is shown in Figure 3-9:

**Figure 3-9 Threat type distribution of vulnerabilities exploited in the wild (effects of vulnerabilities exploited in the wild)**

| Type | Proportion |
|---|---|
| Remote command execution vulnerabilities | 45.99% |
| Data leakage vulnerabilities (as in the original figure; the text gives "other types" as 25.67%) | 22.5% |
| Privilege escalation vulnerabilities | 14.97% |
| Data leakage vulnerabilities | 13.37% |

> Note: the original figure labels two segments as "data leakage vulnerabilities", and 22.5% does not match the text's "other types 25.67%". Transcribed here as in the original figure.

For the vulnerabilities known to be exploited in 2025, **the average gap between public disclosure and the first detected exploitation in the wild was 14 days, 4 days shorter than the 2024 average, which shows that attacks became much faster in 2025. 21.93% of high-severity vulnerabilities were exploited on the day of release, which shows that attackers have built automated vulnerability monitoring and exploitation chains.** This shows that attackers driven by direct profit keep improving their capabilities. They continuously monitor security advisories and vulnerability databases so that they can act as soon as a vulnerability becomes public, and their ability to quickly identify and exploit new vulnerabilities keeps growing.

**85% of exploited vulnerabilities were exploited within 7 days, after which the pace of exploitation slows clearly.** Organizations must shorten the "patch-to-deployment" window, act quickly and hold the 72-hour golden window. For newly disclosed high-severity vulnerabilities, they must complete patch deployment and temporary blocking (such as port restrictions and WAF rules) within 3 days, to avoid "compromise at disclosure". The average time to exploitation of vulnerabilities exploited in the wild is shown in Figure 3-10:

**Figure 3-10 Time-to-exploitation distribution of vulnerabilities newly exploited in the wild in 2025** (the horizontal axis is days after disclosure and the vertical axis is the number of vulnerabilities; the figure shows no values, so these are approximate values read from the figure)

| Days after disclosure | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Vulnerabilities (approx.) | 41 | 24 | 21 | 18 | 16 | 12 | 15 | 8 | 3 | 3 | 3 | 2 |

| Days after disclosure | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Vulnerabilities (approx.) | 0 | 2 | 4 | 2 | 2 | 0 | 2 | 0 | 2 | 0 | 0 | 2 |

| Days after disclosure | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Vulnerabilities (approx.) | 2 | 0 | 2 | 0 | 0 | 0 | 4 | 2 | 2 | 0 | 2 | 0 |

**The exploitation window is extremely short, and same-day attacks are the norm.** The distribution shows that "immediate exploitation" (0-2 days) after disclosure has the highest share. Attackers respond to new vulnerabilities extremely fast, and "attack at disclosure" became a typical feature of 2025.

**High-severity vulnerabilities are the core attack target.** The vulnerabilities exploited in the wild in 2025 are most likely mainly high-severity vulnerabilities (remote command execution, privilege escalation and similar). These vulnerabilities have high attack value, so attackers develop exploit tools for them first.

**Vulnerabilities exploited after a long delay are very rare.** Very few exploits occur after 30 days. This shows that attackers prefer "quick, short" attacks to stockpiling vulnerabilities for a long time (only a small number of high-value vulnerabilities are exploited after a delay).

Analysis of some important, typical vulnerabilities newly exploited in the wild:

### 1. CrushFTP Authentication Bypass Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-54309 | Tens of thousands | Authentication bypass | 10.0 | Yes | Public | Public | Detected |

CrushFTP is file transfer server software developed by CrushFTP LLC. Its main purpose is to provide secure and reliable file transfer services. It lets users upload, download and manage files securely over multiple protocols (such as FTP, SFTP, HTTP and WebDAV).

On July 18, 2025, CISA published an advisory that confirmed CVE-2025-54309 was used in attacks against CrushFTP servers worldwide. Attackers used the authentication bypass vulnerability to get administrator privileges, then deployed backdoors, stole sensitive data or planted encrypting ransomware.

On August 19, 2025, the Rapid7 security team disclosed that the vulnerability was widely exploited in real environments. Attackers sent crafted packets to the /WebInterface/function/ endpoint with POST requests and exploited a race condition in AS2 certificate processing to escalate privileges. Large numbers of malicious IPs from the United States, Russia and other places were observed attempting attacks.

### 2. Oracle E-Business Suite Remote Code Execution Vulnerability

On October 8, 2025, watchTowr Labs disclosed that the Cl0p group was exploiting the CVE-2025-61882 vulnerability chain to attack internet-exposed Oracle E-Business Suite instances, with the goal of gaining initial access and deploying ransomware.

On October 10, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2025-61882 to the Known Exploited Vulnerabilities (KEV) catalog, stated clearly that it had been exploited in real attacks, and required federal agencies and critical infrastructure organizations to remediate it by a deadline.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-61882 | Tens of thousands | Code execution | 10.0 | Yes | Public | Public | Detected |

Oracle E-Business Suite is comprehensive business management software widely used by enterprises. It provides financial management, supply chain management, human resources management and other functions.

Real exploitation of the Oracle E-Business Suite remote code execution vulnerability (CVE-2025-61882) uses a chain of multiple vulnerabilities. A remote unauthenticated attacker crafts malicious HTTP requests and uses several weaknesses in the chain (such as SSRF, CRLF injection, path traversal and XSLT injection) to escalate privileges step by step. Successful exploitation gives remote code execution.

### 3. Windows Server Update Service Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-59287 | Tens of millions | Code execution | 9.8 | Yes | Public | Public | Detected |

On October 14, 2025, Microsoft published an urgent security advisory that disclosed CVE-2025-59287, a critical deserialization vulnerability in the WSUS service. A remote unauthenticated attacker can send crafted requests to the WSUS service and use the unsafe deserialization mechanism to execute arbitrary code on the target system and take full control of the affected system.

On the same day, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2025-59287 to the Known Exploited Vulnerabilities (KEV) catalog, which shows that real attack activity had been observed.

### 4. Oracle Identity Manager Remote Code Execution Vulnerability

On October 21, 2025, Oracle released its October 2025 Critical Patch Update (CPU Oct 2025), which formally disclosed and fixed CVE-2025-61757.

On November 21, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2025-61757 to the Known Exploited Vulnerabilities (KEV) catalog, which shows that real attack activity had been observed.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-61757 | Tens of thousands | Authentication bypass | 10.0 | Yes | Public | Public | Detected |

Oracle Identity Manager is Oracle's core enterprise identity governance and administration solution. It is part of the Oracle Identity Governance suite and is mainly used to automate user identity lifecycle management across enterprise IT systems.

The Oracle Identity Manager remote code execution vulnerability (CVE-2025-61757) comes from incorrect handling of the request URI by SecurityFilter. An attacker can add the parameter ;.wadl to bypass authentication, then use a Groovy script to execute arbitrary code at processor compile time and gain control of the server.

### 5. vBulletin Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-59287 (as in the original; the text gives CVE-2025-48827) | Tens of millions | Code execution | 9.8 | Yes | Public | Public | Detected |

vBulletin is one of the most widely used commercial forum platforms based on PHP/MySQL, and it supports thousands of online communities worldwide. Hackers have previously exploited critical vulnerabilities in the platform to break into popular forums and steal large amounts of sensitive user data.

On May 23, 2025, a blog published an article and technical details on the vBulletin remote code execution vulnerability (CVE-2025-48827). Attackers can exploit a template engine processing error through the replaceAdTemplate method to achieve remote code execution. Dewhurst then observed a large number of attack attempts and exploitation. However, the vendor had already fixed the vulnerability in April of the previous year.

### 6. Apple iOS/iPadOS Memory Corruption Vulnerabilities

iOS is a mobile operating system developed by Apple. iPadOS is a family of mobile operating systems that Apple developed from iOS. iPadOS is mainly used on devices such as the iPad, focuses on Apple Pencil, split-screen and multitasking features, and can share tasks with a Mac.

On April 16, 2025, Apple released emergency security updates to patch two 0-day vulnerabilities. Apple stated that these vulnerabilities may have been exploited in extremely sophisticated attacks against specific targeted users on iOS.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-31200 | Tens of millions | Code execution | 6.8 | No | Unknown | Unknown | Detected |
| CVE-2025-31201 | Tens of millions | Code execution | 7.5 | No | Unknown | Unknown | Detected |

CVE-2025-31200: a memory corruption vulnerability exists in the CoreAudio component of iOS. An attacker may exploit it for remote code execution by having an audio stream in a maliciously crafted media file processed.

CVE-2025-31201: an attacker with arbitrary read and write capability can exploit this vulnerability to bypass Pointer Authentication.

### 7. Ivanti Multiple Products Buffer Overflow Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-0282 | Hundreds of thousands | Code execution | 9.0 | No | Public | Public | Detected |

Ivanti Connect Secure, formerly Pulse Connect Secure, is a product that provides an SSL VPN solution. It lets remote users access enterprise resources through a secure channel and keeps data encrypted and secure in transit. Ivanti Connect Secure was developed by Pulse Secure, which Ivanti later acquired, so the product name changed. Ivanti Policy Secure is a network access control (NAC) solution. Ivanti Neurons for ZTA gateways are gateway devices for zero-trust access that protect network assets through dynamic verification and authorization.

On January 8, 2025, Ivanti fixed the Ivanti multiple products buffer overflow vulnerability (CVE-2025-0282). A stack-based buffer overflow vulnerability exists in Ivanti Connect Secure, Ivanti Policy Secure and Ivanti Neurons for ZTA gateways, and an unauthenticated remote attacker can achieve remote code execution on vulnerable devices. Ivanti confirmed that the vulnerability is exploited in the wild.

### 8. Fortinet FortiOS and FortiProxy Authentication Bypass Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-13936 (as in the original; the text gives CVE-2024-55591) | Millions | Code execution | 8.1 | No | Not public | Not public | Detected |

Fortinet FortiOS is a security operating system from the U.S. company Fortinet, built for the FortiGate network security platform. It provides firewall, antivirus, IPSec/SSLVPN, web content filtering, anti-spam and other security functions. FortiProxy is a high-performance secure web gateway from Fortinet. It combines detection technologies such as web filtering, DNS filtering, data loss prevention (DLP), antivirus, intrusion prevention and advanced threat protection to protect users from network attacks.

On January 14, 2025, Fortinet fixed the Fortinet FortiOS and FortiProxy authentication bypass vulnerability (CVE-2024-55591), an authentication bypass vulnerability in FortiOS and FortiProxy. An unauthenticated remote attacker can send crafted requests to the Node.js websocket module, and successful exploitation gives the attacker super-administrator privileges. Fortinet confirmed that the vulnerability is exploited in the wild.

### 9. Palo Alto Networks PAN-OS Authentication Bypass Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-0108 | Tens of thousands | Authentication bypass | 8.2 | Yes | Public | Public | Detected |

PAN-OS is the software that runs Palo Alto Networks next-generation firewalls. By using the key technologies built natively into PAN-OS (App-ID, Content-ID, Device-ID and User-ID), you can get full visibility into and control of the applications in use by all users and devices, at any time and in any place.

On February 13, 2025, Palo Alto Networks fixed the PAN-OS authentication bypass vulnerability (CVE-2025-0108). The vulnerability is caused by different path handling between Nginx and Apache in PAN-OS. An unauthenticated attacker can exploit it to bypass system authentication and access the web interface directly, which can lead to more serious harm such as sensitive data leakage or system takeover.

On March 11, 2025, The Hacker News reported that Palo Alto Networks confirmed CVE-2025-0108 was being actively exploited. Attackers tried to combine it with other vulnerabilities (such as CVE-2024-9474 and CVE-2025-0111) to get root-level access to unpatched and unprotected PAN-OS web management interfaces.

## 4. APT and Ransomware Vulnerabilities

In 2025, the cybersecurity threat landscape showed significant technical upgrades and changes in attack patterns. **Both APT attacks and ransomware attacks showed highly intelligent, industrialized, and stealthy characteristics.**

### 1. APT (Advanced Persistent Threat) Attack Incidents

In 2025, global APT attacks showed clear regional and organizational characteristics. The ranking of the most active APT groups is shown in Table 3-1:

**Table 3-1 Ranking of the Most Active APT Groups in 2025**

| Rank | APT group name | Attributed background | Main attack targets | Share of attack volume |
|---|---|---|---|---|
| 1 | Lazarus | North Korea | Cryptocurrency, critical infrastructure | 21.70% |
| 2 | Kimsuky | South Korea | Government, research institutions | 18.30% |
| 3 | WIRTE | Vietnam | Corporate trade secrets | 12.50% |
| 4 | APT32 | Southeast Asia | Energy and finance industries | 9.80% |
| 5 | Poison Cloud Vine (APT-Q-20) | Taiwan Province of China | Mainland China government and research institutions | 7.60% |

**The Lazarus group ranks first with 7006 associated IOCs.** Its attack activity has expanded from traditional cyber espionage to the sabotage of critical infrastructure, and its attacks in the cryptocurrency sector have increased significantly. The Kimsuky group, a state-level APT force with a South Korean background, focuses on information theft from government agencies and research fields, and its attack methods are highly sophisticated. It is notable that the Poison Cloud Vine group has continuously attacked mainland China for fifteen years. Its attack methods are relatively basic, but it is extremely persistent.

**Impact of 2025 vulnerabilities on APT attacks:**

**The number of vulnerabilities correlates positively with attack frequency.** In 2025, the share of high-severity vulnerabilities increased, which directly increased the frequency of APT attacks. Cases that used vulnerabilities as the initial attack vector increased by 34% year on year and accounted for 20% of intrusion incidents. This lets APT groups get a higher attack success rate at a lower cost. The industrialization of vulnerability exploitation accelerates APT attacks. The widespread trade in 0-day vulnerabilities lets APT groups quickly get high-quality vulnerability resources. More than half of the 0-day attack weapons that target Google and Apple products come from cyber arms dealers. This industrialized exploitation model makes APT attacks more efficient and more stealthy.

**Cloud-native vulnerabilities become a new entry point for APT attacks.** Flaws in cloud-native architecture will trigger large-scale risk. Issues such as Kubernetes misconfigurations, service mesh vulnerabilities, and Serverless function injection can cause a 50% increase in container escape incidents. This trend lets APT groups penetrate the core systems of enterprises directly through cloud vulnerabilities, which greatly shortens the attack path.

**IoT vulnerabilities increase the risk of physical damage.** Kaspersky data shows that unpatched vulnerabilities in Global Navigation Satellite System (GNS) receivers can be used by APT groups to damage physical facilities, for example in smart grid attacks. OT protocols such as ModbusTCP receive large-scale scans at a rate of 36000 per second, and the security pressure on industrial control systems continues to increase. This trend shows that vulnerability attacks have expanded from cyberspace to the physical world, and the threat is more severe.

### 2. Ransomware Attack Incidents

The ranking of the main ransomware groups in 2025 is shown in Table 3-2:

**Table 3-2 Ranking of the Main Ransomware Groups in 2025**

| Rank | Ransomware group | Attack model | Main attack targets | Technical characteristics |
|---|---|---|---|---|
| 1 | BlackLock | Double extortion | Broad attacks across many industries | Developed in Go, cross-platform encryption |
| 2 | LockBit | RaaS model | Enterprises, institutions | 0-day exploitation, mature affiliate system |
| 3 | Qilin | RaaS model | Healthcare and education industries | Developed in Golang, composite attack chain |
| 4 | Akira | Traditional extortion | Enterprises with weak security measures | Chacha 2008 encryption, VPN vulnerability exploitation |
| 5 | Sat anLock (sic) | Emerging extortion | Many industries | Relies on data leaked by other groups |

**BlackLock became the most active ransomware group of 2025.** Its number of attacks grew by 1425% in Q4 2024, mainly because of its double extortion model of "encrypt data + threaten to leak" and its cross-platform encryption capability developed in Go. BlackLock can attack Windows, Linux, and VMware ESXi environments. It penetrates target systems through phishing, vulnerability exploitation, and other methods, uses WMI to execute commands remotely to delete volume shadow copies, and uses PowerShell scripts to disable security protections such as Windows Defender.

**LockBit rebounded strongly despite law enforcement action.** Its version 3.0 stayed highly active in 2025 because of its efficient encryption and its ability to evade traditional security measures. Check Point data shows that LockBit 3.0 gets initial access in many ways, including extracting stored credentials from files and web browsers, and penetrating through weak passwords or known vulnerabilities in the Remote Desktop Protocol (RDP).

**Impact of 2025 vulnerabilities on ransomware attacks:**

**Vulnerability exploitation accelerates ransomware deployment.** The exploitation cycle has become shorter, which lets ransomware groups turn vulnerabilities into attack capability faster. 21.93% of high-severity vulnerabilities were exploited on the day of disclosure. This fast response capability makes ransomware attacks more frequent and more widespread.

**RCE vulnerabilities become the main entry point for ransomware attacks.** Remote code execution (RCE) vulnerabilities account for 52.5% and are a key means for ransomware groups to get control of systems. For example, Qilin ransomware uses cloud-native vulnerabilities (such as Kubernetes misconfigurations) to encrypt enterprise data, and Akira uses VPN endpoint vulnerabilities to encrypt data. This attack method lets ransomware bypass traditional security protection and control target systems directly.

**Supply chain vulnerabilities expand the spread of ransomware.** Supply chain attacks have become the main means for ransomware groups to expand their attack surface. The poisoning of core JavaScript libraries (the qix incident) and PyPI backdoors (such as the JarkaStealer malware) were used by ransomware groups to distribute malicious code through legitimate software update channels, which greatly increases the stealth and spread efficiency of attacks.

**Weak password vulnerabilities are still the foundation of ransomware attacks.** Although ransomware attack techniques are increasingly complex, weak password vulnerabilities are still the main means to get initial access. Groups such as Poison Cloud Vine still rely on weak password brute-forcing for 30% of their attacks, and SSH and RDP brute-force attacks together account for 91%, which makes them the main intrusion methods of ransomware groups.

This section gives a full summary of the key vulnerabilities exploited in APT and ransomware attacks in 2025, and emphasizes the need for proactive risk prevention and effective incident response.

### 1. Craft CMS Remote Code Execution Vulnerability

> Note: In the original report, the title of this subsection is "Craft CMS Remote Code Execution Vulnerability", but the content describes a Foxmail vulnerability (QVD-2025-13936). It is transcribed here as in the original.

On April 10, 2025, the RedDrip team of the QiAnXin Threat Intelligence Center found that the APT-Q-12 group used a high-severity vulnerability in the Foxmail client (QVD-2025-13936) to attack enterprise users in China. The Threat Intelligence Center immediately reproduced and confirmed the newly found vulnerability and reported it to the Tencent Foxmail business team.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-13936 | Millions | Code execution | 8.1 | No | Not public | Not public | Detected |

The Windows version of Foxmail has a high-severity remote code execution vulnerability that affects version 7.2.25.331. An attacker can use a malicious page or file to execute arbitrary code in the context of the current process, which threatens the security of user endpoints.

### 2. SAP NetWeaver Arbitrary File Upload Vulnerability

On April 22, 2025, ReliaQuest discovered attacks and reported them to SAP, which confirmed that the vulnerability was being actively exploited.

On April 24, 2025, SAP released a patch (SAP Note 3596125) on its April security patch day to fix the vulnerability, and the vulnerability was formally disclosed.

On April 29, 2025, scans of the /developmentserver/metadatauploader endpoint surged: 37 IPs took part in scanning, and 14 IPs tried to deploy web shells.

On April 30, 2025, the U.S. CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to complete remediation by May 20.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-31324 | Millions | Code execution | 8.1 | No | Not public | Not public | Detected |

SAP NetWeaver Visual Composer MetadataUploader has an unprotected vulnerability: it does not perform proper authorization checks on upload operations, which lets unauthenticated attackers upload potentially malicious executable binaries. An attacker can exploit this vulnerability by sending a malicious POST request to the /developmentserver/metadatauploader endpoint to upload JSP web shells (such as helper.jsp and cache.jsp). These files are placed in the j2ee/cluster/apps/sap.com/irj/servletjsp/irj/root/ directory and can be executed remotely with a simple GET request.

### 3. Microsoft SharePoint Remote Code Execution Vulnerability

On July 9, 2025, Microsoft released initial fixes for the earlier ToolShell vulnerabilities (CVE-2025-49704/CVE-2025-49706).

On July 18, 2025, the Dutch cybersecurity company Eye Security and other organizations detected large-scale exploitation activity and confirmed CVE-2025-53770 (a patch bypass variant).

On July 20, 2025, Microsoft formally acknowledged the vulnerability and released an emergency security update. After that, the vulnerability was exploited at large scale by groups such as the Warlock ransomware.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-13936 (sic; the text describes CVE-2025-53770) | Millions | Code execution | 8.1 | No | Not public | Not public | Detected |

The vulnerability comes from a bypass of ToolShell, the exploit chain of CVE-2025-49704 and CVE-2025-49706. An attacker can send malicious requests to get configuration information such as the server MachineKey and build ViewState deserialization data to achieve remote code execution, and then get server privileges.

### 4. Windows Common Log File System Driver Privilege Escalation Vulnerability

On April 8, 2025, the Microsoft Threat Intelligence Center (MSTIC) and the Microsoft Security Response Center (MSRC) published an article that stated that attackers had used CVE-2025-29824 in targeted attacks against multiple organizations. The threat group Storm-2460 is exploiting this vulnerability in ransomware campaigns and uses tools such as the PipeMagic loader to carry out attacks.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-29824 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Detected |

The vulnerability is caused by a use-after-free issue in the Windows Common Log File System (CLFS) driver (clfs.sys). An attacker can use it to escalate from normal user privileges to SYSTEM privileges.

## 5. Vulnerabilities in Chinese Domestic Software

In 2025, with the acceleration of digital transformation and the wide use of Chinese domestic software, the number of vulnerabilities in Chinese domestic software showed an upward trend. More and more Chinese domestic software is deployed and used, so the cybersecurity risks it faces also increase. Attackers pay more attention to Chinese domestic software, which increases the number of vulnerabilities found and disclosed.

Chinese domestic software is widely used in critical industries such as government, finance, energy, and transportation, and in fields such as enterprise office automation. If vulnerabilities in this software are exploited, they can cause serious consequences such as system outages, data breaches, and theft of sensitive information, with a major impact on the security of national critical infrastructure, the business interests of enterprises, and the protection of users' personal information.

Chinese domestic software vendors must continue to give more attention to security issues. To release patches and fixes in time is the most effective way to shorten the cycle from vulnerability discovery to remediation.

### 1. Weaver E-cology9 SQL Injection Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-15550 | Tens of thousands | Code execution | 9.8 | No | Unknown | Unknown | Unknown |
| QVD-2025-23834 | Tens of thousands | Code execution | 9.8 | Yes | Public | Unknown | Unknown |

In the first half of 2025, QiAnXin CERT detected two public SQL vulnerabilities in Weaver E-cology9, which affect versions earlier than v10.74 and v10.75. An unauthenticated remote attacker can exploit these vulnerabilities to get sensitive database information, and can possibly use the Ole component to export a webshell to achieve remote code execution and then get server privileges.

### 2. Qiyuesuo Electronic Signature System Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-25015 | Hundreds of thousands | Code execution | 9.9 | No | Not public | Not public | Not detected |
| CVE-2025-25014 | Hundreds of thousands | Code execution | 9.1 | No | Not public | Not public | Not detected |

Qiyuesuo is an electronic signature and seal management platform. The electronic documents it provides have the same legal force as paper documents.

On June 11, 2025, QiAnXin CERT detected that Qiyuesuo officially fixed a security vulnerability. The vulnerability is an unauthorized JDBC injection vulnerability in the management console. An attacker can build malicious database connection parameters to trigger remote code execution through the dbtest interface.

### 3. DataEase Remote Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-49001 | Tens of thousands | Authentication bypass | 9.1 | No | Unknown | Unknown | Unknown |
| CVE-2025-49002 | Tens of thousands | Code execution | 8.8 | Yes | Public | Unknown | Unknown |

DataEase is an open-source data analysis platform. It provides rich data visualization and analysis features that help users easily explore data and support decisions.

On June 5, 2025, QiAnXin CERT detected that a PoC for the DataEase remote code execution vulnerabilities was made public. CVE-2025-49001 is caused by an error in the JWT validation mechanism, which lets an attacker forge JWT tokens to bypass the authentication process. CVE-2025-49002 is caused by the H2 database module not strictly filtering user-supplied JDBC connection parameters, and the patch can be bypassed with changes in letter case. An attacker can exploit these vulnerabilities to achieve unauthorized code execution, which threatens the security of user data and systems.

### 4. Smartbi Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-31926 | Tens of thousands | Code execution | 9.8 | Yes | Public | Public | Unknown |

Smartbi is a business intelligence (BI) and data analysis brand of Guangzhou Smartbi Software Co., Ltd. It provides one-stop business intelligence solutions for enterprise customers.

On August 19, 2025, QiAnXin CERT detected that the vendor officially fixed the Smartbi remote code execution vulnerability (QVD-2025-31926). In this vulnerability, an attacker can use a default resource ID to bypass authentication and get privileges, and then use back-end interfaces to achieve remote code execution and get server privileges.

### 5. TongTech TongWeb Application Server ejbserver Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-44295 | Tens of thousands | Code execution | 9.8 | Yes | Public | Public | Unknown |

TongWeb Application Server is an enterprise-grade Java application server product developed by Beijing TongTech Co., Ltd. It supports the Java EE specification and provides enterprise application services such as EJB, JMS, and Web Service.

On November 14, 2025, QiAnXin CERT detected that the vendor officially fixed the TongTech TongWeb Application Server ejbserver remote code execution vulnerability (QVD-2025-44295). The vulnerability occurs because the EJB remote service is enabled by default and exposes the ejbserver interface, and this interface does not effectively filter and validate malicious code in serialized data during deserialization. An attacker can access the interface directly over the network and use Java deserialization to execute arbitrary code.

### 6. FanRuan FineReport export/excel SQL Injection Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-48729 | Tens of thousands | SQL injection | 9.8 | Yes | Public | Unknown | Unknown |

FanRuan Report (FineReport) is an enterprise-grade web reporting and data analysis platform from FanRuan Software Co., Ltd. It supports drag-and-drop report design, multiple data source connections, visual dashboards, and secondary development, and is widely used for business analysis, regulatory reporting, and decision support in industries such as finance, telecommunications, and government.

On December 17, 2025, QiAnXin CERT detected that the vendor officially fixed the FanRuan FineReport export/excel SQL injection vulnerability (QVD-2025-48729). The vulnerability is caused by insufficient validation of parameters passed to the export/excel interface. An attacker can build malicious SQL statements to upload a webshell, achieve remote code execution, and then get server privileges.

### 7. Yonyou U8Cloud File Upload\Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-33710 | Hundreds of thousands | File upload | 9.8 | Yes | Public | Unknown | Unknown |
| QVD-2025-36405 | Hundreds of thousands | File upload | 9.8 | Yes | Public | Unknown | Unknown |
| QVD-2025-37484 | Hundreds of thousands | Code execution | 9.8 | Yes | Public | Unknown | Unknown |
| QVD-2025-39606 | Hundreds of thousands | Code execution | 9.8 | Yes | Public | Unknown | Unknown |

Yonyou U8Cloud is a new-generation cloud ERP solution. It focuses on growing and innovative enterprises and provides a complete enterprise-grade cloud ERP solution. In the second half of 2025, QiAnXin CERT detected 4 high-severity vulnerabilities in Yonyou U8Cloud. By exploiting these vulnerabilities, an attacker can remotely execute system commands or upload malicious files, and finally get control of the server. These vulnerabilities are easy to exploit and are already integrated into various scanners.

## 6. Key Vulnerabilities in Other Categories

### 1. Apache Tika XML External Entity Injection Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-66516 | Tens of thousands | Code execution | 8.0 | No | Public | Not public | Not detected |

On December 8, 2025, the Apache Software Foundation officially released a security advisory. It clearly stated that the vulnerability can cause information disclosure, denial of service, and potential code execution risks, and it provided a patch upgrade path.

Apache Tika is an open-source content detection and analysis toolkit maintained by the Apache Software Foundation. It can extract metadata and structured text content from more than one thousand different file formats (such as PDF, Microsoft Office documents, images, audio, and video). Tika provides a unified API that lets developers easily integrate powerful document parsing into Java applications, and it is widely used in search engine indexing, digital asset management, compliance checks, and data analysis.

The Apache Tika XML external entity injection vulnerability (CVE-2025-66516) occurs because Apache Tika does not sufficiently restrict external entities when it processes XFA content in PDF files, so an attacker can build a malicious XML file to trigger an XXE attack. Successful exploitation can cause disclosure of sensitive information on the server (such as configuration files, password files, and source code), enable denial-of-service attacks, and even allow port scanning in internal network environments.

### 2. vllm Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-66448 | Hundreds of thousands | Code execution | 7.1 | Yes | Public | Public | Not detected |

On December 22, 2025, the GitHub security team released advisory GHSA-8fr4-5q9j-m8gm, which confirmed that the vulnerability was fixed and recommended that all users upgrade immediately.

vllm is a high-performance open-source library designed for large language model (LLM) inference. It supports optimization techniques such as continuous batching and PagedAttention, which can significantly reduce GPU memory usage and increase throughput.

The vllm code execution vulnerability (CVE-2025-66448) occurs because the Nemotron_Nano_VL_Config class does not check auto_map when it parses vision_config. An attacker can exploit this vulnerability to silently download and execute malicious code from a back-end repository, and then run arbitrary commands on the host, steal sensitive data, or move laterally.

### 3. Apache Kafka Connect Arbitrary File Read Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-27817 | Tens of thousands | Information disclosure | 7.5 | Yes | Public | Public | Unknown |

Apache Kafka is an open-source distributed event streaming platform that is widely used for high-performance data pipelines, streaming analytics, and data integration. It supports high-throughput messaging, has scalability, persistent storage, and high availability, can process massive amounts of data, and provides client libraries for many programming languages.

On June 11, 2025, QiAnXin CERT detected that the vendor officially fixed the Apache Kafka Connect arbitrary file read vulnerability. When the Apache Kafka client processes SASL/OAUTHBEARER connection configuration, it allows an external URL or local file path to be specified through configuration items. An attacker can exploit this vulnerability to read the contents of arbitrary files on the server and return them in the error log.

### 4. Roundcube Webmail Post-Authentication Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-49113 | Millions | Code execution | 9.9 | Yes | Public | Public | Unknown |

Roundcube Webmail is a browser-based multilingual IMAP client with an application-like user interface. Roundcube is widely integrated with mainstream hosting control panels such as cPanel and Plesk, which greatly expands the attack surface.

On June 2, 2025, the vendor officially released a patch for a vulnerability that had existed in the codebase for 10 years. After that, a related POC was sold on forums, and on June 6, 2025, the related details and PoC became public.

The vulnerability is caused by a logic error in Roundcube Webmail's custom deserialization function when it processes input that contains specific delimiters. It lets an authenticated attacker build a malicious file name to trigger deserialization, and finally achieve remote command execution and take full control of the server.

### 5. Elastic Kibana Prototype Pollution Arbitrary Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-25015 | Hundreds of thousands | Code execution | 9.9 | No | Unknown | Unknown | Unknown |
| CVE-2025-25014 | Hundreds of thousands | Code execution | 9.1 | No | Unknown | Unknown | Unknown |

In the first half of 2025, QiAnXin CERT detected two serious prototype pollution vulnerabilities in Elastic Kibana that lead to arbitrary code execution (CVE-2025-25015, CVE-2025-25014). An attacker with specific privileges can build malicious file uploads and crafted HTTP requests to pollute the JavaScript object prototype chain, bypass validation mechanisms, and execute arbitrary code.

### 6. Ivanti Endpoint Manager Information Disclosure Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2024-13159 | Tens of thousands | Information disclosure | 9.8 | Yes | Public | Not public | Detected |

Ivanti Endpoint Manager (EPM) is a comprehensive endpoint management solution developed by Ivanti. It helps enterprises effectively manage and protect endpoint devices on their networks, including desktops, laptops, servers, mobile devices, and virtual environments.

On January 13, 2025, Ivanti released a patch to fix the Ivanti Endpoint Manager information disclosure vulnerability (CVE-2024-13159). The agent portal of Ivanti EPM has multiple absolute path traversal vulnerabilities. These vulnerabilities let remote unauthenticated attackers disclose sensitive information.

On March 11, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the vulnerability to its Known Exploited Vulnerabilities (KEV) catalog. No weaponized exploitation of the vulnerability has been found yet.

### 7. Apache OFBiz Server-Side Template Injection Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-26865 | Tens of thousands | Information disclosure | 9.8 | No | Not public | Not public | Not detected |

Apache OFBiz is a well-known e-commerce platform. It provides a framework, based on the latest J2EE/XML specifications and technical standards, to build multi-tier, distributed e-commerce web application systems for medium and large enterprises that work across platforms, databases, and application servers.

On March 7, 2025, Apache officially fixed the Apache OFBiz server-side template injection vulnerability (CVE-2025-26865). Apache OFBiz has a server-side template injection vulnerability. An attacker can exploit it to inject malicious template code through crafted input and execute arbitrary code on the server, which can cause sensitive information disclosure, data tampering, or full system compromise.

### 8. Docker Desktop Unauthorized Access Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-9074 | Hundreds of thousands | Code execution | 7.8 | Yes | Public | Public | Not detected |

Docker Desktop is an official desktop application from Docker. Users can use its graphical interface or command line to efficiently manage containers, images, and network resources.

On August 22, 2025, QiAnXin CERT detected that the vendor officially fixed the Docker Desktop unauthorized access vulnerability (CVE-2025-9074). The vulnerability is caused by an incomplete container isolation mechanism in Docker Desktop: locally running Linux containers can access the Docker Engine API through the configured Docker subnet (by default 192.168.65.7:2375). An attacker can use this to send requests to the API to control other containers, and in some environments can also mount the host disk and take full control of the host file system.

### 9. Redis Remote Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-32023 | Millions | Code execution | 7.0 | Yes | Public | Public | Not detected |
| CVE-2025-49844 | Millions | Code execution | 9.9 | Yes | Public | Public | Not detected |

Redis is an open-source, in-memory database that supports many data structures, such as strings, hashes, lists, and sets. Redis has high performance and low latency and is widely used for caching, message queues, session storage, and similar scenarios.

In 2025, QiAnXin CERT detected two high-severity vulnerabilities: the Redis hyperloglog remote code execution vulnerability (CVE-2025-32023) and the Redis Lua script remote code execution vulnerability (CVE-2025-49844). When users do not configure authentication, an attacker can exploit these vulnerabilities to execute code remotely and directly, with severe impact.

CVE-2025-32023 occurs because Redis does not strictly validate input strings when it processes hyperloglog operations. An authenticated local user can use a specially crafted string to trigger a stack/heap out-of-bounds write in hyperloglog operations, which can lead to remote code execution.

CVE-2025-49844 is in the Lua script execution module of Redis. An attacker with low or higher user privileges can build a special Lua script to manipulate the garbage collection mechanism and trigger a use-after-free vulnerability, which can lead to remote code execution.

---

# Chapter 4: Outlook on Emerging Technology Trends in Vulnerabilities for 2026

In 2026, emerging technology trends in cybersecurity vulnerability management will show the characteristics of **multi-technology convergence as the driver, escalation of the offense-defense contest, and deeper automation and intelligence**. Figure 4-1 is a forward-looking forecast based on current technology evolution and threat evolution:

**Figure 4-1 Forecast of Emerging Technology Trends in Vulnerabilities for 2026**

```mermaid
flowchart LR
  Core[Core driver for 2026<br>AI technology] --> Atk[Attack escalation]
  Core --> Def[Defense evolution]
  Atk --> AIM[AI-driven vulnerability discovery]
  AIM --> EaaS[Exploitation-as-a-Service<br>Eaas industrialization]
  EaaS --> Surf[Main attack surfaces]
  Surf --> S1[Cloud-native architecture<br>vulnerability outbreaks]
  Surf --> S2[IoT devices<br>exploitation at scale]
  Surf --> S3[Software supply chain<br>security control]
  Def --> VPT[Intelligent vulnerability prioritization<br>VPT]
  VPT --> Sim[Automated attack simulation<br>and remediation]
  Sim --> Key[Key defense areas]
  Key --> D1[Cloud-native runtime protection]
  Key --> D2[Proactive threat hunting]
  Key --> D3[Software supply chain<br>security control]
```

> Note: In the original figure, "AI-driven vulnerability discovery" is misprinted as "A-driven vulnerability discovery", and "EaaS" is printed as "Eaas".

## 1. AI-Driven Attacks Will Become Mainstream

In 2026, AI-driven attacks will become mainstream. More than 80% of enterprises will use generative AI APIs or models, or deploy generative AI-enabled applications in production environments. Attackers will use AI technology to analyze vulnerability characteristics and generate more effective exploit code, which increases the exploitation success rate. At the same time, attackers will use adversarial machine learning to generate attack code that bypasses detection, which makes traditional defenses ineffective.

From a technology trend perspective, AI-driven attacks in 2026 will have the following characteristics:

1. **Wider use of automated attack tools:** The Exploitation-as-a-Service business model will become more mature, and attackers will be able to launch advanced cyberattacks without specialist skills.
2. **AI-assisted vulnerability discovery:** Attackers use AI models to analyze open-source code, and vulnerability discovery efficiency is expected to increase 3-5 times.
3. **Adversarial machine learning attacks:** Attackers use adversarial machine learning techniques to generate attack code that bypasses detection, which makes traditional defenses ineffective.
4. **AI-generated phishing content:** Attackers use AI to generate more realistic and more targeted phishing emails and phishing websites, which increases the attack success rate.

5. **AI-driven attack path optimization:** Attackers use AI technology to analyze target systems and optimize attack paths, which increases attack efficiency and success rate.

For defense, enterprises should deploy an AI security protection system, including products and services such as Large Model Guard and large model security assessment services, to build security protection that covers the full AI lifecycle. Enterprises should also strengthen employee security awareness training to guard against AI-generated phishing attacks; apply secure development practices to improve the security design and implementation of AI applications; and strengthen vulnerability management to remediate AI-related vulnerabilities promptly.

## 2. Quantum Computing Threats Will Begin to Appear

As quantum computing technology develops, quantum computing threats will begin to appear in 2026. The risk that Shor's algorithm breaks mainstream public-key encryption algorithms such as RSA and ECC is increasing, and SIM cards, VPNs, and digital certificate systems face the risk of failure. IBM expects that 40 logical qubits will be needed in 2026-2027 to run specific algorithms, which will put traditional encryption algorithms at risk of failure.

From a technology trend perspective, quantum computing threats in 2026 will have the following characteristics:

1. **Pilot use of post-quantum algorithms:** Highly sensitive sectors such as finance and government will speed up pilot use of post-quantum algorithms (such as CRYSTALS-Kyber).
2. **Need to migrate traditional encryption algorithms:** Enterprises will need to migrate from traditional encryption algorithms to post-quantum algorithms, especially for the adaptation and migration of resource-constrained devices.
3. **Use of quantum key distribution (QKD) technology:** Quantum key distribution technology will be piloted in sectors such as finance and energy to improve communication security.
4. **Hybrid attacks that combine quantum and classical computing:** Attackers will use hybrid attack methods that combine quantum computing and classical computing to increase attack efficiency and success rate.
5. **Development of quantum security standards:** International standards organizations will speed up the development of quantum security standards to give enterprises migration guidance.

For defense, enterprises should pay attention to the need to migrate to post-quantum algorithms and plan encryption algorithm upgrade strategies in advance; strengthen research on and use of quantum key distribution technology; follow developments in quantum computing and adjust security strategies promptly; apply data encryption and backup so that business can recover quickly after a quantum attack; and strengthen employee security awareness training to guard against security risks related to quantum computing.

## 3. Cloud-Native Vulnerability Risk Will Continue to Rise

As cloud-native technology is widely adopted, cloud-native vulnerability risk will continue to rise in 2026. Kubernetes misconfigurations and container escape incidents are expected to increase by 50%, putting 41% of container orchestration clusters worldwide at risk. The complexity and dynamic nature of cloud-native environments give attackers more opportunities, and vulnerability exploitation will become more covert and complex.

From a technology trend perspective, cloud-native vulnerabilities in 2026 will have the following characteristics:

1. **Sharp increase in container escape vulnerabilities:** Container escape vulnerabilities will become the main threat in cloud-native environments. Attackers will use these vulnerabilities to break container isolation and get control of the host.
2. **Exploitation of service mesh vulnerabilities:** Service mesh vulnerabilities will become a new threat in cloud-native environments. Attackers will use these vulnerabilities to interfere with service discovery and communication.
3. **Serverless function vulnerabilities:** Serverless function vulnerabilities will become a new threat in cloud-native environments. Attackers will use these vulnerabilities to execute arbitrary code.
4. **Cloud-native supply chain attacks:** The open-source nature of cloud-native components makes supply chain attacks easier, and attackers will use these vulnerabilities to contaminate cloud-native environments.
5. **Cloud-native security protection systems:** Enterprises will build cloud-native security protection systems, including container security, service mesh security, and serverless function security.

For defense, enterprises should strengthen security assessments of cloud-native components, set up a supplier allowlist, and regularly review the security of third-party code; apply secure development practices to improve the security design and implementation of cloud-native applications; strengthen vulnerability management to remediate cloud-native vulnerabilities promptly; deploy a multi-layer defense system, including network-layer protection, endpoint protection, and data protection; and strengthen employee security awareness training to guard against security risks in cloud-native environments.

## 4. Supply Chain Attacks Will Become the Preferred Path for APT Groups

As software supply chains become more complex and global, supply chain attacks will become the preferred path for APT groups in 2026. Nearly 90% of critical foundational open-source software has never publicly disclosed a vulnerability. When such vulnerabilities are found, their impact is very large and they are difficult to eliminate. Attackers will contaminate supply chain links such as open-source components and development tools to introduce vulnerabilities into target systems.

From a technology trend perspective, supply chain attacks in 2026 will have the following characteristics:

1. **Exploitation of open-source component vulnerabilities:** Attackers will exploit vulnerabilities in open-source components, especially vulnerabilities that were never publicly disclosed, to carry out supply chain attacks.
2. **Contamination of development tools:** Attackers will contaminate development tools, integrated development environments, and similar tools to introduce malicious code into target systems.
3. **Exploitation of third-party service vulnerabilities:** Attackers will exploit vulnerabilities in third-party services, especially widely used cloud services and SaaS applications.
4. **Attacks on software update mechanisms:** Attackers will exploit vulnerabilities in software update mechanisms to introduce malicious code into target systems through update channels.
5. **SBOM transparency governance:** Enterprises will implement SBOM (Software Bill of Materials) transparency governance to increase software supply chain visibility.

For defense, enterprises should set up a supplier allowlist and regularly review the security of third-party code; apply secure development practices to improve software security design and implementation; strengthen vulnerability management to remediate supply chain vulnerabilities promptly; deploy a multi-layer defense system, including network-layer protection, endpoint protection, and data protection; and strengthen employee security awareness training to guard against supply chain attacks.

## 5. Vulnerabilities in AI Models Will Become a New Attack Surface

As AI technology is widely adopted, vulnerabilities in AI models themselves will become a new attack surface in 2026, including new vulnerability types such as prompt injection, model weight leakage, and adversarial examples. Attackers can exploit these vulnerabilities to steal model weights or training data, or to plant backdoors.

From a technology trend perspective, AI model vulnerabilities in 2026 will have the following characteristics:

1. **Prompt injection attacks:** Attackers will use prompt injection attacks to bypass model safety mechanisms, get internal model information, or perform malicious operations.
2. **Model weight leakage:** Attackers will exploit model weight leakage vulnerabilities to steal model parameters and copy or change model behavior.
3. **Adversarial example attacks:** Attackers will use adversarial example attacks to make AI models produce incorrect output, which affects business decisions.
4. **Model supply chain attacks:** Attackers will exploit vulnerabilities in supply chain links such as model training data and preprocessing pipelines to contaminate AI models.
5. **AI security protection systems:** Enterprises will build security protection systems that cover the full AI lifecycle, with security detection and protection capabilities across all dimensions, including the model runtime environment, the security of the large model itself, data security, content security, component security, and AI agent security.

For defense, enterprises should deploy AI security protection products such as Large Model Guard and large model security assessment services; apply secure development practices to improve the security design and implementation of AI models; strengthen vulnerability management to remediate AI-related vulnerabilities promptly; deploy a multi-layer defense system, including network-layer protection, endpoint protection, and data protection; and strengthen employee security awareness training to guard against AI model vulnerabilities.

---

# Chapter 5: Vulnerability Handling Recommendations

- **Build a comprehensive vulnerability management system:** Enterprises should use advanced vulnerability scanning tools and patch management systems and perform regular security assessments.
- **Establish Continuous Threat Exposure Management (CTEM):** We recommend that enterprises plan and implement a continuous threat exposure management program that moves traditional periodic vulnerability management to a continuous, proactive, risk-driven model. Use automated tools to continuously assess asset exposure, analyze risk from the attacker's point of view, set up closed-loop management of remediation priorities, and include CTEM in existing vulnerability management processes, to move from passive remediation to dynamic risk management.
- **Strengthen vulnerability governance capability:** Deploy automated vulnerability scanning and remediation tools to shorten remediation time. Remediate high-severity vulnerabilities first, and strengthen isolation and protection of critical business systems.
- **Respond to emerging threats:** Deploy quantum-resistant algorithms and gradually upgrade existing encryption protocols. Perform continuous security audits of cloud-native architectures and IoT devices to guard against emerging attack surfaces.
- **Strengthen supply chain security:** Perform security assessments of open-source components and third-party service providers to ensure supply chain transparency and security.
- **Improve security awareness and skills:** Run regular cybersecurity training for employees to improve everyone's ability to respond to social engineering and security threats.
- **Adopt zero trust architecture:** Further deploy zero trust security architecture to defend against vulnerability exploitation at every level, from authentication and access control to data protection.
- **Latest risk notifications:** The QiAnXin vulnerability subscription service can help you filter the truly valuable information out of the massive volume of vulnerability information on the internet and receive timely vulnerability intelligence relevant to your organization.

---

# Chapter 6: Conclusion

The core characteristic of the 2025 vulnerability landscape is **"technology iteration creates new risks, attack models move toward industrialization, and the defense window keeps shrinking"**. The development of AI and quantum computing gives new means for vulnerability discovery and exploitation, and also pushes defense systems toward intelligent and proactive models. Organizations must move away from the traditional passive patching model and build a full-view defense framework that is **"intelligence-driven, technically protected, closed-loop in management, and continuously adapted"**. Only by focusing on rapid response to high-severity vulnerabilities, supply chain security, and emerging technology risks can they effectively resist complex and changing cyber threats.

---

# Chapter 7: QiAnXin Vulnerability Intelligence Service Subscription

According to big data statistics from the QiAnXin Security Monitoring and Response Center, tens of thousands of vulnerability records are detected each year, with an average of more than a hundred new ones each day. If an enterprise relies on its own security department to handle these vulnerabilities, it must invest considerable resources and cost, and it can easily miss vulnerabilities that seem minor but are very harmful. With the explosive growth of vulnerability information, the traditional "checklist-style" model of vulnerability patching and protection management can no longer meet the needs of deeper digital transformation, and enterprises need reliable external vulnerability intelligence to support and manage secure production. A move from manual to automated vulnerability handling is inevitable, and upgrading an enterprise's security capability and security operations systems requires a more advanced vulnerability intelligence system.

The QiAnXin vulnerability subscription service can help you filter the truly valuable information out of the massive volume of vulnerability information on the internet, receive timely vulnerability intelligence relevant to your organization, and get practical remediation measures with detailed steps. The service gives you real-time, enriched vulnerability information reports, including newly found vulnerabilities, known vulnerabilities, and patch recommendations. You can use the content of the reports to quickly locate and check risks in your own assets, take effective protective measures promptly, and manage enterprise vulnerabilities more efficiently. The QiAnXin vulnerability intelligence service has the following advantages:

### 1. A Comprehensive and Trusted Vulnerability Database

The database contains more than 400,000 vulnerability records since 1999, covering general network product vulnerabilities, industrial control vulnerabilities, Xinchuang (IT application innovation) and government vulnerabilities, connected vehicle vulnerabilities, and other domains. Coverage of open-source vulnerability information reaches 100%, self-researched vulnerability information is more than 20% of the total, and the completeness rate of core information reaches 99%.

### 2. Efficient Vulnerability Intelligence Operations

The analysis team follows established processes and uses professional experience to triage the impact and technical details of vulnerabilities. It filters out the vulnerabilities that really matter, gives focused operations and continuous tracking to critical vulnerabilities, and makes sure that the information is accurate and timely and that handling priorities are reliable.

### 3. Timely Vulnerability Risk Notifications

Critical vulnerability information is triaged, rated, and added to the database within 2 hours, so that users can query it as soon as possible. When a major vulnerability event occurs, the team can quickly and accurately identify, analyze, and locate the vulnerability, notify customers of the risk promptly by email, IM, API, and other channels, and give reliable mitigations and remediation plans.

### 4. In-Depth Analysis and Verification of Technical Details

For vulnerabilities with a very large impact and a very high threat level, the service provides exclusive in-depth analysis reports. These reports analyze and technically verify the vulnerability, disclose its technical details and the methods to reproduce and test it, and, based on the in-depth analysis, give more detailed handling steps and self-check detection plans.

### 5. Flexible API Data Interfaces

For data output, the service provides not only a web interface with filtering by multiple attributes, but also an online data API and offline data packages, so users can integrate the data into their own vulnerability handling processes as needed.

### 6. Customized Vulnerability Emergency Response Service

The service supports push subscriptions by vendor and software name. It can use a local security asset inventory to automatically match affected assets by component version, to give enterprises vulnerability alerts linked to their assets. It also provides answers about customized in-depth vulnerability analysis reports and technical consultation.

**Click to subscribe (hyperlink: https://ti.qianxin.com/portal/subscription)**
