---
title: QAX 2026 Mid-Year Cybersecurity Vulnerability Threat Landscape Report
weight: 1
transition: slide
tags: [nonfiction, security, qax]
---


# 2026 Mid-Year Cybersecurity Vulnerability Threat Landscape Report

> QiAnXin Threat Intelligence Center · July 2026
>
> Source: QiAnXin CERT WeChat official account article "Mid-Year Report | AI Reshapes Attack and Defense: An In-Depth Reading of the 2026 Vulnerability Landscape" (https://mp.weixin.qq.com/s/WKl-Q2RZrjgIZq2Q2fRXWg). This document is a transcription of the report page images embedded in the article. Charts are given as text or tables.

---

## Preface

In the first half of 2026, the global cybersecurity vulnerability landscape entered a new stage of **"deep AI contest"**. As generative AI became common in software development and in security attack and defense, the vulnerability lifecycle was compressed to an extreme degree. According to multi-source intelligence monitoring from QiAnXin CERT, CNVD/CNNVD and others, the number of new vulnerabilities in the first half of 2026 grew explosively, and "high-severity + AI-induced" vulnerabilities increased significantly. The attack surface shifted further toward "cloud-native + smart endpoints", and supply chain attacks became more closely tied to ransomware.

Faced with this fundamental change in the attack-defense landscape, enterprise security must move from the passive "find vulnerability, apply patch" model to a proactive defense-in-depth system that covers the full **monitoring–analysis–response–defense** process. Based on QiAnXin CERT's 2026 vulnerability monitoring data, combined with cross-analysis of multi-source data and in-depth analysis, this report systematically reviews vulnerability trends, the evolution of attack techniques, industry impact and key cases in the first half of 2026, and gives a forward-looking forecast for the second half of the year. Its aim is to examine the new characteristics and trends of vulnerability attack and defense, and to give enterprises a basis for decisions as they build intelligent, proactive defense systems.

---

## Summary

### Key findings on the vulnerability landscape in the first half of 2026

**Total vulnerabilities grew explosively, with marked structural divergence.** In the first half of 2026, 35467 new vulnerabilities were disclosed worldwide, up 51.9% year on year. High and critical vulnerabilities made up 52.1%, a continued record high. Growth was concentrated in the "long tail" of small and mid-sized vendors and open-source projects, while vulnerabilities at leading traditional vendors also grew noticeably compared with last year. At the same time, NVD announced that it would stop analyzing all vulnerabilities, and the common global vulnerability management system faces a systemic challenge.

**The vulnerability threat landscape was deeply restructured, with memory safety and access control risks on the rise.** The share of SQL injection vulnerabilities continued to fall. Seven memory safety classes, such as use-after-free and out-of-bounds read/write, entered the top 20 high-severity CWEs, and the risk of low-level system attacks rose significantly. Three access control classes, such as missing authorization and missing authentication, entered the list together for the first time, and weak permission controls at the application layer became a new focus of attack and defense.

**Exploitation entered the era of hours, and the golden patch window has mostly disappeared.** The average time from public disclosure to weaponization in the wild fell to 1.2 days. More than 60% of high-severity vulnerabilities had public exploit code or confirmed in-the-wild attacks within 24 hours of patch release. A "negative exploitation window" became normal: some vulnerabilities were secretly exploited 7 days before disclosure, and traditional patch response falls far behind the speed of attacks.

**Real-world conversion of CVSS 10.0 vulnerabilities fell, and risk analysis logic is being rebuilt.** In the first half of the year, 585 CVSS 10.0 vulnerabilities were recorded, and only 39 were confirmed as exploited in the wild, a real-world conversion rate of only 6.67%. The fact that "a high score does not mean high risk" became clearer. Vulnerability management that relies only on CVSS scores is inefficient, and threat intelligence has become the core correction factor for setting risk priority.

**AI deeply reshapes the full attack-defense chain, and new attack surfaces emerged in large numbers.** AI-assisted vulnerability discovery increased discovery efficiency exponentially and became the core driver of total growth. AI agents can now complete a full attack chain on their own, at a speed far beyond the limits of human response. At the same time, AI development platforms and large-model services themselves became new entry points for intrusion, and AI-native vulnerabilities form a "shadow risk" that is hard to detect.

### Outlook for vulnerability trends in the second half of 2026

**AI attack and defense enter a deeper contest, and intelligent confrontation escalates on all fronts.** Automated attacks driven by AI agents will account for more than 30% of large-scale attacks, and the risk from AI-native vulnerabilities such as prompt injection and model poisoning will keep growing. Defenders will speed up the rollout of AI-enhanced vulnerability prediction, intelligent detection and automated response, and the contest over AI capability will become the core battlefield for both sides.

**Cloud-native risks spread in clusters, and AI workloads become new attack targets.** Vulnerabilities related to service mesh and Serverless architectures are expected to grow 50% year on year, and the risk of container escape and lateral movement across clusters will increase further. High-value assets such as AI training clusters and Notebook services will become key targets of directed attacks, and the complexity and damage of attacks on cloud-native environments will keep rising.

**IoT and OT boundaries converge deeply, and risk in industrial settings keeps escalating.** Remotely exploitable vulnerabilities in industrial PLC and SCADA systems will be disclosed in large numbers, and ransomware will more often enter industrial production networks through the IoT boundary. AI-driven IoT botnets will infect devices more efficiently, DDoS attack peaks may exceed 40Tbps, and "permanent vulnerabilities" in legacy devices remain a long-term security hazard.

**Supply chain attacks move down into the toolchain, and AI plugins become a new poisoning battlefield.** The number of malicious packages in open-source ecosystems will keep growing fast, and upstream poisoning of development toolchains and CI/CD pipelines will keep increasing. Large-model plugins and AI Agent toolsets become new carriers for supply chain attacks, with greater stealth and damage. Mandatory SBOM adoption will drive an upgrade of supply chain governance.

**The vulnerability governance model changes faster, and proactive operations replace passive response.** Vulnerability prioritization based on threat intelligence (VPR) will become an industry standard, and automated patching and hot-patching will spread faster. Vulnerability prediction will gradually become practical, and governance will shift from repair after the fact to prevention in advance. Zero-trust architecture and vulnerability governance will merge deeply, reducing exploitability by shrinking the architecture's exposure.

---
## Table of contents

- **Chapter 1: 2026 Mid-Year Vulnerability Landscape Analysis**
  - 1. Vulnerability Counts and Trends
  - 2. Vulnerability Type Distribution and Threat Analysis
  - 3. Distribution of Affected Vendors and Industries
  - 4. Chinese Domestic Software Vulnerabilities
  - 5. Share of Key Vulnerabilities
  - 6. Vulnerability Tag Distribution
  - 7. Top 10 Vulnerabilities by Popularity
  - 8. Most Dangerous CWE Types, Mid-2026
  - 9. Timeliness of Vulnerability Remediation
  - 10. CVSS 10.0 Vulnerabilities: Appearance and Reality
- **Chapter 2: Analysis of Major Vulnerability Cases**
  - 1. ShinyHunters Uses an Oracle PeopleSoft Zero-Day to Breach Enterprise Systems
  - 2. AI Attacks Escalate: Hackers Use LLM Agents for Automated Intrusion After the Marimo Vulnerability
  - 3. Beware the Critical NGINX Vulnerability: An RCE Threat Exploited in the Wild Only Days After Disclosure
  - 4. Compromised at Login: cPanel Authentication Bypass Exploited by Threat Groups, File Manager Backdoors Spread
  - 5. APT28 Uses a Microsoft Office Vulnerability in Espionage-Focused Malware Attacks
  - 6. High-Severity Vulnerability in Cisco Unified CM Lets Unauthenticated Attackers Gain Root
- **Chapter 3: Analysis of Key Vulnerability Categories**
  - 1. Exploitation Status and Trends
  - 2. 0-day Vulnerabilities
  - 3. Vulnerabilities Exploited in the Wild
  - 4. APT and Ransomware Vulnerabilities
  - 5. Vulnerabilities in Chinese Domestic Software
  - 6. Key Vulnerabilities in Other Categories
- **Chapter 4: Outlook on Emerging Technology Trends in 2026 Vulnerabilities**
  - 1. Generative AI Deep in Attack and Defense: Intelligent Restructuring of the Full Vulnerability Chain and New Attack Surfaces
  - 2. Clustered Cloud-Native Architecture Risk: Service Mesh and AI Workload Vulnerabilities Enter a High-Incidence Period
  - 3. IoT and OT Boundary Convergence: Vulnerability Weaponization Pushes Deeper into Industrial Settings
  - 4. Software Supply Chain Risk Moves Down: Hidden Vulnerability Transmission in Open-Source Ecosystems and Development Toolchains
  - 5. The Post-Quantum Cryptography Migration Window: Derived Vulnerabilities and Transition Risks During Cryptosystem Change
  - 6. Upgrading the Vulnerability Governance Model: From Passive Response to Intelligent Prediction
- **Chapter 5: Vulnerability Handling Recommendations**
- **Chapter 6: Conclusion**
- **Chapter 7: QiAnXin Vulnerability Intelligence Platform Subscription**

---

# Chapter 1: 2026 Mid-Year Vulnerability Landscape Analysis

## 1. Vulnerability Counts and Trends

In the first half of 2026, the number of vulnerabilities disclosed worldwide showed **unprecedented explosive growth**. From January 1 to June 30, 2026, monitoring data from the QiAnXin Security Monitoring and Response Center (also called QiAnXin CERT) recorded 35467 new vulnerabilities, up 51.9% from the first half of 2025 (23351). High and critical vulnerabilities totaled 18464, or 52.1% of the total, a continued increase from 43.5% in the first half of 2025. **This shows that attackers are moving from "casting a wide net" to "careful, focused work", and directed attacks on critical business systems are more frequent.**

Using QiAnXin CERT's multi-dimensional screening process, 1879 vulnerabilities with high potential threat were manually analyzed. QiAnXin CERT considers 929 vulnerabilities this year worthy of close attention[^1], 82 vulnerabilities met the standard for a security risk advisory[^2], and 74[^3] of them received in-depth reproduction and analysis.

| Metric | Value |
|---|---|
| New vulnerabilities detected by the QiAnXin Security Monitoring and Response Center | 35467 |
| Year-on-year increase from the first half of 2025 | 52.1% (as in the original figure; the body text gives 51.9%) |
| Total high and critical vulnerabilities | 18464 |
| Vulnerabilities worthy of close attention this year | 929 |
| Vulnerabilities that met the security risk advisory standard | 82 |
| Vulnerabilities given in-depth analysis | 74 |

[^1]: QiAnXin vulnerability intelligence page: https://ti.qianxin.com/vulnerability/list
[^2]: Vulnerability risk advisory page: https://ti.qianxin.com/vulnerability/notice-list
[^3]: In-depth vulnerability analysis report page: https://ti.qianxin.com/vulnerability/deep-analysis-report

The number of new vulnerabilities each month in the first half of 2026 is shown in Figure 1-1:

**Figure 1-1 New vulnerability entries per month in the QiAnXin CERT vulnerability database, mid-2026** (unit: count)

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| New vulnerabilities | 5091 | 4761 | 6308 | 5881 | 6889 | 6388 |

By month, March and May were disclosure peaks, averaging about 6500 new vulnerabilities each. This closely matches the timing of concentrated Apache CVE disclosures and the patch releases after the Pwn2Own contest. The monthly trend rose steadily overall; vendor security audits and the spread of automated open-source code scanning tools are the core reasons for the continued increase.

The FIRST "2026 Vulnerability Report" forecasts a median of about 59,000 CVEs in 2026, a realistic scenario of 70,000 to 100,000, and an upper bound of the 90% confidence interval near 118,000. Two main factors drive this growth: **first, the fast expansion of the open-source software ecosystem keeps enlarging the exposed code surface; second, the large-scale use of AI-assisted vulnerability discovery tools has greatly increased discovery efficiency.**

The increase is concentrated in the "long tail" of small and mid-sized vendors and open-source projects, not in the traditional giant vendors. In the same window, Microsoft vulnerability fixes rose from 477 to 538 (+13% year on year), Apple fell from 159 to 152 (-4% year on year), Cisco fell from 36 to 16 (-56% year on year), and Palo Alto fell from 41 to 39 (-5% year on year). **This shows that the structure of vulnerability growth in the first half of 2026 is changing: the attack surface is spreading from a few leading vendors across the whole industry.**

In April 2026, NIST NVD officially announced that it would stop full analysis and keep official analysis only for three categories: vulnerabilities actually exploited by attackers, software used by the government, and critical infrastructure software. The backlog of unprocessed CVEs exceeded 30,000, and all CVEs submitted before March 1, 2026 but not yet analyzed were moved directly to a "not planned" category. **This policy change marks a systemic failure of the "common currency" of global vulnerability management.**

Notably, the FIRST forecasting team stressed a key distinction, **"the difference between rain and a flood"**: although the total number of CVEs rose sharply, the number of vulnerabilities that are actively exploited or credibly exploitable did not grow at the same rate. This means the core challenge for security teams has changed from "finding vulnerabilities" to "validating, coordinating and prioritizing within a flood of vulnerabilities".

## 2. Vulnerability Type Distribution and Threat Analysis

In the first half of 2026, by severity of impact, **remote code execution (RCE), authentication bypass and privilege escalation formed the most dangerous threat combination of 2026, and attackers increasingly chain multiple vulnerabilities into complete attack chains to take full control of target systems.** Code execution vulnerabilities held first place by a wide margin and became attackers' weapon of choice for breaking through defenses. Denial of service and information disclosure remained high, while the surge in logic flaws such as authentication bypass reflects a trend of attacks reaching deeper into the application layer. New vulnerabilities in mid-2026 are classified by threat type in Figure 1-2:

**Figure 1-2 Vulnerability threat type ranking, mid-2026**

| Threat type | Count |
|---|---|
| Code execution | 17038 |
| Information disclosure | 11411 |
| Denial of service | 9946 |
| Authentication bypass | 5291 |
| Privilege escalation | 2816 |
| Security feature bypass | 2198 |
| Command execution | 1413 |

Overall, the 2026 vulnerability threat landscape shows three main characteristics: **"concentration, chaining and speed"**:

- Concentration: code execution, information disclosure and denial of service together account for more than 70%, and attackers' exploitation strategies are highly focused;
- Chaining: a single vulnerability is no longer enough for attackers' goals, and the full chain of authentication bypass → privilege escalation → command execution/code execution has become the standard attack pattern;
- Speed: the window from disclosure to exploitation in the wild has shrunk from "days" to "hours", and the share of zero-day exploitation exceeds 30%.

Enterprises must pay close attention to vulnerability risk in network edge devices, AI infrastructure and open-source components, set up vulnerability response measured in hours, and upgrade vulnerability management from "patching known vulnerabilities" to a proactive security strategy of "defending against unknown threats".

## 3. Distribution of Affected Vendors and Industries

The 35467 new vulnerabilities in mid-2026 are broken down by affected vendor in Figure 1-3:

**Figure 1-3 Share of vulnerabilities by affected vendor**

| Vendor | Share |
|---|---|
| Other | 88.03% |
| Open-source projects | 3.55% |
| Google | 2.43% |
| Linux | 1.55% |
| Adobe | 1.32% |
| Apple | 0.82% |
| Microsoft | 0.79% |
| Mozilla | 0.55% |
| Apache | 0.51% |
| IBM | 0.25% |
| Gitlab | 0.21% |

The vendor distribution in the first half of 2026 shows **a strong "long tail" effect, with open source and ecosystem giants still the core sources of risk.** The ten vendors with the highest share of vulnerabilities are: open-source projects, Google, Linux, Adobe, Apple, Microsoft, Mozilla, Apache, IBM and Gitlab. Although "Other" vendors account for an overwhelming 88.03%, this shows that the security weaknesses of the Internet of Things (IoT), the industrial internet and small and mid-sized software vendors are becoming new points of risk. Among the named leading vendors, open-source projects (3.55%), Google (2.43%), Linux (1.55%) and Adobe (1.32%) rank highest, continuing the pattern of **"base software sets the tone, application software produces high volume"**.

**Open-source component risk stays high:** "Open-source projects" ranks near the top of the chart at 3.55% (second only to "Other"), mainly because modern software development depends deeply on the open-source supply chain. As large AI models (such as PyTorch, TensorFlow) and cloud-native architecture (Kubernetes) were fully deployed in 2026, dependency confusion attacks and poisoning against low-level open-source libraries surged. Enterprises that use open-source code often lack effective SCA (software composition analysis) governance, so legacy vulnerabilities (such as Log4j) pile up with new logic flaws.

**Operating systems and browser engines remain the focus of attack and defense:** The high shares of Linux (1.55%) and Google (2.43%) reflect the fragility of base infrastructure. The Linux Kernel patches memory safety issues quickly, but new technologies such as eBPF enlarge the attack surface, and the growth in vulnerabilities is still clear. Google Chrome and its V8 engine, because of their very high market share, remain hackers' first choice for 0-day discovery; in particular, WebAssembly escape vulnerabilities became more technically complex in the first half of 2026.

**Ongoing risk from application-layer giants:** Adobe (1.32%), Apple (0.82%) and Microsoft (0.79%) are core providers of productivity tools, and their vulnerabilities are mainly in document parsing, media processing and cross-platform sync services. Although these vendors have mature SDL processes, features change very quickly, so business logic flaws and authorization bypasses caused by misconfiguration still occur often.

## 4. Chinese Domestic Software Vulnerabilities

Of the new vulnerabilities in the first half of 2026, 169 had no corresponding CVE ID in NVD and were not included in foreign vulnerability databases; these are Chinese domestic software vulnerabilities, with the share shown in Figure 1-4. In the first half of 2026, Chinese domestic software vulnerabilities made up 0.48% of new vulnerabilities. This change reflects the gradual improvement of secure development at Chinese domestic software vendors, but it also exposes a deeper structural concern: **the "shadow risk" has not disappeared, but persists in a more hidden form.**

**A lower share does not mean lower risk.** Although the share of Chinese domestic software vulnerabilities in 2026 is lower than before, attackers have upgraded their methods at the same time, moving from single-vulnerability exploitation to compound attack chains such as AI-driven automated intrusion, supply chain poisoning and exploitation of flaws in security software itself.

**The attack surface is expanding faster.** Large-scale use of emerging technologies such as AI infrastructure, large-model applications and cloud-native platforms keeps enlarging the exposed attack surface. Security for Chinese domestic software can no longer focus only on traditional software vulnerabilities; it must also cover emerging technology components.

**The "shadow risk" is still serious.** Chinese domestic software vulnerabilities that are not in international vulnerability databases get less awareness and attention, and response and coordination are difficult. As Chinese domestic software is used deeply in critical information infrastructure, the consequences could be severe if APT groups exploit these "shadow vulnerabilities".

**Figure 1-4 Share of new Chinese domestic software vulnerabilities, mid-2026**: Chinese domestic software vulnerabilities 0.476%

In summary, vulnerability governance for Chinese domestic software needs **a secure development process across the full lifecycle and timely vulnerability response.**

## 5. Vulnerability Tag Distribution

> Note: The original report titles this section "5. Vulnerability Tag Distribution", which does not match "5. Share of Key Vulnerabilities" in the table of contents; the content covers the share of key vulnerabilities.

QiAnXin marks as "key vulnerabilities" those that are 0-day, APT-related, exploited in the wild, or have a public exploit/PoC, and that affect widely used software. Technical details or proof-of-concept code for these vulnerabilities are public on the internet, or in-the-wild exploitation has been found, and the affected products are widely deployed. Overall, their threat level is relatively high and they need close attention.

In the first half of 2026, QiAnXin CERT marked 160 key vulnerabilities, 0.45% of new vulnerabilities in 2026; 957 vulnerabilities had a public exploit/PoC, 2.70% of new vulnerabilities in 2026; 102 vulnerabilities were found exploited in the wild, 0.29% of new vulnerabilities in 2026; 54 were 0-day vulnerabilities, 0.15% of new vulnerabilities in 2026; and 7 were APT-related, 0.02% of new vulnerabilities in 2026. The share of each category among new vulnerabilities in mid-2026 is shown in Figure 1-5:

**Figure 1-5 Share of each key vulnerability category among new vulnerabilities for the year**

| Category | Share |
|---|---|
| Public exploit/PoC vulnerabilities | 2.70% |
| Key vulnerabilities | 0.45% |
| Vulnerabilities exploited in the wild | 0.29% |
| 0-day vulnerabilities | 0.15% |
| APT-related vulnerabilities | 0.02% |

## 6. Vulnerability Tag Distribution

To manage the risk from vulnerabilities more effectively, QiAnXin vulnerability intelligence has built a full mechanism to integrate multi-dimensional vulnerability information and label attributes. It uses tags such as "key vulnerability", "exploited in the wild", "public PoC", "impact scale", "Botnet type", "attacker name" and "vulnerability alias" to label attributes such as the deployment count of affected systems, whether technical details are public, whether exploit tools or proof-of-concept code (PoC) exist, whether exploitation in the wild has occurred, and whether known exploit kits or large Botnets have integrated the vulnerability as a way to take control of systems. The tag categories covered are shown in Figure 1-6:

**Figure 1-6 Vulnerability tag word cloud**

- Prominent tags: exploited in the wild (found by QiAnXin), public PoC, CISA KEV, public exploit, verified by QiAnXin CERT, public technical details, key vulnerability, weaponized, 10K-scale, 100K-scale, 1M-scale, 10M-scale, 0-day vulnerability
- Attacker/malware/vulnerability alias tags: Cuba Ransomware, Andariel Group, Andariel, GraphicalProton, Forest Blizzard, Winter Vivern, PLUTONIUM, Buhti, Dirty Frag, LockBit 3.0, Fighting Ursa, Bl00dy, RomCom, BLASTPASS, Peach Sandstorm, ThemeBleed, Copy Fail, XORtigate, APT29, Nokoyawa, Earth Lusca, Storm-0978, UNC3886, Storm-0324, StackRot, PinTheft, UNC2970, Fragnesia, Condi, Bitter (蔓灵花), Squidbleed, UNC4857, FIN11, Cl0p, IceFire, OceanLotus (海莲花), Mirai, Predator, Reptar, SandWorm, APT33, LockBit, TA-505, APT28, SEASPY, Cactus, FIN7, Metasploit, Lazarus, Evil_MinIO, Sidecopy, IZ1H9, GoTitan, WHIRLPOOL, Looney-Tunables, PixelSmash, TA422, Kinsing, Mint Sandstorm, h2miner, UAC-0057, Triangulation, Terrapin, Magniber, Akira, SUBMARINE, Pegasus, Leviathan, Migraine, UNC4841, DreamBus, Fancy Bear, Void Rabisu, CorePlague, Zenbleed, Mythic, CL0P, Cerber, LocalPotato, HelloKitty, C3RB3R, TellYouThePass, DirtyNIB, FROZENLAKE, Citrix Bleed, AndoryuBot

The tag system helps enterprises quickly find "high-risk, high-impact" vulnerabilities. For example, for a vulnerability tagged "exploited in the wild + 10M-scale + APT-related", enterprises must complete emergency handling within 24 hours.

## 7. Top 10 Vulnerabilities by Popularity

Based on QiAnXin CERT's full vulnerability monitoring data, the top 10 vulnerabilities by public attention in the first half of 2026 are:

| Rank | Vulnerability name | Vulnerability ID | Severity | Remediation |
|---|---|---|---|---|
| 1 | NGINX ngx_http_rewrite_module heap buffer overflow vulnerability | CVE-2026-42945 / QVD-2026-26347 | High | The vendor has released a security patch. Update to the latest version promptly: NGINX Open Source 1.31.0, 1.30.1, NGINX Plus R32 P6, R36 P4. Other derived components (Instance Manager, WAF, Ingress Controller, etc.): upgrade to a fixed version, or migrate to a base NGINX version that includes the fix. |
| 2 | Apache Tomcat remote code execution vulnerability | CVE-2026-34486 / QVD-2026-19493 | High | The vendor has released a security patch. Update to the latest version promptly: Apache Tomcat >= 11.0.21, Apache Tomcat >= 10.1.54, Apache Tomcat >= 9.0.117 |
| 3 | Linux Kernel Dirty Frag local privilege escalation vulnerability | CVE-2026-43500 / QVD-2026-24699 | High | As a mitigation, remove the modules that contain these vulnerabilities and clear the page cache. |
| 4 | Windows Netlogon zero-click remote code execution vulnerability | CVE-2026-41089 / QVD-2026-26145 | High | Install the patch |
| 5 | Linux Kernel Copy Fail local privilege escalation vulnerability | CVE-2026-31431 / QVD-2026-21755 | High | The vendor has released a patch. Upgrade to the following secure version for your kernel: Linux Kernel 6.18.22, 6.19.12, 7.0 or later; older kernels: apply the official commit |
| 6 | Linux Kernel PinTheft local privilege escalation vulnerability | CVE-2026-43494 / QVD-2026-27616 | High | An updated version is now available. Upgrade the Linux kernel to a version that includes the fix as soon as possible; if the business does not need RDS, unload and disable the RDS module. |
| 7 | Linux Kernel ptrace local privilege escalation vulnerability | CVE-2026-46333 / QVD-2026-26977 | High | Linus Torvalds submitted fix commit 31e62c2ebbfdc3fe3dbdf5e02c92a9dc67087a3a on May 14, 2026. Users should upgrade the kernel to a version that includes this patch as soon as possible. |
| 8 | Fortinet FortiSandbox missing authorization vulnerability (CVE-2026-26083); Fortinet FortiAuthenticator access control error vulnerability (CVE-2026-44277) | CVE-2026-26083 / CVE-2026-44277 | High | Upgrade FortiSandbox/FortiAuthenticator to the corresponding patched version as soon as possible, and monitor authentication logs and API call logs in real time. |
| 9 | Linux Kernel Fragnesia local privilege escalation vulnerability | CVE-2026-46300 / QVD-2026-26599 | High | Update the system to a kernel version released on or after May 13, 2026, and make sure it includes the relevant fix. |
| 10 | Redis Lua script remote code execution vulnerability | CVE-2026-23631 / QVD-2026-24102 | High | The vendor has released a security patch. Update to the latest version promptly: Redis 7.2.\* >= 7.2.14, Redis 7.4.\* >= 7.4.9, Redis 8.2.\* >= 8.2.6, Redis 8.4.\* >= 8.4.3, Redis 8.6.\* >= 8.6.3 |

Among the top 10 vulnerabilities by popularity in mid-2026, the most popular is the **NGINX ngx_http_rewrite_module heap buffer overflow vulnerability (CVE-2026-42945)**. When certain rewrite directives are processed, an internal flag is mismanaged, so the allocated heap buffer length does not match the length actually written, which causes a heap buffer overflow. An unauthenticated attacker can trigger the vulnerability with a crafted HTTP request and crash the Worker process, and in certain environments can also achieve remote code execution. The vulnerability affects most NGINX versions from 0.6.27 to 1.30.0 and has existed in the codebase for 18 years. Because of its wide impact, affected users should upgrade to a fixed version. After the upgrade, restart NGINX so that the Worker processes load the fixed binary.

## 8. Most Dangerous CWE Types, Mid-2026

CWE (Common Weakness Enumeration) is the common language of software security and precisely describes the "lesions" at the code, design and architecture levels. If a CVE is a specific symptom, a CWE is the root cause of the disease. To get an accurate picture of cybersecurity in the first half of 2026, QiAnXin CERT used the latest monitoring data to trace and statistically analyze 18464 high and critical vulnerabilities. The ranking of the most dangerous CWEs in mid-2026 is shown in Figure 1-7.

Compared with 2025, the CWE ranking in the first half of 2026 shows three significant changes:

**Change 1: Memory safety vulnerabilities rose across the board.** In the 2025 report, SQL injection (CWE-89) was first with 3270 vulnerabilities. In the first half of 2026, use-after-free (CWE-416) rose to second with 858 vulnerabilities, behind only SQL injection with 1116. Memory safety classes such as out-of-bounds write (CWE-787, 445), out-of-bounds read (CWE-125, 338), stack overflow (CWE-121, 324), out-of-bounds read/write (CWE-119, 268) and heap buffer overflow (CWE-122, 268) entered the list together, taking 7 of the top 20 places. This reflects a systematic shift of attacker attention from traditional web application vulnerabilities to system-level memory corruption vulnerabilities.

**Change 2: Injection vulnerabilities stay first, but their share fell.** SQL injection (CWE-89) stays first with 1116 vulnerabilities, continuing many years at the top. But its share of all vulnerabilities fell sharply from 15.43% in 2025. XSS (CWE-79) is third with 669, a significant drop from 1396 when it was second in 2025.

**Change 3: Access control vulnerabilities entered the list together for the first time.** Missing authorization (CWE-862, 415), improper access control (CWE-284, 351) and missing authentication for critical function (CWE-306, 287), three access control classes, entered the top 20 together for the first time. This shows that weak points in authentication and permission management are becoming a growing target for attackers.

**Figure 1-7 Most dangerous CWE ranking, mid-2026** (in figure order; the figure shows no values, and counts in parentheses come from the body text)

1. SQL injection (CWE-89) — 1116
2. Use-after-free (CWE-416) — 858
3. Cross-site scripting (CWE-79) — 669
4. Improper limitation of a pathname (CWE-22)
5. OS command injection (CWE-78)
6. Improper neutralization (CWE-74)
7. Out-of-bounds write (CWE-787) — 445
8. Missing authorization (CWE-862) — 415
9. PHP remote file inclusion (CWE-98)
10. Deserialization of untrusted data (CWE-502)
11. Code injection (CWE-94)
12. Server-side request forgery (CWE-352)
13. Improper access control (CWE-284) — 351
14. Out-of-bounds read (CWE-125) — 338
15. Improper input validation (CWE-20)
16. Stack overflow (CWE-121) — 324
17. Missing authentication for critical function (CWE-306) — 287
18. Out-of-bounds read/write (CWE-119) — 268
19. Heap buffer overflow (CWE-122) — 268
20. Unrestricted file upload (CWE-434)

Give priority to protection against the CWE types above in development and procurement; prioritize memory safety improvements for critical systems written in C/C++; strengthen security audits of authentication and permission management; and watch for security risks introduced by AI-generated code and the supply chain. Only by systematically addressing these fundamental software weaknesses can security risk in the second half of 2026 be effectively reduced.

## 9. Timeliness of Vulnerability Remediation

Looking at remediation timeliness in the first half of 2026, cyber attack and defense has entered an "hours-level" response stage. Although the overall mean time to remediate (MTTR) shortened slightly to 36.4 days (about 8% shorter than in 2025), **the exploitation window is shrinking far faster than remediation speeds up.** In the first half of 2026, more than 60% of high-severity vulnerabilities had public exploit code (PoC/exploit) or confirmed exploitation in the wild within 24 hours of the official patch release. This reflects a significant increase in attack automation, and the "golden remediation time" left for defenders has mostly disappeared.

### 1. Wider gaps in vendor remediation efficiency: open-source components and browser vendors face extreme challenges

On vendor remediation efficiency, Microsoft still responds very fast. In the June 2026 Patch Tuesday, it fixed 46 important vulnerabilities in products such as the Windows graphics component and Remote Desktop client, with an average remediation cycle of about 6.8 days, showing a mature SDL process.

**However, open-source components and browser vendors are under great pressure.**

Google Chrome: For the V8 engine out-of-bounds read/write vulnerability disclosed on June 9, 2026 (CVE-2026-11645), Google released a fix quickly after confirming exploitation in the wild, but attackers exploited it faster than the patch was distributed.

Linux Kernel: As core infrastructure, the Linux kernel showed several serious problems in the first half. Examples are the net/sched act_pedit local privilege escalation vulnerability fixed on June 17 (CVE-2026-46331) and the Squid heap buffer out-of-bounds read vulnerability fixed on June 24 (CVE-2026-47729). The community responded quickly (average remediation time about 8.2 days), but because of the very large deployment base, actual remediation coverage across the internet rises slowly.

### 2. Remediation priority: from "risk-driven" to "exploitation-intelligence-driven"

On remediation priority, "exploited in the wild" has become the single core metric that decides priority.

- Vulnerabilities exploited in the wild and 0-day vulnerabilities: highest priority, with average remediation time shortened to **3.5 days**. For example, for the Joomla Content Editor unauthenticated remote code execution vulnerability disclosed on June 24 (CVE-2026-48907), after exploitation in the wild was detected and a PoC became public, QiAnXin CERT quickly reproduced it and issued a warning, forcing administrators to complete emergency mitigation within hours or risk server compromise.
- High-severity vulnerabilities: average remediation time of **11.2 days**. Examples are the Microsoft Exchange Server server-side request forgery vulnerability (CVE-2026-45504) and the Gogs remote code execution vulnerability (CVE-2026-52813), both fixed on June 25. Although not yet widely exploited in the wild, they were listed as urgent fixes by major enterprises because the PoC is public and they are easy to reproduce.
- Medium and low-severity vulnerabilities: the remediation cycle stretches to **more than 25 days**, and enterprises tend to handle them in batches on monthly patch days.

### 3. Remediation coverage and real-world validation

On remediation coverage, coverage for critical infrastructure rose to 88.2%, but the actual mitigation rate for vulnerabilities exploited in the wild is only **71.5%**, a clear **"patch lag"**.

Notably, among new vulnerabilities in mid-2026, QiAnXin CERT collected 1000 key vulnerabilities that it detected, recorded and rated through first-hand source monitoring before NVD (the US National Vulnerability Database) and CNNVD (China National Vulnerability Database of Information Security) included them. QiAnXin CERT was faster than NVD for about 80% of them. This time gap has very high strategic value in cyber attack and defense, and it fully shows strong first-hand source monitoring capability. The share of vulnerabilities recorded and rated faster than NVD is shown in Figure 1-8:

**Figure 1-8 Share of vulnerabilities recorded and rated faster than NVD**: faster than NVD 80%; remainder 20%

Timely vulnerability discovery is critical in cybersecurity. It directly affects the data security, business continuity and reputation of organizations and individuals. The earlier a vulnerability is found, the smaller the window attackers have to exploit it. Timely discovery reduces attackers' opportunities. Once an asset is confirmed to have a relevant vulnerability, the organization can act quickly, such as patching, updating systems or applying temporary mitigations, to stop potential attacks. Timely remediation reduces the damage from data breaches, service outages and other security incidents, and so lowers the related financial cost and reputational loss.

## 10. CVSS 10.0 Vulnerabilities: Appearance and Reality

The Common Vulnerability Scoring System (CVSS) is a widely adopted industry standard for assessing severity, and its maximum score of 10.0 always represents the highest theoretical risk: extreme damage to confidentiality, integrity and availability, with a very low barrier to exploitation. However, as defenses evolve and attackers adjust their strategies, the "scissors gap" between theoretical scores and the real battlefield became even more pronounced in the first half of 2026.

According to the latest mid-2026 monitoring data, QiAnXin CERT recorded 35467 vulnerabilities, of which 585 had a CVSS v3.x/v4.0 score of 10.0, about 1.65% of all vulnerabilities for the year. However, further threat intelligence monitoring and analysis shows that of these 585 theoretically "most dangerous" vulnerabilities, only 39 were confirmed as exploited in the wild in real network environments. **The real-world threat conversion rate of CVSS 10.0 vulnerabilities has fallen to 6.67%** (as shown in Figure 1-9). This figure not only continues last year's downward trend, but also further shows the industry reality that "a high score does not mean high risk". Most maximum-score vulnerabilities stay at the theoretical or PoC (proof-of-concept) stage and do not turn into real damage.

**Figure 1-9 Real-world threat conversion rate of CVSS 10.0 vulnerabilities, mid-2026**: exploited in the wild 6.67%

**1. A CVSS score is an "apparent risk indicator", not a "real-world decider":**
The 2026 data (6.67% conversion rate) strongly shows that a CVSS 10.0 score should be treated as a strong warning signal, not an absolute order to act.

**2. In-the-wild exploitation intelligence is the "key correction factor" in risk analysis:**
Data shows that more than 93% of CVSS 10.0 vulnerabilities were "dormant" in the first half of 2026. This requires enterprises to use threat intelligence as a core basis for decisions in vulnerability management.

**3. Vulnerability management must deepen "risk-based vulnerability management (RBVM)":**
Given the low conversion rate in 2026, enterprises should further upgrade vulnerability management processes and shift completely from "score-driven" to "business-risk-driven".

---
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

In mid-2026, the real-world threat conversion rate of CVSS 10.0 vulnerabilities was only 6.67%. This stark figure reminds us: **do not let vendor scores lead you by the nose.** Real security is not about how many 10.0 vulnerabilities you patched, but about whether you precisely blocked the 6.67% of attacks that are actually happening, and built enough buffer for the remaining 93.33% of potential risk. Enterprises should build a dynamic risk assessment model that combines CVSS, threat intelligence, asset value and attack cost, to make vulnerability management cheaper and more effective.

---

# Chapter 2: Analysis of Major Vulnerability Cases

This chapter reviews the high-risk vulnerabilities linked to the most significant cybersecurity incidents of mid-2026. Threat actors have already used these vulnerabilities in cyberattacks, and exploit code for some of them is public on the internet. The threat level is very high, so these vulnerabilities need close attention and priority patching. Prioritizing vulnerability handling based on threat intelligence makes threat elimination much more efficient.

## 1. ShinyHunters Exploits Oracle PeopleSoft 0-Day to Breach Enterprise Systems

### Incident description

The ShinyHunters extortion group exploited an unpatched vulnerability in Oracle PeopleSoft to breach enterprise systems, steal data, and demand payment in exchange for keeping the data private. Universities were hit especially hard. Google's Mandiant attributed the activity to the group it tracks as UNC6240 and dated it to between May 27 and June 9.

The vulnerability is in the "Update Environment Management" component, which is the underlying component of the Environment Management Hub (PSEMHUB). Oracle stated that PeopleTools versions 8.61 and 8.62 are affected, and that earlier, unsupported versions may also be vulnerable. The vulnerability requires no login or user interaction; network access over HTTP is enough to take control of the server. The vulnerability is in the "Update Environment Management" component, which is the underlying component of the Environment Management Hub (PSEMHUB).

### Related vulnerabilities

**1. Oracle PeopleSoft Enterprise PeopleTools Remote Code Execution Vulnerability (CVE-2026-35273)**

| Item | Details |
|---|---|
| Affected versions | Oracle PeopleSoft Enterprise PeopleTools 8.61; Oracle PeopleSoft Enterprise PeopleTools 8.62 |
| Exposure scale | Millions |
| Impact | An attacker can exploit this vulnerability with crafted malicious requests to trigger remote code execution and fully take over the PeopleSoft Enterprise PeopleTools system, then deploy WebShells, steal sensitive enterprise data, move laterally to other internal systems, and cause service disruption. |
| Remediation | An updated version is available. Affected users should immediately apply the security patch Oracle released on June 10, 2026. |

## 2. AI Attacks Escalate: Hackers Use LLM Agents to Automate Post-Exploitation After a Marimo Vulnerability

### Incident description

Researchers found that an unidentified threat actor used a large language model (LLM) agent to gain initial access and carry out post-compromise operations after exploiting a recently disclosed vulnerability to attack publicly accessible Marimo instances. Sysdig stated: "The bastion phase exfiltrated the schema and full contents of an internal PostgreSQL database in under two minutes."

This vulnerability is under active exploitation. Threat actors used it to perform manual reconnaissance against honeypot systems and attempted to steal sensitive data. The latest activity that Sysdig recorded follows the same pattern; the main difference is that this attack used an LLM agent to drive post-exploitation activity. According to the cloud security company, the incident was recorded on May 10, 2026. The attacker collected credentials from the environment, then used the obtained AWS access keys to make API calls to AWS Secrets Manager and retrieve SSH private keys.

### Related vulnerabilities

**1. Marimo Pre-Authentication Remote Code Execution Vulnerability (CVE-2026-39987)**

| Item | Details |
|---|---|
| Affected versions | Marimo < 0.23.0 |
| Exposure scale | Tens of thousands |
| Impact | An attacker can connect to the /terminal/ws endpoint without any authentication, obtain a full PTY shell, and execute arbitrary system commands, which can lead to full system compromise. |
| Remediation | Upgrade to Marimo 0.23.0 or later to fix this security vulnerability. |

## 3. Critical NGINX Vulnerability: RCE Threat Exploited in the Wild Only Days After Disclosure

### Incident description

According to VulnCheck, a newly disclosed security vulnerability that affects NGINX Plus and NGINX Open Source was exploited maliciously a few days after public disclosure. Successful exploitation lets an unauthenticated attacker crash worker processes or execute remote code with crafted HTTP requests. Note, however, that code execution is possible only on devices where Address Space Layout Randomization (ASLR), a security measure that prevents memory-based attacks, is disabled. Security researcher Kevin Beaumont said: "The vulnerability relies on a specific NGINX configuration, which an attacker needs to know or discover to exploit it. In addition, to achieve remote code execution (RCE), ASLR must also be disabled on the target server."

VulnCheck's latest detections show that attackers have begun to exploit the vulnerability, with attack attempts detected against its honeypot network. The nature and final goals of the attack activity are not yet clear. Users should install the latest fixes from F5 to protect their networks from active threats.

### Related vulnerabilities

**1. NGINX ngx_http_rewrite_module Heap Buffer Overflow Vulnerability (CVE-2026-42945)**

| Item | Details |
|---|---|
| Affected versions | 1.0.0 <= NGINX Open Source <= 1.30.0; 0.6.27 <= NGINX Open Source <= 0.9.7; R32 <= NGINX Plus < R32 P6; R36 <= NGINX Plus < R36 P4; 2.16.0 <= NGINX Instance Manager <= 2.21.1; 5.9.0 <= F5 WAF for NGINX <= 5.12.1; 4.9.0 <= NGINX App Protect WAF <= 4.16.0; 5.1.0 <= NGINX App Protect WAF <= 5.8.0; F5 DoS for NGINX 4.8.0; 4.3.0 <= NGINX App Protect DoS <= 4.7.0; 1.3.0 <= NGINX Gateway Fabric <= 1.6.2; 2.0.0 <= NGINX Gateway Fabric <= 2.5.1; 3.5.0 <= NGINX Ingress Controller <= 3.7.2; 4.0.0 <= NGINX Ingress Controller <= 4.0.1; 5.0.0 <= NGINX Ingress Controller <= 5.4.1 |
| Exposure scale | Tens of thousands |
| Impact | An unauthenticated attacker can trigger the vulnerability by sending crafted HTTP requests, which crashes Worker processes and, in specific environments, can also achieve remote code execution. |
| Remediation | The vendor has released security patches. Update to the latest version promptly: NGINX Open Source 1.\* >= 1.31.0; NGINX Open Source 1.\* >= 1.30.1; NGINX Plus R32 >= R32 P6; NGINX Plus R36 >= R36 P4; Other derived components (Instance Manager, WAF, Ingress Controller, etc.): upgrade to a fixed version, or migrate to a base NGINX version that contains the fix.; Restart NGINX after the upgrade so that Worker processes load the fixed binary. |

## 4. Compromised on Login: Threat Group Exploits cPanel Authentication Bypass, Spreads File Manager Backdoor

### Incident description

A threat actor named Mr_Rot13 is alleged to have exploited a recently disclosed critical cPanel vulnerability to deploy a backdoor code-named Filemanager in compromised environments. The attack exploited CVE-2026-41940, a vulnerability that affects cPanel and WebHost Manager (WHM). It can lead to authentication bypass and allow remote attackers to obtain the highest level of control over the control panel.

There are signs that the threat actor behind this attack has operated covertly for years. This assessment is based on the fact that the command-and-control (C2) domain embedded in the JavaScript code was already used by a PHP-based backdoor ("helper.php") that was uploaded to VirusTotal in April 2022.

**1. cPanel&WHM Authentication Bypass Vulnerability (CVE-2026-41940)**

| Item | Details |
|---|---|
| Affected versions | cPanel&WHM 11.86.\* < 11.86.0.41; cPanel&WHM 11.110.\* < 11.110.0.97; cPanel&WHM 11.118.\* < 11.118.0.63; cPanel&WHM 11.126.\* < 11.126.0.54; cPanel&WHM 11.130.\* < 11.130.0.18; cPanel&WHM 11.132.\* < 11.132.0.29; cPanel&WHM 11.134.\* < 11.134.0.20; cPanel&WHM 11.136.\* < 11.136.0.5; WP Squared 11.136.\* < 11.136.1.7 |
| Exposure scale | Millions |
| Impact | The attacker injects CRLF characters into the password field of a Basic authentication header and uses a session cookie that lacks the ob (object) part to avoid password encoding, which writes malicious key-value pairs into the raw session file. The attacker then triggers the token_denied flow, which makes the system re-parse the file and promote injected records such as hasroot=1 and user=root into the JSON cache. This bypasses password verification and grants administrator privileges. |
| Remediation | The vendor has released security patches. Update to the latest version promptly: cPanel&WHM 11.86.\* >= 11.86.0.41; cPanel&WHM 11.110.\* >= 11.110.0.97; cPanel&WHM 11.118.\* >= 11.118.0.63; cPanel&WHM 11.126.\* >= 11.126.0.54; cPanel&WHM 11.130.\* >= 11.130.0.18; cPanel&WHM 11.132.\* >= 11.132.0.29; cPanel&WHM 11.134.\* >= 11.134.0.20; cPanel&WHM 11.136.\* >= 11.136.0.5; WP Squared 11.136.\* >= 11.136.1.7 |

## 5. APT28 Exploits Microsoft Office Vulnerability in Espionage-Focused Malware Attacks

### Incident description

The Russia-linked, state-sponsored threat group APT28 (also known as UAC-0001) is alleged to have exploited a newly disclosed security vulnerability in Microsoft Office in attacks that are part of an operation code-named "Operation Neusploit". Security researchers Sudeep Singh and Roy Tay said the attack chain uses malicious RTF files to exploit the vulnerability and deliver two different versions of a dropper: one drops an Outlook email stealer named MiniDoor, and the other, called PixyNetLoader, deploys a COVENANT Grunt implant.

The vulnerability is CVE-2026-21509 (CVSS score: 7.8), a security feature bypass vulnerability in Microsoft Office. An unauthorized attacker can trigger it by sending a specially crafted Office file.

### Related vulnerabilities

**1. Microsoft Office Security Feature Bypass Vulnerability (CVE-2026-21509)**

| Item | Details |
|---|---|
| Affected versions | Microsoft Office 2016; Microsoft Office 2019; Microsoft Office LTSC 2021; Microsoft Office LTSC 2024; Microsoft 365 Apps for Enterprise |
| Exposure scale | Tens of millions |
| Impact | An attacker can exploit this vulnerability to bypass security features in Microsoft Office, which can further lead to security incidents such as information disclosure, data tampering, or denial of service. |
| Remediation | Apply the security patch released by Microsoft as soon as possible to fix this security feature bypass vulnerability. |

## 6. High-Risk Vulnerability in Cisco Unified CM Lets Unauthenticated Attackers Gain Root

### Incident description

On June 3, Cisco released security updates for CVE-2026-20230 and warned that exploitation could give attackers root privileges on the device. Cisco warned: "A vulnerability in Cisco Unified Communications Manager (Unified CM) and Cisco Unified Communications Manager Session Management Edition (Unified CM SME) could allow an unauthenticated, remote attacker to conduct a server-side request forgery (SSRF) attack through an affected device."

The vulnerability is a server-side request forgery. Unified CM and its Session Management Edition do not correctly validate certain HTTP requests, so a crafted request can trick the server into writing arbitrary files on the underlying operating system. These files give the attacker a foothold. Cisco said attackers can use these files to escalate privileges to root, the highest privilege on the system. Researchers found that an unauthenticated attacker can abuse how the Webdialer component handles user-supplied URLs to force the application to write arbitrary files to the operating system through a file:// URI.

### Related vulnerabilities

**1. Cisco Unified Communications Manager Remote Code Execution Vulnerability (CVE-2026-20230)**

| Item | Details |
|---|---|
| Affected versions | Cisco Unified CM/Unified CM SME 14 < 14SU6; Cisco Unified CM/Unified CM SME 15 < 15SU5 (Sep 2026) |
| Exposure scale | Hundreds of thousands |
| Impact | By controlling file paths and contents, an attacker can exploit this vulnerability to write a WebShell or malicious configuration file, achieve remote code execution, escalate to root privileges, and finally take full control of the target device. |
| Remediation | Cisco Unified CM/Unified CM SME 14 >= 14SU6; Cisco Unified CM/Unified CM SME 15 >= 15SU5 (Sep 2026), or install the temporary COP patch |

---

# Chapter 3: Analysis of Key Vulnerability Categories

## 1. Vulnerability Exploitation and Trends

In the first half of 2026, **the vulnerability exploitation landscape evolved faster, building on the industrialization and compounding trends of 2025, and the deep involvement of AI technology moved the contest between attack and defense into a new phase.** Global vulnerability disclosures showed unprecedented "flood-peak" growth. The mid-year forecast that FIRST published in June 2026 projects about 66000 CVE disclosures for all of 2026, approaching the 70000 mark for the first time. However, the surge in total volume did not increase real exploitable risk proportionally: the number of actually exploitable vulnerabilities, filtered by the CISA KEV catalog or EPSS score (>10%), did not rise significantly. This distinction between "rain and flood" is the core logic for understanding the exploitation landscape in the first half of 2026.

In terms of attacker behavior, compound attack chains are still the main intrusion method, but attack chains are now built much faster and are much more complex. Attackers are no longer content with a single breakthrough; they chain multiple vulnerabilities to achieve a complete **"initial access → privilege escalation → persistent control"** attack path. The most typical case in the first half of 2026 is the attack on the Cisco Catalyst SD-WAN Manager series of vulnerabilities: the attacker chained three vulnerabilities, CVE-2026-20127 (CVSS 10.0, authentication bypass), CVE-2026-20182 (alternative entry point), and CVE-2026-20245 (privilege escalation), to build an attack chain that can fully control SD-WAN infrastructure. Notably, the attacker code-named UAT-8616 began to exploit CVE-2026-20127 as early as 2023 and stayed hidden inside victim organizations for up to three years without detection. This compound attack pattern of "long-term persistence + multi-point breakthrough" shows the continued evolution of advanced threat actors' attack methods.

In terms of exploitation techniques, the first half of 2026 showed the following new characteristics:

**AI-driven vulnerability discovery and exploitation are accelerating:** AI-assisted vulnerability research tools have fundamentally changed the speed and scale of vulnerability discovery. Mozilla CNA's CVE disclosures in Q1 2026 increased by 164% year over year, directly attributed to automated testing of the Firefox engine with AI-assisted tools. As AI is applied to vulnerability research, the frequency of cyberattacks will go from "once every few years" to "several times a year". More alarming, finding high-value vulnerabilities used to take months or even years and may now be compressed to "minutes". The World Economic Forum's Global Cybersecurity Outlook 2026 shows that 94% of respondents consider AI the most important driver of change in cybersecurity in the coming year, and 87% believe AI-related vulnerability risk is rising.

**Supply chain attacks continue to intensify:** In the first half of 2026, supply chain attacks went from a theoretical risk to a real threat. The Notepad++ supply chain incident (CVE-2025-15556) was attributed to the state-sponsored threat actor Lotus Blossom; the Aqua Security Trivy embedded malicious code vulnerability (CVE-2026-33634) was also a supply chain attack. CISA has started to use the KEV catalog as leverage, pressuring software makers through the Secure by Design initiative to eliminate entire classes of vulnerabilities at the design level.

**Edge devices and VPNs are the hardest-hit attack entry points:** Enterprise network edge technology continues to be a key target for state-sponsored and advanced attackers. In the first half of 2026, the Check Point VPN 0-day (CVE-2026-50751, CVSS 9.3) was exploited by the Qilin ransomware, letting attackers bypass VPN authentication without credentials and establish remote access connections. Multiple 0-day vulnerabilities exploited in the wild were confirmed in Cisco SD-WAN Manager in the first half of 2026. In addition, CISA added edge device vulnerabilities such as Ubiquiti UniFi OS and Lantronix EDS5000 to the KEV catalog and warned that attackers are actively exploiting these devices for intrusions.

**AI systems and open-source platforms are emerging attack targets:** Security researchers are putting more effort into vulnerability research on AI platforms and open-source code repositories. In May 2026, attackers exploited CVE-2026-39987 to gain initial access, then moved laterally through cloud credential theft and SSH private key retrieval. The Gogs remote code execution vulnerability (CVE-2026-52813, CVSS 9.4) lets authenticated users execute arbitrary code through malicious branch name injection. This trend shows that exploitation of AI systems and open-source tools is moving from theory to practice.

In terms of exploitation targets, attackers further expanded their key targets in the first half of 2026:

- Critical infrastructure: energy, transportation, government, and similar sectors remain key targets for APT groups and ransomware. The Iranian hacker group Ababil of Minab (in fact a front for Iranian intelligence) used AI to optimize destructive scripts and attacked critical systems such as global transportation and GPS. Two ministry-level agencies in Vietnam suffered serious data breaches that affected millions of users.
- Network edge devices: SD-WAN, VPN, firewall, and other network edge devices became the preferred attack entry points. Vulnerabilities in products such as Cisco SD-WAN Manager, Check Point VPN, and Fortinet FortiSandbox were widely exploited in the first half of 2026.
- Operating systems and browsers: the Windows operating system and the Chrome browser remain the product areas with the most concentrated exploitation. Google fixed at least four Chrome 0-day vulnerabilities exploited in the wild in the first half of 2026. In February 2026, Apple fixed CVE-2026-20700, a memory corruption vulnerability in the dyld dynamic linker that was actively exploited in the wild.
- AI platforms and open-source software: LLM inference frameworks, automated workflow platforms (such as n8n), and open-source code hosting platforms (such as Gogs) are becoming new targets of attacker interest.

The industrialization of vulnerability exploitation deepened further in the first half of 2026. Attackers use a dual-track strategy of "vulnerability stockpiling and immediate exploitation": on one side, they use AI-assisted tools to speed up the discovery and weaponization of 0-day vulnerabilities; on the other, they use the time window between CVE disclosure and patch deployment to launch "zero-day raids". When Cisco SD-WAN Manager's CVE-2026-20245 was disclosed, no official patch was available, so enterprises and government agencies worldwide that deploy Cisco Catalyst SD-WAN faced an "exposure window" of unpredictable length. Ransomware groups also accelerated the industrialization of exploitation: the Qilin ransomware began to exploit CVE-2026-50751 before Check Point disclosed the vulnerability, and the Interlock ransomware group weaponized a vulnerability as a 0-day 36 days before Cisco officially released a patch.

The following section analyzes exploitation over the last 6 years with data from KEV and the QiAnXin CERT vulnerability database, and forecasts the vulnerability landscape for the second half of 2026.

The overall landscape in 2026 is: **existing risk fluctuates at a high level, and ransomware attacks are noticeably more "precise".** The global cybersecurity threat situation has not eased despite stronger governance; instead it shows a new pattern of **"slight growth in total volume, divergence in structure"**. According to the KEV (Known Exploited Vulnerabilities) catalog and QiAnXin CERT monitoring data, **exploitation in the first half of 2026 continued the industrialization trend of 2025, but attack methods focused more on "single-point breakthroughs" against high-value targets.**

Figure 3-1 shows exploitation in the KEV catalog over the last six years. Although total disclosures fell after the historical peak of 555 in 2022, the data for the first half of 2026 (145 in only half a year, with 16 used by ransomware) suggests that the full-year total may rebound slightly. This shows that although agencies such as CISA strongly push patching through BODs (Binding Operational Directives) and have reduced part of the historical backlog of risk, new high-risk vulnerabilities are still found faster than they are fixed. In particular, the absolute number of vulnerabilities used by ransomware groups (orange line) fell sharply from 125 in 2022 to 16, but this does not mean the threat is weaker. Instead, attackers have moved to a **"fewer but better"** strategy, using high-success-rate vulnerabilities only against weakly defended critical nodes to evade detection and maximize profit.

**Figure 3-1 Exploitation in the KEV Catalog over the Last Six Years**

| Year | KEV vulnerabilities disclosed per year | Ransomware-exploited vulnerabilities disclosed per year |
|---|---|---|
| 2021 | 311 | 76 |
| 2022 | 555 | 125 |
| 2023 | 187 | 43 |
| 2024 | 186 | 42 |
| 2025 | 245 | 25 |
| H1 2026 | 145 | 16 |

Figure 3-2, the vendor ranking in the KEV catalog for the first half of 2026, shows how current exploitation targets are distributed: **Microsoft dominates the list, and Ivanti and Fortinet are the fast-growing "dark horses".** Microsoft holds first place with 377 exploited vulnerabilities in total, with growth of 102 over the last three years, which shows that its very large user base keeps it the attackers' preferred stepping stone. Apple (93) and Cisco (93) follow closely and form the second tier.

Notably, the red line in the chart (growth rate) shows new risk trends:

**Ivanti's explosive growth:** Ivanti has the steepest growth curve, with a very high growth rate over three years. This relates directly to the frequent high-risk remote code execution (RCE) vulnerabilities found in recent years in products such as Connect Secure and Policy Secure, which made it a major hazard for enterprise perimeter protection in the first half of 2026.

**Continued pressure on Fortinet:** Fortinet not only reached 26 in total but also shows strong growth. As a core vendor of network edge devices, the increase in exploitation of its firewall products means attackers are trying to break through at the network perimeter.

**"Low-frequency, high-impact" risk of infrastructure components:** Although enterprise applications such as Exchange Server and ColdFusion have fewer vulnerabilities in the KEV catalog in absolute terms than operating systems such as Windows, their potential for damage is far greater than ordinary systems. Together with the record number of vulnerabilities fixed in Microsoft's July 2026 Patch Tuesday, this shows that the attack surface of core infrastructure is expanding rapidly. When a remote code execution vulnerability similar to Exchange ProxyLogon is found in such components, attackers can often use them as a "springboard" to break straight through the internal network perimeter and cause supply-chain-level or large-scale data breach incidents in which "one breach brings down the whole network". Their actual risk weight should be rated at the highest level.

**Figure 3-2 Vendor Ranking in the KEV Catalog, H1 2026** (the growth rate is shown as a line with no values labeled in the chart; the values here are approximate readings from the chart)

| Vendor | Total | Growth in last three years | Growth rate (approx.) |
|---|---|---|---|
| Microsoft | 377 | 102 | ~137 |
| Apple | 93 | 23 | ~128 |
| Cisco | 93 | 25 | ~140 |
| Adobe | 79 | 14 | ~88 |
| Google | 72 | 21 | ~153 |
| Oracle | 44 | 11 | ~133 |
| Apache | 39 | 13 | ~167 |
| Ivanti | 35 | 23 | ~333 |
| D-Link | 26 | 12 | ~233 |
| Fortinet | 26 | 15 | ~288 |

Figure 3-3, the product distribution in the KEV catalog for the first half of 2026, clearly shows where the attack surface is concentrated.

**Figure 3-3 Product Distribution in the KEV Catalog, H1 2026** (stacked by 2021, 2022, 2023, 2024, 2025, and H1 2026; no values are labeled in the chart, and total heights are approximate readings from the chart)

| Product | Cumulative total (approx.) |
|---|---|
| Windows | ~174 |
| iOS/iPadOS | ~79 |
| Chromium V8 | ~39 |
| Internet Explorer | ~35 |
| Flash Player | ~33 |
| Kernel | ~29 |
| Office | ~29 |
| Win32k | ~26 |
| Exchange Server | ~17 |
| ColdFusion | ~15 |

**The long war over the Windows ecosystem:** Windows has the tallest bar, and the colors for each year are evenly distributed, which shows that attacks against Windows never stopped from 2021 to 2026. Besides the usual privilege escalation vulnerabilities, new exploitation of the Win32k kernel component decreased after 2022, but attackers still repeatedly use its large backlog of historical vulnerabilities in combined attacks.

**The rise of mobile:** iOS/iPadOS ranks second with a total of about 80, and the share of the 2024-2026 segments increased noticeably. This reflects that, as mobile work becomes common, "zero-click" spyware and surveillance tools that target iPhone and iPad are widespread, and mobile has become the second main battlefield after the PC.

**The browser engine contest:** Exploitation of the Chromium V8 engine stays stable, in line with the market share of Chrome and its derivative browsers (Edge, Brave, etc.). By contrast, the Internet Explorer bar has almost disappeared, which marks the complete end of the IE era. However, although Flash Player is no longer supported, a small number of old vulnerabilities are still used in targeted attacks against legacy systems and need attention.

**Risk of infrastructure components:** Enterprise applications such as Exchange Server and ColdFusion have fewer vulnerabilities in total than operating systems, but when a vulnerability is found (such as the ProxyLogon-class vulnerabilities in Exchange), it often leads to large-scale data breaches.

## 2. 0-Day Vulnerabilities

In cybersecurity, the core of a recognized 0-day vulnerability is "unknownness" and an "unprotected window". This means that the finder of the vulnerability (usually an attacker) has a working exploit before the vendor knows about it and releases a patch.

QiAnXin CERT's inclusion criteria for 0-day vulnerabilities usually require the following conditions:

1. Not fixed by the vendor: this is the most important criterion. As long as the vendor has not released a security patch or update for the vulnerability, it remains in "0-day" status.
2. Actively exploited: the vulnerability is confirmed to be exploited in the wild by attackers in real attacks. If a vulnerability is only found but not exploited, it is usually called a "potential 0-day" or "vulnerability candidate".
3. Independent verification: the existence and exploitability of the vulnerability must be verified and confirmed by at least one security research organization or expert independent of the vendor.
4. High value: usually, vulnerabilities that qualify as "0-day" have high exploitation value, for example leading to serious consequences such as remote code execution (RCE) or elevation of privilege (EoP).

In the first half of 2026, the core characteristics of 0-day vulnerabilities were "AI-accelerated discovery, attack surface shifting to emerging infrastructure, and weaponization time compressed further". QiAnXin CERT monitoring data shows that 54 high-value 0-day vulnerabilities were newly recorded in the first half of 2026, 0.15% of all vulnerabilities in the period, and exploitation in the wild was captured for all of them. This shows that 0-day vulnerabilities have become a core attack weapon of APT groups and advanced threat actors, and their practical exploitation is increasing further.

About 68% of the vulnerabilities have public exploit/PoC code. Nearly one third of the 0-day vulnerabilities exploited in the wild have no public exploit code detected; that code is private and held only by specific APT groups or attack teams. Vendors take about 1-2 weeks on average to fix a vulnerability, so shrinking the 0-day time gap between defenders and attackers is still urgent.

Among the 54 0-day vulnerabilities investigated in the first half of the year, vulnerabilities or vulnerability combinations that allow remote command execution account for 44.4%, close to half. These vulnerabilities usually do the most damage, because attackers can use them to directly take full control of affected systems. The share of 0-day vulnerabilities by effect is shown in Figure 3-4:

**Figure 3-4 Share of 0-Day Vulnerabilities by Effect Type**

| Type | Share |
|---|---|
| Remote command execution vulnerabilities | 44.4% |
| Other vulnerability types | 55.6% |

The remaining 55.6% of 0-day vulnerabilities cover many types, including authentication bypass, privilege escalation, denial of service, information disclosure, and supply chain backdoor implants. Authentication bypass vulnerabilities are often used as the entry point of an attack chain, together with later privilege escalation vulnerabilities, to achieve full system control. Supply chain poisoning 0-days increased significantly in the first half of 2026, with npm packages, VSCode extensions, and commercial software installers all used as attack vectors.

Based on the 54 0-day vulnerabilities found in the first half of 2026, we produced a 0-day distribution chart, shown in Figure 3-5. Operating system and endpoint software vulnerabilities have the highest share, about 42.6%. The Google Chrome browser, the Windows operating system, and Microsoft Office products are still hotspots for 0-day vulnerabilities and are the main targets of watering-hole and spear-phishing attacks.

Enterprise application and management platform 0-days account for about 22.2%, covering ERP systems, endpoint management platforms, IT operations management tools, and similar. Enterprise products such as Ivanti EPMM, Oracle PeopleSoft, and Cisco Unified Communications often have 0-day vulnerabilities and are important entry points for targeted attacks on government and enterprise organizations. Network security devices account for about 20.4%. Perimeter devices such as the Cisco SD-WAN series, Fortinet products, and Palo Alto firewalls continue to suffer 0-day attacks and are key targets for perimeter breakthroughs. In addition, Web and host management 0-days and supply chain and development tool 0-days each account for 7.4%. Supply chain attacks are a new 0-day exploitation direction that needs close attention in the first half of 2026.

**Figure 3-5 Distribution of 0-Day Vulnerabilities, H1 2026** (no values are labeled in the chart; counts are estimated as the share in the text × 54)

| Category | Share | Number of vulnerabilities (approx.) |
|---|---|---|
| Operating systems and endpoint software | 42.6% | 23 |
| Enterprise applications and management platforms | 22.2% | 12 |
| Network security devices | 20.4% | 11 |
| Web and host management | 7.4% | 4 |
| Supply chain and development tools | 7.4% | 4 |

### 1. Google Chrome V8 Out-of-Bounds Read/Write Vulnerability

On April 27, 2026, an anonymous security researcher (identifier 303f06e3) reported this vulnerability through the Google bug bounty program and received a reward of USD 55,000.

On June 8, 2026, Google released Chrome stable update 149.0.7827.102/.103, which fixed the vulnerability and confirmed exploitation in the wild.

On June 9, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) formally added CVE-2026-11645 to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to complete remediation by June 23, 2026.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-11645 | Tens of millions | Code execution, information disclosure | 8.8 | Yes | Public | Public | Detected |

Chrome is a free, fast internet browser developed by Google, designed to give users a stable, secure, and efficient browsing experience. Google Chrome is built on the powerful JavaScript V8 engine to increase browser processing speed. It supports tabbed browsing, and each tab runs in its own independent "sandbox".

The Google Chrome V8 out-of-bounds read/write vulnerability (CVE-2026-11645) is caused by an out-of-bounds read/write issue in the V8 engine. An attacker can trigger the vulnerability through a malicious web page, bypass sandbox protection to achieve remote code execution, and take full control of the user's device.

### 2. Microsoft Defender RoguePlanet Local Privilege Escalation Vulnerability

In early April 2026, security researcher Nightmare-Eclipse (also known as Chaotic Eclipse/Dead Eclipse) began to publicly disclose a series of 0-day vulnerabilities in Microsoft Defender.

On May 20, 2026, Microsoft confirmed that CVE-2026-45498 was exploited in the wild and released an out-of-band security update; on the same day, CISA added the vulnerability to the KEV catalog and required federal agencies to complete remediation by June 3, 2026.

On May 21, 2026, Microsoft released the fixed version, Defender antimalware platform version 4.18.26040.7.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-45498 | Tens of millions | Privilege escalation | 7.8 | Yes | Public | Public | Detected |

Microsoft Defender is the native antimalware protection component that Microsoft builds into the Windows operating system, and it is the main endpoint security tool on the Windows platform. It integrates core capabilities such as virus removal, malware blocking, system behavior monitoring, and file protection, and is widely deployed on personal computers, enterprise office endpoints, and all kinds of Windows servers.

The Microsoft Defender RoguePlanet local privilege escalation vulnerability (QVD-2026-33033) is caused by a race condition flaw in Defender's internal processing logic: Defender's file remediation engine does not sufficiently lock file path validation when it performs privileged file operations. An attacker can create an NTFS directory junction point to redirect Defender's SYSTEM-level file writes to a controlled directory and so hijack the execution flow of a privileged process. A local user with standard privileges can exploit the vulnerability by mounting an ISO image and triggering the race condition, which makes Defender execute attacker-controlled code with SYSTEM privileges and finally gives full control of the system. The vulnerability affects fully patched Windows 10 and Windows 11 systems after the June 2026 monthly patch update, and the same flaw also exists in the underlying layer of Windows Server products.

### 3. Microsoft Exchange Server Cross-Site Scripting Vulnerability

On May 12, 2026, Microsoft released a patch update that fixed 137 vulnerabilities.

On May 14, 2026, only 48 hours after the patch release, an anonymous security researcher disclosed the 0-day vulnerability CVE-2026-42897 in Microsoft Exchange Server. Microsoft confirmed that the vulnerability was actively exploited in the wild.

On May 15, 2026, Microsoft released a security advisory confirming that the vulnerability affects on-premises instances of Exchange Server Subscription Edition, 2016, and 2019, and provided temporary mitigations.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-42897 | Hundreds of thousands | Code execution | 8.1 | Yes | Public | Public | Detected |

Microsoft Exchange Server is Microsoft's enterprise email and collaboration server platform. It is widely used by organizations worldwide and provides core functions such as sending and receiving email, calendar management, contact synchronization, task scheduling, and meeting arrangement.

The Microsoft Exchange Server cross-site scripting vulnerability (CVE-2026-42897) is a cross-site scripting issue caused by improper input validation in the Outlook Web Access (OWA) component. An attacker can send a specially crafted malicious email to a target user. When the user opens the email in OWA and specific interaction conditions are met, the malicious JavaScript code that the attacker injected runs in the victim's browser context. After successful exploitation, the attacker can steal session cookies to hijack the session, bypass multi-factor authentication, and take full control of the target mailbox.

### 4. Cisco Catalyst SD-WAN Authentication Bypass Vulnerability

On February 25, 2026, Cisco released a security advisory disclosing the authentication bypass vulnerability CVE-2026-20127 in Cisco Catalyst SD-WAN Controller and Manager. On the same day, CISA issued an alert confirming that attackers had exploited the vulnerability for initial access.

On February 26, 2026, Rapid7 released a Metasploit exploit module for the vulnerability. PoC/exploit code spread quickly after the vulnerability became public.

On March 11, 2026, Rapid7 Labs released a full technical analysis that described the root cause and exploitation method in detail. Cisco has released security updates that fix the vulnerability.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-20127 | Tens of thousands | Authentication bypass | 10.0 | Yes | Public | Public | Detected |

Cisco Catalyst SD-WAN is Cisco's enterprise software-defined wide area network solution, designed to simplify branch network deployment through centralized management and automation. The system provides intelligent path selection, application-aware routing, secure connectivity, and zero-touch deployment, helping enterprises optimize network traffic management and orchestrate security policies centrally. Catalyst SD-WAN Controller makes decisions for the network control plane, and Manager provides a centralized management and monitoring interface; together they are the core control components of the SD-WAN architecture.

The Cisco Catalyst SD-WAN authentication bypass vulnerability (CVE-2026-20127) is caused by an implementation error in the peer authentication logic. An unauthenticated attacker can exploit it by sending crafted requests to an affected system to bypass the authentication mechanism and gain high-privileged non-root access, then access the NETCONF interface and arbitrarily tamper with the configuration of the SD-WAN network fabric, seriously damaging network integrity and availability.

### 5. Apple dyld Dynamic Linker Memory Corruption Vulnerability

On February 12, 2026, Apple released an emergency security update that fixed CVE-2026-20700, a memory corruption vulnerability in the dyld dynamic linker. The vulnerability was found and reported by Google's Threat Analysis Group (TAG).

Apple confirmed that the vulnerability was used in an "extremely sophisticated attack" against specific targets, suspected to be linked to state-level cyber espionage or commercial spyware. The vulnerability affects all versions before iOS 26.0, which means it has existed for nearly two decades, since iOS 1.0.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-20700 | Tens of millions | Code execution | 10.0 | Yes | Public | Public | Detected |

dyld (the dynamic link editor) is one of the most important low-level components of Apple's operating systems. It handles dynamic library loading, symbol resolution, memory mapping, and security checks at program startup, and every application must go through it to run.

The Apple dyld dynamic linker memory corruption vulnerability (CVE-2026-20700) is caused by memory corruption in dyld, the dynamic link editor of Apple's operating systems. An attacker with memory write capability can exploit this vulnerability to execute arbitrary code on affected devices. The vulnerability affects Apple's full range of operating systems, including iOS, iPadOS, macOS, tvOS, watchOS, and visionOS. Apple fixed the memory corruption issue with improved state management.

## 3. Vulnerabilities Exploited in the Wild

Several QiAnXin security products can detect in-the-wild exploitation of vulnerabilities across all domains. With the global monitoring view of the Threat Intelligence Center, they capture attack activity by APT groups, cybercrime gangs, and ransomware in real time and give an accurate picture of in-the-wild exploitation. In the first half of 2026, QiAnXin monitoring recorded the following core data:

| Metric | Value |
|---|---|
| 1. Vulnerabilities seen actually exploited | 900+ |
| 2. Exploitation attempts exceeded | 230 million |
| 3. Attacking IP addresses captured (approx.) | 420,000 |

Of these 900+ actually exploited vulnerabilities, 102 were newly disclosed in 2026. They cover a wide range of operating systems and applications. The top ten vendors are Microsoft, Cisco, Chinese domestic software, Apple, Google, open source projects, Ivanti, SolarWinds, Adobe, and Fortinet.

Figure 3-6 shows the vendor ranking by number of vulnerabilities exploited in the wild in the first half of 2026:

**Figure 3-6 Vendor ranking of vulnerabilities exploited in the wild, H1 2026** (the figure has no data labels; the values below are approximate readings from the chart)

| Vendor | Vulnerabilities exploited in the wild (approx.) |
|---|---|
| Microsoft | ~26–27 |
| Cisco | ~10–11 |
| Chinese domestic software | ~7–8 |
| Apple | ~6–7 |
| Open source projects | ~5–6 |
| Google | ~5–6 |
| Ivanti | ~4–5 |
| SolarWinds | ~3–4 |
| Fortinet | ~2–3 |
| Adobe | ~2–3 |

Vulnerability risk is becoming even more concentrated, which exposes three key security tensions that have grown worse:

**Leading vendors dominate the vulnerability ecosystem, and AI infrastructure is a new hotspot:** Windows and mainstream browsers remain the most heavily attacked targets. At the same time, vulnerabilities in new infrastructure such as AI gateways and LLM proxy platforms are growing fast. Attackers prefer to weaponize "high-return, wide-coverage" targets first.

**Open source software acts as a "vulnerability amplifier", and AI toolchain risk is out of control:** Open source software is used more and more in enterprise digital and AI transformation, but security auditing has not kept pace. Vulnerabilities in open source AI development frameworks and agent middleware are growing markedly and give attackers an efficient way in for mass intrusion.

**Security products become "attack springboards", and the security paradox deepens:** The number of exploited vulnerabilities in products from security vendors such as Fortinet, Ivanti, and Palo Alto stays high. Attackers break straight through the perimeter defenses that security devices build, which worsens the paradox that security spending itself becomes a risk entry point.

Further analysis of these actually exploited vulnerabilities gives the following conclusions: remote vulnerabilities account for 83.1% and local vulnerabilities for only 16.9%. This ratio continues the trend of prior years. Most in-the-wild vulnerabilities are remote, because they cause more harm, have a lower bar for exploitation, and suit large-scale scanning and mass attacks. Figure 3-7 shows the threat type breakdown of vulnerabilities exploited in the wild:

**Figure 3-7 Remote/local distribution of vulnerabilities exploited in the wild**: remote 83.1%; local 16.9%

Among vulnerabilities known to be exploited in the first half of 2026, vulnerabilities or vulnerability chains that allow remote command execution account for 47.2%. RCE vulnerabilities remain dominant. Attackers prefer vulnerabilities that give direct control of the target system. These have a relatively low bar for exploitation and cause severe harm, and they are often used for large-scale ransomware, botnet building, and cryptominer implants.

Privilege escalation vulnerabilities are a key link in the attack chain. Most are local, and they account for 14.5%. After gaining initial access, attackers often use privilege escalation vulnerabilities for persistence and lateral movement. These vulnerabilities occur mostly in operating system kernels, drivers, and virtualization environments, and are a common escalation method in APT attacks and advanced ransomware.

Data leakage vulnerabilities are the main channel for information gathering and account for 13.8%. Attackers use them to steal credentials, configuration data, source code, and business data that support later attacks. As data value keeps rising, the payoff from attacks on these vulnerabilities keeps growing.

Other types account for 24.5%. Authentication bypass, logic errors, and similar vulnerabilities do not execute code directly, but they can bypass security protections and set up the conditions for RCE or data leakage. They are often combined into a full attack chain. Figure 3-8 shows the distribution of threat types for vulnerabilities exploited in the wild:

**Figure 3-8 Threat type distribution of vulnerabilities exploited in the wild** (percentages taken from the text)

| Type | Share |
|---|---|
| Remote command execution | 47.2% |
| Privilege escalation | 14.5% |
| Data leakage | 13.8% |
| Other types | 24.5% |

For vulnerabilities known to be exploited in 2026, **the average gap between public disclosure and first detected in-the-wild exploitation has shrunk to 2.4 days, 82.9% shorter than the 14 days of 2025. Attack speed is increasing exponentially.** 31.2% of high-severity vulnerabilities were exploited on the day of release. This shows that attackers have built fully automated pipelines for vulnerability monitoring, analysis, and weaponization, and that the use of AI large models has greatly shortened exploit development cycles.

More than 90% of vulnerabilities were exploited within 7 days, after which exploitation slows markedly. Organizations need to shorten the "patch-to-deploy" window further and cut the golden window for emergency response from 72 hours to 48 hours. For newly disclosed high-severity vulnerabilities, organizations must complete patch deployment or temporary mitigation (port restrictions, WAF rules, virtual patching) within 2 days, to avoid the passive position of being "compromised as soon as it is disclosed". Figure 3-9 shows the average time to exploitation for vulnerabilities exploited in the wild:

**Figure 3-9 Time distribution of newly exploited in-the-wild vulnerabilities, H1 2026**

| Time from disclosure to exploitation | 0-1 days | 2-3 days | 4-7 days | 8-14 days | 15-30 days | Over 30 days |
|---|---|---|---|---|---|---|
| Number of vulnerabilities | 28 | 32 | 20 | 6 | 2 | 1 |

**The exploitation window is extremely short, and same-day attacks are now the norm.** The distribution shows that "immediate exploitation" (0-2 days) after disclosure has the largest share. Attackers now respond to new vulnerabilities within hours, and "attack on disclosure" is a defining feature of the first half of 2026.

**High-severity vulnerabilities are the core attack targets.** Among vulnerabilities exploited in the wild in the first half of 2026, high-severity remote command execution and authentication bypass vulnerabilities account for more than 60%. These have high attack value and fast returns, so attackers put resources into exploit tools for them first.

**Very few vulnerabilities see long-delayed exploitation.** Very few are exploited after 30 days. This shows that attackers prefer "quick and simple" large-scale attacks; only a small number of high-value 0-day vulnerabilities are held in reserve for targeted APT attacks.

Analysis of some important and typical newly exploited vulnerabilities follows:

### 1. CrushFTP Authentication Bypass Vulnerability

> Note: The original report titles this subsection "CrushFTP Authentication Bypass Vulnerability", but the table and text describe the Windows Netlogon vulnerability (CVE-2026-41089).

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-41089 | Tens of millions | Code execution | 9.8 | Yes | Public | Public | Detected |

The Windows Netlogon Remote Protocol (MS-NRPC) is the core RPC mechanism for user and service authentication in Windows domain environments. The service runs on all Active Directory domain controllers and handles cross-domain trust operations and network authentication requests.

On May 12, 2026, Microsoft released a security update in Patch Tuesday that fixed CVE-2026-41089. The vulnerability is a stack-based buffer overflow (CWE-121) in how the Netlogon service handles certain network requests. A remote unauthenticated attacker can send a crafted Netlogon RPC request to a domain controller to trigger the stack overflow and execute arbitrary code on the target system with SYSTEM privileges. It is a zero-click vulnerability that needs no user interaction, no credentials, and no local access.

On June 1, 2026, the Centre for Cybersecurity Belgium (CCB) issued an urgent advisory that confirmed CVE-2026-41089 is being actively exploited in attacks against Windows domain controllers. After attackers use the vulnerability to gain SYSTEM-level privileges, they can extract the NTDS.dit credential database, create domain admin accounts, and control Group Policy, and so take over the whole Active Directory domain.

### 2. Palo Alto Networks PAN-OS Buffer Overflow Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-0300 | Hundreds of thousands | Code execution | 9.8 | No | Not public | Not public | Detected |

Palo Alto Networks PAN-OS is the proprietary operating system that Palo Alto Networks develops for its PA-Series physical firewalls and VM-Series virtual firewalls. It provides next-generation firewall protection, user identification, traffic control, threat prevention, and security policy management.

On May 6, 2026, Palo Alto Networks issued an urgent security advisory that disclosed CVE-2026-0300. The vulnerability is an out-of-bounds write (CWE-787)/buffer overflow in how the PAN-OS User-ID Authentication Portal (Captive Portal) service handles certain packets. A remote unauthenticated attacker can send crafted network packets to the User-ID Authentication Portal service of a target firewall to trigger a buffer overflow and execute arbitrary code on the device with root privileges.

Palo Alto Networks confirmed that it has seen limited in-the-wild attack activity, in which attackers target User-ID Authentication Portals exposed to the internet or to untrusted IP addresses. On May 6, 2026, the US Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-0300 to its Known Exploited Vulnerabilities (KEV) catalog and required relevant agencies to remediate by the deadline.

### 3. Adobe Acrobat Reader Remote Code Execution Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-34621 | Tens of thousands | Code execution | 8.6 | Yes | Public | Public | Detected |

Adobe Acrobat Reader is a leading global PDF reading, editing, and interaction application, widely used for document reading, editing, signing, and collaborative work.

On April 11, 2026, Adobe issued urgent security bulletin APSB26-43 (Priority 1, the highest urgency level) to fix CVE-2026-34621. The vulnerability is an improperly controlled modification of object prototype attributes (prototype pollution, CWE-1321) in the Adobe Acrobat Reader JavaScript engine. An attacker can craft a PDF file with malicious JavaScript and, when a victim opens it, execute arbitrary code in the context of the current user.

Security researcher Haifei Li found evidence of in-the-wild exploitation through the EXPMON platform and confirmed that the vulnerability had been exploited since November 2025, with attacks lasting more than 4 months. The malicious PDF files contain content about Russian gas supply disruptions and emergency response. When opened, they fingerprint the system, collect the operating system, product version, language settings, and similar data, and exfiltrate the data through an RSS feed to an attacker-controlled C2 server.

### 4. Google Chrome Dawn Use-After-Free Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-5281 | Tens of millions | Code execution | 8.8 | No | Not public | Not public | Detected |

Google Chrome is one of the most widely used browsers in the world. Dawn is the cross-platform implementation of the WebGPU API in the Chromium open source project and gives the browser high-performance GPU-accelerated graphics rendering.

On March 31, 2026, Google broke its usual two-week update cycle and released an emergency security patch in Chrome 146.0.7680.177/178 to fix CVE-2026-5281. The vulnerability is a use-after-free (Use-After-Free, CWE-416) memory safety vulnerability in the Dawn component. During WebGPU operations, some GPU resources can still be referenced through dangling pointers after they are freed. An attacker can use crafted WebGPU calls to trigger access to freed memory and finally achieve arbitrary code execution.

Google confirmed that the vulnerability is exploited in the wild. It is the 4th publicly confirmed in-the-wild Chrome zero-day of 2026, and the first in-the-wild zero-day that targets Dawn, the core WebGPU component. On April 1, 2026, CISA quickly added it to the Known Exploited Vulnerabilities (KEV) catalog and required Federal Civilian Executive Branch agencies to remediate by April 15, 2026.

### 5. Fortinet Multiple Products Authentication Bypass Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-59287 | Tens of millions | Code execution | 9.8 | Yes | Public | Public | Detected |

Fortinet FortiOS is a security operating system from the US company Fortinet for the FortiGate network security platform. It provides firewall, antivirus, IPSec/SSL VPN, web content filtering, anti-spam, and other security functions. FortiAnalyzer is a security analytics and log management platform, FortiManager is a centralized security management platform, and FortiProxy is a secure web gateway product.

On January 27, 2026, Fortinet disclosed CVE-2026-24858. The vulnerability is an authentication bypass (CWE-288) in FortiCloud SSO authentication, caused by improper access control in the FortiCloud SSO authentication path. An attacker with a FortiCloud account and a registered device can log in to devices registered to other accounts when the target device has FortiCloud SSO authentication enabled, without the target device's credentials. Fortinet confirmed in-the-wild exploitation. Attackers used two malicious FortiCloud accounts (cloud-noc@mail.io and cloud-init@mail.io) for unauthorized access, created local admin accounts on victim devices (such as "audit", "backup", "itadmin", "secadmin", "support", "svcadmin", "system") for persistence, downloaded device configurations, and changed VPN configurations to give the new accounts access. On January 26, 2026, Fortinet globally disabled FortiCloud SSO login on the server side to prevent further exploitation, and on January 27 it re-enabled the login with restrictions for vulnerable versions.

On January 27, 2026, CISA added the vulnerability to the KEV catalog and required federal agencies to remediate by January 30, 2026.

> Note: The table in the original report gives CVE-2025-59287, while the text describes CVE-2026-24858. Both are transcribed as in the original.

### 6. SmarterMail Authentication Bypass Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-4572 | Tens of thousands | Authentication bypass | 9.8 | Yes | Public | Public | Detected |

SmarterMail is an enterprise mail server for Windows developed by SmarterTools. It provides full email, calendar, contacts, task management, and instant messaging, and supports SMTP, POP3, IMAP, CalDAV, and CardDAV.

On January 15, 2026, SmarterTools released the Build 9511 patch to fix the vulnerability. The system administrator password reset API endpoint (/api/v1/auth/force-reset-password) does no identity check. The ForceResetPassword function blindly trusts the IsSysAdmin parameter that the user submits and does not validate the OldPassword field, so a system administrator account password can be changed with only the user-supplied Username and NewPassword.

On January 20, 2026, the vulnerability entered active in-the-wild exploitation. WatchTowr Labs disclosed that an attacker who knows only the administrator username of the target server can craft an HTTP request to reset the system administrator password directly, then log in to the admin console and use the Volume Mount Command feature to execute operating system commands, finally achieving remote code execution with SYSTEM privileges. QiAnXin CERT has seen large-scale scanning and attacks worldwide, with about 39923 related at-risk assets and 19564 related IP addresses globally.

### 7. Microsoft Defender Improper Link Resolution Vulnerability & Microsoft Defender Denial of Service Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-41091 | Tens of millions | Privilege escalation | 7.8 | Yes | Public | Public | Detected |
| CVE-2026-45498 | Tens of millions | Denial of service | 4.0 | Yes | Public | Public | Detected |

Microsoft Defender is the Windows endpoint security platform built into Windows by Microsoft. It includes the Antimalware Platform and the Malware Protection Engine and gives Windows endpoints real-time threat protection.

On May 20, 2026, Microsoft disclosed and fixed two Defender vulnerabilities. CVE-2026-41091 is an improper link resolution vulnerability (Link Following, CWE-59) in Microsoft Defender, caused by improper link resolution before file access. An authorized local attacker can use it to escalate privileges to SYSTEM. CVE-2026-45498 is a denial of service vulnerability (CWE-400) in the Microsoft Defender Antimalware Platform. An attacker can use it to crash the Defender service or make it unavailable, which creates a blind spot in security controls on the endpoint.

Microsoft confirmed that both vulnerabilities are exploited in the wild. Security researcher Chaotic Eclipse (also known as Nightmare-Eclipse) published a PoC exploit tool named UnDefend. Attackers can chain these vulnerabilities to disable endpoint protection and prepare for later malware deployment or ransomware spread. On May 20, 2026, CISA added both CVEs to the KEV catalog and required federal agencies to remediate by June 3, 2026.

### 8. Splunk Enterprise Unauthorized File Operation Vulnerability

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-20253 | Tens of thousands | Authentication bypass | 9.8 | Yes | Public | Public | Detected |

Splunk Enterprise is an enterprise data platform from Splunk for searching, monitoring, and analyzing machine-generated data at scale. It ingests logs, metrics, and event data from servers, applications, network devices, and security tools across an organization's IT environment and indexes them for near-real-time queries. It is core infrastructure for the security operations center (SOC) and a de facto SIEM (security information and event management) platform.

On June 10, 2026, Splunk issued security advisory SVD-2026-0603, which disclosed CVE-2026-20253. A remote unauthenticated attacker can send crafted POST requests to these endpoints and use the backupFile parameter to control the file path, which calls the PostgreSQL lo_export function to create or truncate arbitrary files on the Splunk host file system. WatchTowr Labs researchers further chained this file operation primitive into pre-authentication remote code execution (RCE): by controlling file writes to the Splunk scripts directory or configuration paths, they finally executed arbitrary commands with Splunk user privileges.

On June 12, 2026, WatchTowr Labs published a detailed technical analysis and full PoC exploit code. On June 18, 2026, Splunk updated its advisory to confirm that PSIRT had found limited evidence of in-the-wild exploitation. On the same day, the US Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-20253 to its Known Exploited Vulnerabilities (KEV) catalog and, under directive BOD 26-04, required Federal Civilian Executive Branch agencies to remediate within 3 days (by June 21, 2026). This is the first Splunk vulnerability in the CISA KEV catalog, which reflects its severity and urgency.

The CrowdSec network published detection rules on June 15, 2026, and captured its first exploitation attempt on June 17. It now tracks about 20 malicious IP addresses that exploit the vulnerability. Resecurity confirmed that, after exploiting the vulnerability, attackers can access, tamper with, or delete security data, expose stored credentials, and move laterally to other internal systems. Because Splunk is central as a SIEM platform, its compromise creates a catastrophic blind spot in security monitoring: attackers can suppress alerts, delete evidence of intrusion, and hide their activity across the whole environment.

## 4. Vulnerabilities in APT and Ransomware Attacks

In the first half of 2026, the cybersecurity threat landscape showed marked technical upgrades and shifts in attack patterns. **APT attacks and ransomware attacks both show strong AI adoption, routine use of supply chains, and targeting of Xinchuang (IT application innovation) platforms**, and vulnerabilities have become even more central as attack entry points.

### 1. APT (Advanced Persistent Threat) Attack Incidents

In the first half of 2026, global APT attacks showed clear AI weaponization and regional characteristics. Table 3-1 ranks the main active APT groups:

**Table 3-1 Ranking of main active APT groups, H1 2026**

| Rank | APT group | Attribution | Main targets | Share of attack volume |
|---|---|---|---|---|
| 1 | Lazarus | North Korea | Cryptocurrency, critical infrastructure | 22.10% |
| 2 | APT28 | Russia | Government, military, diplomatic bodies | 17.80% |
| 3 | Kimsuky | South Korea | Government, research institutions | 15.20% |
| 4 | OceanLotus | Vietnam | Maritime, government bodies | 10.30% |
| 5 | Poison Cloud Vine (APT-Q-20) | Taiwan Province of China | Research institutions, etc. | 7.20% |

The Lazarus group tops the ranking with a steadily growing number of associated IOCs. Its activity has expanded from traditional cyber espionage to cryptocurrency theft and disruption of critical infrastructure, and its AI-assisted social engineering and vulnerability weaponization capabilities have improved markedly. APT28 attacks against Europe and Ukraine keep increasing, with heavy use of Windows platform vulnerabilities for targeted espionage. Notably, APT attacks against China's domestic Xinchuang platforms keep growing, and groups such as OceanLotus and Poison Cloud Vine continue to target Xinchuang environments in government and research.

**In the first half of 2026, the impact of vulnerabilities on APT attacks showed four major trends:**

**Vulnerability weaponization is much more efficient:** AI large models are widely used for vulnerability discovery and exploit code generation. The weaponization cycle for high-severity vulnerabilities has shrunk from weeks to days or even hours. Cases that use vulnerabilities as the initial attack vector grew 41% year over year and account for 24% of intrusion incidents. The cost of APT attacks keeps falling, and their success rate keeps rising.

**The 0-day vulnerability industry keeps maturing:** The supply capacity of vulnerability black markets and cyber arms dealers keeps growing. More than half of the 0-day attack weapons that target mainstream browsers and operating systems come from commercial vulnerability vendors. This industrial supply model lets APT groups get high-quality vulnerability resources quickly and makes attacks more efficient and stealthy.

**AI and Xinchuang vulnerabilities become new attack entry points:** Vulnerabilities in new infrastructure such as AI gateways, large model platforms, and agent frameworks are fast becoming new APT targets. At the same time, as China's Xinchuang industry deepens, vulnerabilities in Chinese domestic operating systems, databases, and middleware have become a key breakthrough direction for APT attacks.

**Cloud-native and OT vulnerability threats escalate:** Cloud-native flaws such as Kubernetes container escapes and service mesh vulnerabilities keep growing, and container escape attack incidents grew 58% year over year. Vulnerabilities in industrial control systems and IoT devices are used more for physically destructive attacks, and the frequency of large-scale OT protocol scanning keeps climbing. Attacks have extended from cyberspace into the physical world.

### 2. Ransomware Attack Incidents

Table 3-2 ranks the main ransomware groups in the first half of 2026:

**Table 3-2 Ranking of main ransomware groups, H1 2026**

| Rank | Ransomware group | Attack model | Main targets | Technical features |
|---|---|---|---|---|
| 1 | BlackLock | Double extortion | Broad attacks across many industries | Written in Go, AI-assisted attack chain automation |
| 2 | Qilin | RaaS model | Healthcare, education, manufacturing | Written in Golang, ample 0-day vulnerability stockpile |
| 3 | LockBit | RaaS model | Enterprises, government bodies | Mature affiliate system, strong exploitation capability |
| 4 | Akira | Traditional ransomware | Enterprises with weak security | ChaCha20 encryption, mainly exploits VPN vulnerabilities |
| 5 | Interlock | Emerging ransomware | Critical infrastructure | Supply chain attacks, strong persistence |

BlackLock continued its high activity from 2025 and kept leading in attack volume with its double extortion model and AI-assisted automated attack chain. Its cross-platform encryption, written in Go, covers Windows, Linux, VMware ESXi, and other environments, and it can quickly exploit newly disclosed high-severity vulnerabilities for large-scale attacks. The Qilin ransomware gang, with an ample stockpile of 0-day vulnerabilities, launched precise targeted attacks against healthcare, education, and other sectors, with markedly greater destructive power.

In the first half of 2026, the impact of vulnerabilities on ransomware attacks showed five major features:

**Exploitation speed increases further:** The weaponization cycle keeps shrinking, and 31.2% of high-severity vulnerabilities were exploited on the day of release. Automated attack tools and AI code generation let ransomware groups turn new vulnerabilities into attack capability quickly, and attack frequency and coverage keep expanding.

**RCE vulnerabilities remain the core attack entry point:** Remote code execution vulnerabilities account for 54.2% of initial ransomware intrusion vectors and are the most important way for ransomware groups to gain control of systems. RCE vulnerabilities in new infrastructure such as AI gateways and DevOps platforms are fast becoming new ransomware targets.

**Supply chain vulnerabilities widen the spread:** Supply chain attacks have become a core way for ransomware to expand its attack surface. Methods such as poisoning open source components, contaminating development tools, and exploiting third-party service vulnerabilities are widely used to distribute malicious payloads through legitimate channels, which greatly increases the stealth and spread of attacks.

**Security tools themselves become attack vehicles:** Ransomware groups exploit vulnerabilities in security tools such as vulnerability scanners and security operations platforms. Spending on security and compliance becomes an intrusion entry point, and the security paradox extends further to the tool layer.

**Weak passwords and misconfigurations remain basic entry points:** Although attack techniques keep advancing, weak passwords and default configurations are still important ways for ransomware to gain initial access. Brute-force attacks against weak SSH, RDP, and database passwords together account for more than 85% of initial intrusions.

This section summarizes the key vulnerabilities exploited in APT and ransomware attacks in the first half of 2026 and stresses the need for proactive risk prevention and effective incident response.

### 1. Check Point IKEv1 VPN Authentication Bypass Vulnerability (CVE-2026-50751)

On May 7, 2026, Check Point Research confirmed that the earliest signs of in-the-wild exploitation of CVE-2026-50751 appeared.

On June 4, 2026, Check Point started an investigation and confirmed that the vulnerability was being actively exploited.

On June 8, 2026, Check Point released a security advisory and an emergency hotfix (SK185033), and CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog on the same day. The QiAnXin Threat Intelligence Center confirmed that the Qilin ransomware group is actively exploiting the vulnerability to establish VPN sessions and deploy ransomware payloads as "post-exploitation activity". Check Point assesses that the attacker is financially motivated and that its infrastructure is also used to exploit other VPN-related vulnerabilities in Palo Alto, Fortinet, F5, and others.

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-50751 | Hundreds of thousands | Authentication bypass | 9.3 | Yes | Public | Public | Detected |

An authentication bypass vulnerability exists in the deprecated IKEv1 key exchange protocol in Check Point Remote Access VPN, Mobile Access, and Spark Firewall products. Attackers exploit a flaw in the certificate validation logic to establish a VPN connection directly without a valid user password. After gaining initial access, they deploy Qilin ransomware payloads to encrypt and steal data. All Check Point VPN deployments that still use IKEv1 without machine certificate validation are affected.

### 2. Microsoft Defender Insufficient Access Control Granularity Vulnerability

On April 2, 2026, security researcher Nightmare-Eclipse (also known as Chaotic Eclipse) published full proof-of-concept (PoC) code for the BlueHammer vulnerability on GitHub.

On April 10, 2026, Huntress detected the first evidence of in-the-wild BlueHammer exploitation and confirmed that attackers exploited the vulnerability locally after gaining initial access through FortiGate SSL VPN.

On April 14, 2026, Microsoft released a fix in its April Patch Tuesday.

On April 22, 2026, CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to remediate by May 6. As of the end of June 2026, CISA had confirmed that ransomware groups are actively weaponizing the vulnerability.

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-33825 | Tens of millions | Privilege escalation | 7.8 | Yes | Public | Public | Detected |

The vulnerability is caused by insufficient granularity of access control (CWE-1220) in the Microsoft Defender Antimalware Platform. Attackers exploit confusion over the privilege boundary between the user-mode binary (MsMpEng.exe) and the kernel-mode driver, and use a TOCTOU (Time-of-Check Time-of-Use) race condition with path confusion techniques to go from a low-privilege user to SYSTEM-level privileges. The vulnerability affects Windows systems (both client and server versions).

### 3. Cisco Secure Firewall Management Center Deserialization Vulnerability

On January 26, 2026, the Amazon threat intelligence team, through its MadPot honeypot system, found that the Interlock ransomware group had started to weaponize the vulnerability as a zero-day.

On March 5, 2026, Cisco disclosed CVE-2026-20131 and released a security patch.

In mid-March 2026, CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to remediate by March 22. The QiAnXin Threat Intelligence Center confirmed that the vulnerability is involved in joint exploitation activity by Iran-linked threat actors and the Interlock ransomware group.

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-50751 | Hundreds of thousands | Authentication bypass | 9.3 | Yes | Public | Public | Detected |

> Note: In the original report, this table is identical to the table in the previous subsection (Check Point). The text gives the vulnerability as CVE-2026-20131. It is transcribed as in the original.

A Java deserialization vulnerability exists in the web management interface of Cisco Secure Firewall Management Center (FMC) software. Without authentication, an attacker can trigger the vulnerability simply by sending a crafted malicious serialized Java object to the management interface, and execute arbitrary code with root privileges. The attack chain is: scan for and locate internet-exposed FMC instances → send a crafted HTTP request to trigger deserialization → the infected system sends an HTTP PUT confirmation to the attacker-controlled server → download ELF binaries and follow-on tools (including a custom RAT and a memory-resident webshell) → finally deploy Interlock ransomware. The vulnerability was exploited for as long as 36 days before public disclosure.

### 4. SmarterTools SmarterMail Remote Code Execution Vulnerability

On January 15, 2026, SmarterTools released a security patch to fix the vulnerability.

On January 23, 2026, the vulnerability was publicly disclosed.

From late January to early February 2026, the QiAnXin Threat Intelligence Center saw the start of large-scale exploitation, and CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog on February 6, 2026.

In the first half of 2026, the WarLock ransomware group and the threat group Storm-2603 were confirmed to exploit the vulnerability to attack SmarterMail deployments.

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-24423 | Tens of thousands | Code execution | 9.8 | Yes | Public | Public | Detected |

The vulnerability exists because the ConnectToHub API does not authenticate callers. An attacker can craft a request that makes the SmarterMail server point to a malicious HTTP server, which then returns malicious operating system commands to SmarterMail. The attacker can execute arbitrary commands remotely and take full control of the affected system, which leads to severe consequences such as data leakage and service disruption.

### 5. Fortinet FortiClientEMS SQL Injection Vulnerability

On February 6, 2026, Fortinet issued a security advisory that disclosed the vulnerability, fixed in version 7.4.5.

In early March 2026, Bishop Fox researchers published a technical analysis that identified a practical exploitation path.

Around March 26, 2026, Defused Cyber confirmed through honeypot monitoring that the first in-the-wild exploitation had occurred.

On March 30, 2026, Defused Cyber publicly reported that the vulnerability was being actively exploited. CrowdSec Network observed 51 distinct attacking IP addresses exploiting the vulnerability.

On April 13, 2026, CISA added the vulnerability to the Known Exploited Vulnerabilities (KEV) catalog and required federal agencies to remediate by April 16.

| CVE ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-21643 | Tens of thousands | Code execution | 9.8 | Yes | Public | Public | Detected |

Fortinet FortiClient Endpoint Management Server (EMS) version 7.4.4 introduced a SQL injection vulnerability when its multi-tenant feature was refactored. Before the login check runs, the system extracts the tenant identifier (Site header) from the HTTP request header and passes it, without any sanitization, directly to a backend PostgreSQL database query. Without any authentication, an attacker can send a crafted HTTP request with a malicious tenant identifier to execute arbitrary SQL statements, then access sensitive data such as administrator credentials, endpoint inventory data, security policies, and managed endpoint certificates, and possibly achieve remote code execution. The vulnerability has been confirmed as exploited in the wild and gives attackers an initial foothold in enterprise networks for later lateral movement and malware deployment.

## 5. Vulnerabilities in Chinese domestic software

In the first half of 2026, as the Xinchuang industry matured and digital transformation accelerated, Chinese domestic software was deployed at a growing scale in key sectors such as government, finance, energy, and transportation, and the number of related vulnerabilities rose steadily. Attackers paid more and more attention to Chinese domestic software. Vulnerability research and exploitation that target domestic base software, office systems, and industry applications became more active, and cybersecurity risk grew at the same rate.

Chinese domestic software carries the core business and sensitive data of key sectors. If a vulnerability in this software is exploited, it can cause system outages, data leaks, and interruption of core business. This has a major effect on the security of national critical infrastructure, on the commercial interests of enterprises, and on the protection of users' personal information. Vendors of Chinese domestic software must give security a higher priority, shorten the cycle from vulnerability discovery to fix, and build stronger security capabilities across the full lifecycle.

Some important vulnerabilities in Chinese domestic software follow:

### 1. Weaver E-cology 10 remote code execution vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-14149 | Tens of thousands | Code execution | 9.8 | No | Not public | Not public | Unknown |

Weaver E-cology 10 (E10) is a digital and intelligent collaborative operations platform from Shanghai Weaver Network Technology for medium and large organizations. It is positioned as an enterprise digital hub, and its core capabilities cover collaborative office work, process management, business integration, knowledge management, and low-code development.

On March 2, 2026, QiAnXin CERT detected that the vendor had fixed the Weaver E-cology 10 remote code execution vulnerability (QVD-2026-14149). An unauthenticated remote attacker can send a malicious request to a specific interface to execute arbitrary code on the target server and gain control of the server.

### 2. Qinglong panel authentication bypass vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-10895 | Tens of thousands | Authentication bypass | 9.8 | Yes | Public | Public | Detected |

Qinglong is an open-source platform for scheduled task management and automated script execution. It supports JavaScript, Shell, Python, and other script languages, and people often use it for JD.com check-ins, automated flash purchases, and data scraping. It provides a web management interface, RESTful API endpoints, script upload and execution, and environment variable management. It is widely deployed on personal servers, NAS devices, and enterprise intranets, and it has an active user base and strong community support.

On March 2, 2026, QiAnXin CERT detected that the vendor had fixed the Qinglong panel authentication bypass vulnerability (QVD-2026-10895). The Qinglong panel has multiple authentication bypass flaws. An attacker can use path case variants (for example, /API/ instead of /api/) to bypass authentication and access protected endpoints. On an already initialized system, the attacker can use the /open/user/init path to bypass authentication and reset user credentials. This gives unauthorized access, lets the attacker execute arbitrary system commands on the server, and finally gives full control of the target device.

### 3. WeChat for Linux command execution vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-7687 | Tens of millions | Command execution | 8.0 | Yes | Public | Unknown | Unknown |

WeChat for Linux is a cross-platform messaging tool. It supports one-to-one and group conversations, and it sends voice, images, video, and text over mobile networks.

On February 11, 2026, QiAnXin CERT detected the WeChat for Linux command execution vulnerability (QVD-2026-7687). WeChat for Linux does not validate file names strictly. An attacker can make a user open a file that has a malicious file name, which causes command execution and gives the attacker system privileges.

### 4. BigAnt instant messaging system arbitrary file upload vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-38416 | Tens of thousands | Code execution | 9.8 | No | Not public | Not public | Unknown |

BigAnt is an instant messaging system from Hangzhou Jiuqi Technology Co., Ltd. It is widely used for internal enterprise communication, file sharing, and collaborative office work.

On February 4, 2026, QiAnXin CERT detected the BigAnt instant messaging system arbitrary file upload vulnerability (QVD-2026-38416). The system API does not strictly validate the type and storage path of uploaded files. The file_info parameter allows path traversal with ../ sequences, which bypasses the preset storage directory and writes malicious files directly into the web root. A remote attacker can execute arbitrary code on the server, which can lead to full server compromise, data leaks, or the takeover of business systems.

## 6. Other critical vulnerabilities

In addition to the categories above, critical vulnerabilities in the software supply chain, cloud-native architecture, memory safety, and other areas also occurred frequently in the first half of 2026. They covered base software, development toolchains, and underlying infrastructure. Their effects spread easily and reach widely, and they are an important part of the current vulnerability threat landscape.

### 1. Apache Tomcat remote code execution vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-34486 | Hundreds of thousands | Code execution | 7.5 | Yes | Public | Public | Not detected |

On April 9, 2026, the Apache Software Foundation published a security advisory. It stated clearly that the vulnerability can cause remote code execution without authentication, and it gave a patch upgrade path.

Apache Tomcat is an open-source web server and Servlet container that is widely used to deploy and run web applications.

The Apache Tomcat remote code execution vulnerability (CVE-2026-34486) is related to the patch for CVE-2026-29146. When the EncryptInterceptor component was hardened, the exception handling in the messageReceived() method changed. As a result, when received cluster data cannot be decrypted, the code path does not stop processing the current request. It ignores the exception and continues to pass the original data, which has not been decrypted and verified, to later processing stages. When a Tribes cluster is enabled and the encryption interceptor is configured, a remote attacker can send a specially crafted protocol message to the cluster listening port (4000 by default), and this message does not need to follow the normal encryption rules. If an exploitable gadget class exists in the application environment or its dependency libraries, the attacker can execute arbitrary system commands or code in the context of the server process.

### 2. Gogs remote code execution vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-52813 | Tens of thousands | Code execution | 10.0 | Yes | Public | Public | Not detected |

On June 24, 2026, the GitHub security team published advisory GHSA-c39w-43gm-34h5. It confirmed that the vulnerability was fixed and recommended that all users upgrade immediately.

Gogs is an open-source, lightweight, self-hosted Git service written in Go. Its aim is to provide a simple, fast, and extensible code hosting solution.

The Gogs remote code execution vulnerability (CVE-2026-52813) occurs because, when an organization is created, the organization name (the username field) is not sufficiently filtered for path traversal characters, and strings that contain sequences such as ../ are accepted directly. An attacker can create an organization name that contains path traversal sequences to write Git repositories to any location on the server file system. Further, with a carefully crafted nested Git repository structure, the attacker can overwrite the Git hooks configuration files of other repositories and put malicious commands in the hook scripts. When a hook is triggered, this gives remote code execution.

### 3. Linux Kernel Copy Fail local privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-31431 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Unknown |

Since 2017, the Linux kernel has had a vulnerability that lets a local user get root privileges on almost all major Linux distributions. The name of this vulnerability is "Copy Fail".

The Linux kernel is an open-source Unix-like operating system kernel. As the core component of a Linux system, it manages hardware resources, process scheduling, memory, file systems, and network communication, and it gives applications their low-level support and system call interface. It is widely used on servers, desktops, mobile devices, embedded systems, and cloud environments, and it is the core runtime of mainstream global IT infrastructure. It is highly stable, portable, and extensible, supports multiple architectures, multitasking, and concurrent multi-user operation, and keeps business systems in the internet, finance, government and enterprise, cloud computing, and other key sectors running reliably.

On April 30, 2026, QiAnXin CERT detected that the vendor had fixed the Linux Kernel local privilege escalation vulnerability (CVE-2026-31431). A logic flaw in the kernel crypto subsystem lets an attacker combine the AF_ALG crypto interface with the splice() system call to write 4 bytes of controlled data into the page cache of any readable file. The attacker can then tamper with a setuid program and get root privileges directly, without a race condition.

### 4. Linux Kernel Dirty Frag local privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-43500 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Unknown |
| CVE-2026-43284 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Unknown |

Some weeks after the disclosure of "Copy Fail", researchers found a new Linux kernel privilege escalation vulnerability. This vulnerability, named "Dirty Frag", can let a local user get root privileges on affected Linux distributions. Public exploit code was released before a patch was available.

On May 8, 2025 (sic), QiAnXin CERT detected that the vendor had fixed the Linux Kernel Dirty Frag local privilege escalation vulnerability (QVD-2026-24699). The vulnerability comes from logic flaws in two independent modules, xfrm-ESP (since 2017) and RxRPC (since 2023). Like Copy Fail, it uses zero-copy paths such as splice() to corrupt the frag member of sk_buff and write to the page cache, which gives reliable privilege escalation on almost all mainstream Linux distributions. Dirty Frag is a continuation of Copy Fail: both are page cache write flaws on kernel zero-copy paths (such as splice/sendfile).

### 5. Linux Kernel Fragnesia local privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-46300 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Unknown |

Fragnesia is a new high-severity local privilege escalation vulnerability in the Linux kernel, disclosed shortly after Dirty Frag and Copy Fail.

On May 14, 2026, QiAnXin CERT detected that the vendor had fixed the Linux Kernel Fragnesia local privilege escalation vulnerability (CVE-2026-46300). When the kernel merges socket buffers, it does not correctly propagate the shared fragment flag. As a result, an attacker can make the kernel treat the page cache of a read-only file as ESP ciphertext and decrypt it in place. With this vulnerability, an unprivileged local user can combine splice with the espintcp ULP to modify a file's page cache byte by byte (for example, /usr/bin/su), and then execute privilege escalation code to get root privileges without writing to disk. The default AppArmor configuration on Ubuntu restricts unprivileged user namespaces, which mitigates the public exploit. Fragnesia is a separate new variant in the Dirty Frag vulnerability family, and it comes from a new flaw that the Dirty Frag fix introduced.

### 6. Linux Kernel ptrace local privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-46333 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Unknown |

Researchers found a nine-year-old logic vulnerability in the Linux kernel process tracing (ptrace) path. It can let an unprivileged local user read sensitive files on default installations of Debian, Fedora, and Ubuntu, including Secure Shell (SSH) host private keys and system password hashes. It is the fourth Linux kernel local security issue disclosed in three weeks, after Copy Fail, Dirty Frag, and Fragnesia.

On May 15, 2026, QiAnXin CERT detected that the vendor had fixed the Linux Kernel ptrace local privilege escalation vulnerability (QVD-2026-26977). In the ptrace_may_access permission check logic of the Linux Kernel, the order of exit_mm and exit_files during process exit opens a race window, and the dumpable check is skipped when task->mm is NULL. A local low-privileged attacker can use pidfd_getfd to steal high-privileged file descriptors, read sensitive files such as /etc/shadow and SSH host private keys, and escalate privileges.

### 7. Linux Kernel PinTheft local privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-43494 | Millions | Privilege escalation | 7.8 | Yes | Public | Public | Not detected |

A newly found vulnerability named "PinTheft" has put Linux system administrators on alert. Aaron Esau of the V12 security team found it. It uses a complex interaction between the Reliable Datagram Sockets (RDS) protocol and the io_uring subsystem to give a devastating local privilege escalation.

On May 20, 2026, QiAnXin CERT detected that the vendor had fixed the Linux Kernel PinTheft local privilege escalation vulnerability (QVD-2026-27616). When the rds_message_zcopy_from_user() function pins user pages one at a time, a page fault on a later page triggers an error cleanup path that releases the already pinned pages a second time. After the zero-copy notifier is cleared, the scatterlist entries and counts stay active, which makes the page reference counts incorrect. A local low-privileged attacker can combine this with the io_uring fixed buffer mechanism to steal page references, overwrite the page cache of a SUID-root binary, insert a malicious payload, and escalate local privileges to root. At present it mainly affects distributions such as Arch Linux. Mainstream distributions such as Debian/Ubuntu usually disable RDS by default or block unprivileged users from loading it.

### 8. Redis Lua script remote code execution vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-23631 | Millions | Code execution | 8.1 | Yes | Public | Public | Not detected |

Redis is an open-source, high-performance, in-memory key-value database. It supports strings, hashes, lists, sets, sorted sets, and other data structures, and it provides persistence, replication, and high-availability clustering. Redis is widely used for caching, message queues, real-time analytics, and session storage, and it is one of the most popular NoSQL databases today. Its built-in Lua script engine lets users run atomic operations on the server side, which makes data processing much more flexible and efficient.

On June 3, 2026, QiAnXin CERT detected that the vendor had fixed the Redis Lua script remote code execution vulnerability (CVE-2026-23631). When the Lua script feature is enabled, an authenticated attacker can use the primary-replica data synchronization mechanism to trigger a memory management flaw on a replica server that has read-only mode disabled. Specially crafted script operations cause an incorrect memory reference, which can finally give remote code execution and full control of the target system.

### 9. cPanel&WHM authentication bypass vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2026-41940 | Millions | Authentication bypass | 9.8 | Yes | Public | Public | Detected |

In February 2026, the CEO of the well-known hosting provider KnownHost stated publicly that its network had seen targeted exploitation of cPanel&WHM as early as late February, long before the official disclosure. Attackers had used this vulnerability as a "zero-day" weapon against internet-facing management planes (hosting servers).

After the disclosure of CVE-2026-41940, multiple threat actors were active at the same time, and the scale of exploitation grew explosively. Shadowserver honeypot data showed a single-day peak on April 30 of 44,000+ unique IPs that were scanning, exploiting, or brute-forcing (the number then fell slightly, but the attacks continued).

cPanel&WHM is a mainstream Linux web hosting control panel used worldwide. WHM gives server-level administration, and cPanel gives site users one-stop management of websites, domains, databases, and email. It is widely used by shared hosting providers, IDC data centers, cloud providers, and enterprise self-hosted environments, and it supports the daily operation of millions of sites and servers worldwide. Its core capabilities include graphical operation, one-click deployment, and automated configuration, and it is one of the most common management platforms in web hosting.

On April 30, 2026, QiAnXin CERT detected that the vendor had fixed the cPanel&WHM authentication bypass vulnerability (CVE-2026-41940). The session load and save mechanism in the login flow has a logic flaw. An attacker injects CRLF characters into the password field through the Basic authentication header, and uses a session cookie that has no ob (object) part to prevent password encoding. This writes malicious key-value pairs into the raw session file. The attacker then triggers the token_denied flow, which makes the system parse the file again and promote the injected records, such as hasroot=1 and user=root, into the JSON cache. Finally, the attacker bypasses password verification and gets administrator privileges.

### 10. OpenClaw WebSocket shared token privilege escalation vulnerability

| Vulnerability ID | Impact scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2026-13829 | Hundreds of thousands | Privilege escalation | 9.9 | No | Not public | Not public | Not detected |

OpenClaw is an open-source AI agent platform that can run autonomously in a local environment. It uses natural language instructions to operate the user's computer directly and complete tasks such as reading and writing files, executing Shell commands, browsing the web, and integrating with third-party services such as email, Slack, Jira, and GitHub.

On March 16, 2026, QiAnXin CERT detected that the vendor had fixed the OpenClaw WebSocket shared token privilege escalation vulnerability (QVD-2026-13829). The vulnerability is in the WebSocket connection handling logic of the OpenClaw gateway. Before version 2026.3.12, when a backend connection uses a device-less shared token or password authentication, the system does not correctly verify and restrict the permission scopes that the client declares for itself. An attacker can get or construct a device-less shared token and declare high-privilege scopes when the WebSocket connection is set up, which bypasses the normal permission controls.

---

# Chapter 4: Outlook on Emerging Technology Trends in Vulnerabilities for 2026

In the first half of 2026, the global vulnerability landscape continued the accelerating evolution seen since 2025. The deep penetration of AI technology, the spread of cloud-native architectures, and the convergence of IoT and OT boundaries are fundamentally restructuring how vulnerabilities are created, discovered, exploited, and governed. Based on the evolution of vulnerabilities in 2025-2026 and on monitoring data from QiAnXin CERT and other organizations, vulnerability technology trends in the second half of 2026 will show the core characteristics of **"a contest in the deep waters of AI offense and defense, cross-domain transmission of risk, and a paradigm shift in governance systems"**. Traditional vulnerability defense frameworks will face more severe systemic challenges.

## 1. Deep Penetration of Generative AI into Offense and Defense: Intelligent Restructuring of the Full Vulnerability Chain and an Explosion of New Attack Surfaces

2026 is the key point at which AI vulnerability offense and defense moves from "proof of concept" to "large-scale real-world use". Generative AI and AI agent technology have not only reshaped the efficiency limits of vulnerability discovery and exploitation, but have also created entirely new attack surfaces in AI infrastructure itself. They are the core driver behind the surge in vulnerability numbers and the compression of exploitation cycles. In terms of technology trends, AI-driven attacks in 2026 will show the following characteristics:

### 1. AI Restructures the Vulnerability Industry in Both Directions: Faster Discovery and Easier Exploitation

On the attack side, AI technology now automates and enhances the full vulnerability lifecycle, completely changing the efficiency balance between offense and defense.

**Exponential increase in vulnerability discovery efficiency:** Dedicated security large models, represented by Anthropic Mythos, can independently perform code audits, vulnerability validation, and exploit code generation. A single model can discover thousands of vulnerabilities per year, with 3-5 times the efficiency of a senior security researcher. Driven by the spread of AI-assisted discovery tools, 35467 new public vulnerabilities were disclosed worldwide in the first half of 2026, a year-on-year increase of 51.9%, and the share of high-severity vulnerabilities rose to 52.1%. FIRST predicts that the total number of CVEs for all of 2026 will approach 66000, nearly three times the number of five years earlier.

**Continued collapse of the exploitation window:** The average time from public disclosure to in-the-wild weaponization has shortened from 3 days in 2025 to 1.2 days in the first half of 2026, and more than 60% of high-severity vulnerabilities have a usable exploit (EXP) within 3 days of disclosure. More alarming is that "negative time-to-exploit" has become normal. Data from Google's threat intelligence group shows that in 2026 the average time-to-exploit for some vulnerabilities reached -7 days, meaning that APT groups and criminal gangs secretly exploited the vulnerabilities before public disclosure. The strategic value and real-world prevalence of 0-day vulnerabilities have increased further.

The figure below shows the trend in the average time from vulnerability disclosure to exploitation in the wild for 2023-2026:

**Figure 4-1 Trend in the Average Time from Vulnerability Disclosure to Exploitation in the Wild, 2023-2026**

| Period | 2023 | 2024 | 2025 | H1 2026 | H2 2026 (forecast) |
|---|---|---|---|---|---|
| Average time (days) | 15 | 7 | 3 | 1.2 | 0.5 |

**Fully automated execution of attack chains:** AI agents (Agentic AI) can now independently complete a full attack workflow, from port scanning, vulnerability probing, and exploit code generation to lateral movement, privilege escalation, and data theft, with no human intervention. In the first AI-agent-driven cloud-native attack, detected in May 2026, the attacker used an AI agent to complete vulnerability exploitation, container escape, and lateral movement across the cluster within 2 minutes, far faster than the limit of human defensive response. In the second half of 2026, more than 30% of large-scale cyberattacks are expected to be carried out independently by AI agents. The barrier to attack will drop further, and the attack capability of criminal gangs will be broadly upgraded.

**Figure 4-2 Comparison of Core Capabilities in Vulnerability Offense and Defense in the AI Era** (radar chart with no values; the following is a qualitative reading based on relative positions in the chart)

| Dimension | AI-enabled attack | Traditional defense model | AI-enhanced defense |
|---|---|---|---|
| Vulnerability discovery efficiency | Highest | Low | High |
| Defensive response speed | Medium | Medium | Highest |
| Difficulty of attribution and tracing | Highest | Medium-high | Medium-high |
| Attack stealth | Highest | Low | High |
| Ability to scale attacks | Highest | Medium | High |
| Exploit generation speed | Highest | Low | High |

### 2. New Vulnerability Families Created by AI Itself

The large-scale deployment of AI technology also brings entirely new vulnerability attack surfaces. Security flaws in AI infrastructure and the application layer are becoming new targets for attackers. They fall mainly into three categories of risk:

1. **Traditional security vulnerabilities in AI services:** Components such as AI gateways, large model development platforms, and Notebook services have the same RCE, unauthorized access, and other vulnerabilities as traditional web services. The Langflow remote code execution (RCE) vulnerability (CVSS 10.0) and the marimo notebook pre-authentication RCE vulnerability, both disclosed in the first half of 2026, have already been used for initial intrusion. AI development platforms are replacing traditional OA systems as one of the most reliable entry points into the enterprise external network.
2. **Native security vulnerabilities in large models:** AI-native vulnerabilities such as prompt injection, model jailbreaking, training data poisoning, and output manipulation can bypass the safety alignment mechanisms of AI systems. They can cause large models to generate malicious code or leak sensitive data, and can even be used to direct AI agents to launch attacks. These vulnerabilities have no equivalent in the traditional CVSS scoring system and are difficult to find with conventional vulnerability scanners, so they form a new class of "shadow vulnerabilities".
3. **Hidden flaws in AI-generated code:** The large-scale use of AI-assisted coding by enterprises and developers has increased by more than 30% the probability that generated code introduces undetected logic vulnerabilities and open-source component dependency vulnerabilities. These vulnerabilities are buried deep in business code, are highly stealthy, and are widely distributed. They are a new hidden risk in the software supply chain.

### 3. Core Challenges and Recommendations for Vulnerability Governance in the AI Era

The spread of AI technology is causing the systemic failure of the traditional "discover-notify-patch" vulnerability management model. The core challenges are on three levels:

- Speed gap: AI-driven vulnerability discovery and exploitation are now far faster than the routine enterprise patching cycle (median of more than 360 days). "Patch debt" keeps accumulating and creates systemic risk exposure.
- Knowledge barrier: AI-native vulnerabilities lack unified standards for rating, detection, and remediation, and most enterprise security teams do not have the capability to analyze and handle AI vulnerabilities.
- Offense-defense asymmetry: AI technology can enhance attackers at low cost, while defensive use of AI requires higher technical and data thresholds. The balance between offense and defense tilts further toward the attacker.

To address these challenges, we make three governance recommendations:

1. **Build an AI-enhanced vulnerability defense system:** Introduce AI-assisted vulnerability prediction and prioritization technology. Dynamically rank remediation priority based on threat intelligence, asset criticality, and in-the-wild exploitation status, and put limited operations resources on the highest-risk vulnerabilities. Deploy AI-driven intrusion detection and response systems that match the speed of AI attacks.
2. **Establish a security baseline for the full lifecycle of AI assets:** Include AI systems in routine vulnerability management, and define dedicated security testing standards for large model services, AI development platforms, and AI agent applications. Shift security left during AI system development, and run security checks on training data, model weights, and the plugin ecosystem to reduce AI-native vulnerabilities at the source.
3. **Advance automated closed-loop vulnerability operations:** Expand the use of automated patch validation and hot-patching technology to shorten remediation cycles. Set up an "hour-level" emergency response mechanism for high-severity vulnerabilities to offset the speed advantage of AI attacks.

## 2. Clustered Risk in Cloud-Native Architectures: Service Mesh and AI Workload Vulnerabilities Enter a High-Incidence Period

As cloud-native architecture becomes the mainstream of enterprise IT infrastructure, vulnerability risk is spreading from single containers and single nodes to the cluster and architecture level. In the first half of 2026, the number of cloud-native security incidents grew by about 40% year on year, and attack techniques evolved from exploiting configuration flaws to advanced compound attack chains. Together with the spread of AI workloads, the attack surface and risk complexity of cloud-native environments continue to grow.

### 1. Cluster-Level Propagation of Vulnerability Risk

The layered architecture of cloud-native environments means that a single vulnerability can spread quickly through architectural features and become a cluster-level risk:

**Kernel vulnerabilities cause container escape across the whole environment:** CVE-2026-31431, a privilege escalation vulnerability in the Linux kernel crypto subsystem disclosed in April 2026, can directly break container isolation, letting a Pod with ordinary privileges gain root privileges on the host and then take over the entire Kubernetes node. Because the kernel is shared, the vulnerability can affect all tenant containers on the same node, with the effect of "one breach, total loss of control".

**RBAC configuration flaws amplify vulnerability impact:** More than 60% of Kubernetes clusters have excessive permission grants. Once an attacker gains initial access through a low-privilege container, the attacker can use permissive RBAC policies to move laterally and finally take over the entire cluster. In the first half of 2026, through (the original text breaks off here)

### 2. AI Workloads Become a New Entry Point for Cloud-Native Attacks

The large-scale deployment of AI training and inference workloads has brought new high-value attack targets and vulnerability entry points into cloud-native environments:

**Notebook services become a springboard for initial intrusion:** Data science Notebook services such as Jupyter and marimo are commonly exposed on the public internet or internal networks, and many lack strong authentication. RCE vulnerabilities in these services, combined with the automated exploitation capability of AI agents, have become the preferred entry point for attackers into cloud-native clusters.

**The high value of AI training clusters attracts targeted attacks:** GPU training clusters store high-value assets such as an enterprise's core model weights and training data. After gaining node privileges through container escape, attackers can steal model files, poison training data, or even hijack GPU compute for cryptomining or malicious model training. The resulting losses are far higher than for traditional business systems.

### 3. Trend Forecast for the Second Half of 2026

In the second half of 2026, the cloud-native vulnerability landscape will evolve in two core directions:

1. **Concentrated outbreak of service mesh and Serverless vulnerabilities:** As service mesh technologies such as Istio and Linkerd spread, protocol parsing vulnerabilities and configuration flaws in their control and data planes will gradually come to light. Permission isolation flaws during Serverless function cold starts and event injection vulnerabilities will become new focus areas for attack research. The number of related vulnerabilities is expected to grow by more than 50% year on year.
2. **AI-agent-driven cloud-native attacks become routine:** AI agents will become the main execution vehicle for cloud-native attacks. They can adapt independently to different cluster environments and adjust attack paths dynamically, and traditional rule-based cloud-native security tools will have difficulty detecting these adaptive attacks.

## 3. Convergence of IoT and OT Boundaries: Vulnerability Weaponization Penetrates Deeper into Industrial Environments

The continued growth in the number of IoT devices, together with the convergence of IT and OT network boundaries, is extending the impact of IoT vulnerabilities from the consumer side to industry and critical infrastructure. In the first half of 2026, global IoT malware incidents grew by 124% year on year, botnet size and attack intensity kept setting new records, and the industrial IoT is becoming a new hot spot for vulnerability exploitation.

### 1. Intelligent Upgrade of IoT Botnets

Traditional IoT botnets are being upgraded with AI, and their attack capability is rising by orders of magnitude:

**Autonomous vulnerability exploitation:** AI-driven botnets, represented by Kraken-AI, can use machine learning algorithms to independently identify device fingerprints, match the relevant vulnerabilities, and generate suitable exploit code. They can infect new types of devices without manual updates to their exploit (EXP) library, and their infection efficiency is several times that of traditional botnets. Monitoring data from 2026 shows that about 40% of connected smart homes worldwide contain at least one device infected by a botnet.

**Attack peaks keep breaking records:** The four large IoT botnets taken down in March 2026 had more than 3 million infected devices in total and could generate DDoS attack peaks above 31Tbps, more than 5 times the 5Tbps of 2025. In the second half of 2026, as more legacy network devices are pulled into botnets, DDoS attack peaks are expected to exceed 40Tbps.

### 2. Vulnerability Attacks Move Down into Industrial OT Environments

As the industrial internet advances, the harm from IoT vulnerabilities is extending from network congestion to production outages:

**Industrial devices become new botnet targets:** New botnets such as Masjesu have begun to target IIoT devices such as industrial PLCs, edge gateways, and smart sensors. They use default passwords and firmware vulnerabilities to gain control of devices, and can not only launch DDoS attacks but also directly disrupt production lines and carry out ransomware attacks.

**"Permanent vulnerability" risk in legacy devices:** Large numbers of industrial devices and network routers that have been in service for more than 10 years cannot have their firmware upgraded because vendors have stopped maintaining them, so they carry "permanent vulnerabilities". The AryStinger attack campaign, disclosed in May 2026, compromised more than 4000 legacy routers and used them as global attack springboards. These devices are numerous and hard to replace, and they will remain in cyberspace for a long time.

### 3. Trend Forecast for the Second Half of 2026

In the second half of 2026, vulnerability risk in the IoT and OT domains will show the characteristics of "dissolving boundaries and escalating harm":

- Vulnerabilities arising from the convergence of industrial control systems and IoT devices will be disclosed in large numbers, the number of remotely exploitable vulnerabilities targeting SCADA and PLCs will rise significantly, and ransomware will increasingly use IoT vulnerabilities to enter industrial production networks.
- AI-based IoT vulnerability scanning and exploitation tools will spread to criminal groups, so even low-skill attackers can quickly build large IoT botnets. The barrier to DDoS attacks will drop further, and small and micro enterprises will face more frequent attacks.

## 4. Software Supply Chain Risk Moves Deeper: Hidden Vulnerability Propagation Through the Open-Source Ecosystem and Development Toolchains

Software supply chain vulnerabilities have become one of the most important sources of risk for enterprises. The spread of open-source components and the move of development processes to the cloud let vulnerability risk propagate down the supply chain, and the scope of impact grows exponentially. In 2026, supply chain attacks are moving down from the "open-source component layer" to the "development toolchain layer", and their stealth and destructive power are increasing further. In terms of technology trends, supply chain attacks in 2026 will show the following characteristics:

### 1. Open-Source Component Vulnerabilities Remain the Core Carrier of Supply Chain Risk

Open-source code has penetrated almost all commercial software. The Black Duck 2026 report shows that 98% of codebases contain open-source components, and a single application contains an average of 1180 open-source components. Correspondingly, third-party code accounts for 66% of critical security debt, and 62% of applications have open-source component vulnerabilities:

**Cascading impact of transitive vulnerabilities:** A vulnerability in a foundational open-source library can be passed through the dependency chain to thousands of higher-level applications, and remediation is difficult and slow. For example, four years after the Log4j vulnerability was disclosed, many applications still contain it through transitive dependencies, and attackers continue to exploit it.

**Surge in malicious open-source packages:** In Q1 2026, the number of malicious packages in global open-source repositories grew by 83% year on year. Attackers use name confusion, compromise of maintainer accounts, and other methods to plant malicious code in commonly used open-source packages. Once a developer brings such a package into a project, the supply chain is poisoned. The npm and PyPI ecosystems are the worst affected, accounting for more than 76% of malicious packages.

### 2. Development Toolchains Become a New Target for Supply Chain Attacks

As DevOps processes spread, development infrastructure such as CI/CD pipelines, version control systems, and build tools has become a high-value target for supply chain attacks:

- By compromising the development toolchain, attackers can plant backdoors during the software build stage and affect every software product produced by that pipeline. This is far more efficient than poisoning a single component. Several upstream toolchain attacks similar to XZ Utils have already occurred in the first half of 2026, and the targets are spreading from system tools to AI development frameworks and code hosting platforms.
- Hidden supply chain risk from AI-assisted coding: When large models generate code, they may recommend open-source components with known vulnerabilities or even directly generate code snippets with backdoors. After these flaws go live with business code, they become supply chain vulnerabilities that are difficult to trace.

### 3. Trend Forecast for the Second Half of 2026

The figure below shows the forecast share of high-severity vulnerabilities by technology domain for the second half of 2026. The software supply chain remains one of the core risk domains:

**Figure 4-3 Forecast Share of High-Severity Vulnerabilities by Technology Domain, H2 2026**

| Technology domain | Share |
|---|---|
| AI infrastructure | 25% |
| Cloud-native architecture | 22% |
| IoT and OT | 20% |
| Software supply chain | 18% |
| Traditional foundational components | 10% |
| Cryptographic system migration | 5% |

In the second half of 2026, software supply chain vulnerabilities will evolve in deeper and more hidden directions:

1. **The AI plugin ecosystem becomes a new battleground for supply chain attacks:** The explosive growth of large model plugins and AI agent toolsets has created a new link in the software supply chain. Exploiting vulnerabilities in plugins and poisoning them can directly give access to large models and their data processing capabilities, and from there into internal enterprise systems. Related security incidents are expected to grow significantly.
2. **Mandatory SBOM adoption drives better governance:** As regulatory requirements for a software bill of materials (SBOM) are gradually put into practice, enterprises will speed up building end-to-end supply chain transparency. The efficiency of finding open-source component vulnerabilities will improve, but the problem of remediating transitive dependencies will remain for a long time.

## 5. The Post-Quantum Cryptography Migration Window: Derived Vulnerabilities and Transition Risks During Cryptographic System Changes

In 2026, the threat of quantum computing to cryptographic systems has moved from a long-term outlook to a period of preparation for implementation, and post-quantum cryptography (PQC) migration has formally started worldwide. In the transition stage of cryptographic system change, compatibility between old and new protocols, configuration errors, and algorithm implementation flaws will produce many new vulnerabilities, creating a "migration vulnerability period".

### 1. "Harvest Now, Decrypt Later" Risk Becomes Routine

The quantum computing threat does not appear only when quantum computers mature. The "harvest now, decrypt later" (Harvest Now, Decrypt Later) attack model is already a real risk:

- Nation-state attackers have begun to store encrypted traffic from critical infrastructure, government, and financial institutions on a large scale, to decrypt it when quantum computers mature. For sensitive data that must stay confidential for more than 5 years, current encryption systems already carry strategic-level security risk.
- Advances in AI technology further speed up this process: AI can apply structured labels to encrypted traffic and filter for high-value data, which makes the "harvest-store-decrypt" chain more efficient and HNDL attacks more targeted.

### 2. Derived Vulnerability Risk During Migration

Post-quantum cryptography migration is not a one-time replacement but a long hybrid transition stage, and this stage will produce many new vulnerabilities:

**Hybrid protocol compatibility vulnerabilities:** To ensure business continuity, enterprises commonly use a hybrid "classical cryptography + post-quantum cryptography" model. The handshake negotiation and key exchange logic between old and new algorithms is complex and prone to implementation flaws and logic vulnerabilities. Attackers can use downgrade attacks to bypass PQC protection and fall back to traditional encryption algorithms that they can break.

**Algorithm implementation flaws:** The security margins of post-quantum standard algorithms such as Kyber and CRYSTALS are still being validated. In March 2026, a research team completed the Kyber-256-k1 cryptographic challenge with only 16 commercial graphics cards, which shows that the security margin of some post-quantum algorithm parameters is lower than expected. Improper parameter selection and implementation will introduce new vulnerabilities.

**Configuration and deployment vulnerabilities:** There is little mature experience with certificate systems, key management, and deployment processes for post-quantum cryptography. During migration, enterprises are prone to configuration errors, key leaks, hardcoding, and similar problems, which create new attack surfaces.

### 3. Trend Forecast for the Second Half of 2026

The second half of 2026 will be the key starting period for post-quantum cryptography migration, and vulnerability risks will appear at the same time:

- Post-quantum cryptography implementation vulnerabilities in scenarios such as TLS and VPN will gradually be disclosed, downgrade attacks against hybrid deployments will become a research focus, and cryptographic systems in critical information infrastructure will face new security tests.
- Inventorying cryptographic assets becomes a basic enterprise need. Unmanaged "shadow encryption" assets will be the weakest link in the quantum preparation period.

## 6. A Paradigm Upgrade in Vulnerability Governance: From Passive Response to an Intelligent, Predictive Operations Model

With vulnerability numbers surging, exploitation accelerating, and attack surfaces expanding, the traditional passive "patch-driven" vulnerability management model can no longer keep up. In 2026, vulnerability governance is shifting from "event-driven passive response" to "intelligence-driven active operations", with deep changes in both the technical system and the management logic.

### 1. Restructuring of the Vulnerability Prioritization System

The traditional approach of rating vulnerabilities mainly by CVSS score can no longer reflect the actual risk of a vulnerability. In 2026, threat-intelligence-based vulnerability priority rating (VPR) has become the industry consensus:

- Remediation priority no longer depends only on severity, but on multiple factors such as "in-the-wild exploitation status, asset criticality, exploitability, and environmental exposure". By correlating vulnerabilities with threat intelligence and asset information, organizations can accurately identify the high-severity vulnerabilities that attackers actually exploit and that can cause real loss, which greatly improves the return on investment of vulnerability governance.
- AI prediction tools such as EPSS (Exploit Prediction Scoring System) can estimate in advance the probability that a vulnerability will be weaponized, helping enterprises identify high-risk targets early after disclosure and gain time to remediate.

### 2. Automation and Intelligence Become Core Governance Capabilities

To respond to faster vulnerability exploitation, the level of automation in vulnerability governance keeps increasing:

**Automated remediation and validation:** Automatic patch generation and hot-patching for common vulnerabilities are maturing, and can compress the remediation cycle from "days" to "hours". Some enterprises already automatically update and regression-test vulnerabilities in web components and open-source dependencies, which greatly reduces the workload of operations teams.

**AI-assisted vulnerability triage:** Large models can help security analysts analyze vulnerability root causes, assess impact scope, and generate remediation plans. They increase triage efficiency by more than 3 times and ease the pressure from the shortage of security talent.

### 3. Trend Forecast for the Second Half of 2026

In the second half of 2026, the vulnerability governance system will evolve further toward "active prediction, intelligent operations, and closed-loop management":

**Vulnerability prediction technology becomes practical:** AI vulnerability prediction models based on historical vulnerability data and code features will be able to find potential undisclosed vulnerabilities in software in advance, moving vulnerability governance from "remediation after the fact" to "prevention beforehand".

**Deep integration of zero trust and vulnerability governance:** Zero trust capabilities such as micro-segmentation, least privilege, and continuous verification reduce the exploitable scope of vulnerabilities and limit the impact after successful exploitation, building a resilient defense in which "the vulnerability exists but the attack cannot reach it".

**Vulnerability operations become a core function of enterprise security teams:** Vulnerability management will change from compliance-driven periodic work to a continuous, routine part of security operations. The vulnerability closure rate, remediation time, and speed of handling in-the-wild vulnerabilities will become core performance metrics.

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

# Chapter 6: Summary

In the first half of 2026, the global cybersecurity vulnerability landscape has fully entered a new stage of **"deep AI contest"** and **"hour-level response"**. The explosive growth in vulnerability numbers and the continued rise in the high-severity share show that the attack surface is expanding sharply. The deep involvement of AI technology has not only raised the efficiency of vulnerability discovery and exploitation to unprecedented levels, but has also produced automated, intelligent compound attack chains, putting traditional passive defense systems at risk of failure.

Facing the dual challenge of a "vulnerability flood" and "AI attacks", the core logic of enterprise security must change fundamentally. The era of relying only on CVSS scores and periodic patch management is over. It is replaced by **active risk operations based on threat intelligence**: make "exploited in the wild" the highest priority in risk analysis, build AI-enhanced vulnerability prediction and automated response systems, strengthen security baselines for the supply chain and emerging technologies, and advance zero trust and CTEM practices. QiAnXin CERT will continue to use its comprehensive vulnerability intelligence services to give users timely and accurate risk analysis and handling support, and to help build a secure foundation for digital transformation.

---

# Chapter 7: QiAnXin Vulnerability Intelligence Platform Subscription

According to big data statistics from the QiAnXin Security Monitoring and Response Center, tens of thousands of vulnerability records are detected each year, with an average of more than a hundred new ones each day. If an enterprise relies on its own security department to handle these vulnerabilities, it must invest considerable resources and cost, and it can easily miss vulnerabilities that seem minor but are very harmful. With the explosive growth of vulnerability information, the traditional "checklist-style" model of vulnerability patching and protection management can no longer meet the needs of deeper digital transformation, and enterprises need reliable external vulnerability intelligence to support and manage secure production. A move from manual to automated vulnerability handling is inevitable, and upgrading an enterprise's security capability and security operations systems requires a more advanced vulnerability intelligence system.

The QiAnXin Vulnerability Intelligence Platform (QIANXIN VulIntel Platform, https://vul.qianxin.com/) is a new-generation intelligent vulnerability intelligence management and operations platform for security operations and vulnerability management teams. It is designed to help users filter the truly valuable information out of the massive volume of vulnerability information on the internet, receive timely vulnerability intelligence relevant to their organization, and get practical remediation measures with detailed steps. The platform aggregates major global vulnerability sources and uses a quantifiable situation index, a subscription-based monitoring system, and usable PoCs to bring "analysis → detection → handling → reporting" into one workspace, so that security operations can run with less wasted effort.

The QiAnXin Vulnerability Intelligence Platform has the following core advantages:

### 1. CSI (Comprehensive Security Index): See Risk Priorities on One Screen

The platform combines threat exposure, degree of weaponization, and disclosure pace, and supports two views, the global situation and "My Monitoring", so that management and front-line staff use the same language. It removes the problem of "too many alerts, no idea what to fix first" by ranking priority with weights for exposure, weaponization, and disclosure pace, so that remediation schedules are not lost in noise from the full database.

### 2. Advanced Search and Monitoring: Search Once, Track Continuously

Based on the full set of vulnerability intelligence, the platform provides multi-dimensional filtering to find targets as needed. Users can save search criteria and convert them with one click into three types of monitoring: CVE, product, and rule. Alerts can be immediate, daily, or weekly. Product monitoring and rule monitoring together solve the problem of keeping track of an organization's own technology stack.

### 3. All-Source Vulnerability Intelligence Database: Find It and Filter It Accurately

A single page aggregates threat assessment, PoC details, related security incidents, patch information, and more, so that the vulnerability intelligence is comprehensive, timely, accurate, and fully supported. The database contains more than 440,000 vulnerability records since 1999, covering general network product vulnerabilities, industrial control vulnerabilities, Xinchuang and government vulnerabilities, connected vehicle vulnerabilities, and other domains. Coverage of open-source vulnerability information reaches 100%, self-researched vulnerability information is more than 20% of the total, and the completeness rate of core information reaches 99%.

### 4. Real-Time Dynamic Alerts: Alerts with Context, Responses with a Basis

For critical vulnerabilities such as 0-days and vulnerabilities exploited in the wild, the platform sends alerts within minutes, and all statuses are clearly visible. Users can quickly filter by severity, in-the-wild status, and PoC availability to shorten the SOC's critical response window and get ahead on protection. The real-time alert system for high-severity vulnerabilities pushes vulnerability details, impact scope, and remediation advice immediately.

### 5. Automated Notices and Analysis: Do Not Miss Important Changes, Report with Data

There is no need to collect data or write reports manually. The platform automatically generates daily summaries and detailed weekly reports, and supports CSV/JSON/HTML export. The difference before and after using the platform is significant: from passive response to active management, and from information overload to precise focus, for more efficient work and easier management.

### 6. Open Integration into the Existing Security Stack

A "triple" notification mechanism: in-platform messages, email notifications, and Webhook push (supporting WeCom, DingTalk, Feishu, and others), to fit the different working scenarios of an enterprise. The platform also supports API integration for varied needs. Its flexible API data interfaces provide not only a web interface with filtering by multiple attributes, but also an online data API and offline data packages, so users can integrate the data into their own vulnerability handling processes as needed.

Seeing is believing: try it yourself to find out how well it works. Use real vulnerability situation data and core features to see directly how easy it is to "filter vulnerabilities, control risk, and view reports". Unlock it now, stop wasting effort on vulnerabilities, and start efficient security operations.

**Click to subscribe and try it (https://vul.qianxin.com/)**
