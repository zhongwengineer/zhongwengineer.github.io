---
title: QAX 2025 Mid-Year Cybersecurity Vulnerability Threat Landscape Report
weight: 1
transition: slide
tags: [nonfiction, security, qax]
---


# 2025 Mid-Year Cybersecurity Vulnerability Threat Landscape Report

> QiAnXin Threat Intelligence Center
>
> Source: QiAnXin CERT WeChat official account article "2025 Mid-Year Vulnerability Landscape Research Report" (https://mp.weixin.qq.com/s/gfACYwF0T349Ls8PVIOmig). This document is a transcription of the report page images embedded in the article. Charts are given as text or tables.

---

## Preface

As digitalization speeds up and new technologies spread, the cybersecurity situation becomes more serious. Vulnerabilities are a key entry point for cyberattacks, and changes in their number, types and scope of impact have a decisive effect on the cybersecurity landscape. Based on first-half data from the QiAnXin CERT official account, this report studies the 2025 mid-year vulnerability landscape in depth. Its aim is to give enterprises and related organizations full and accurate vulnerability information, and to help them make effective security protection strategies.

---

## Summary

### Key findings on the vulnerability landscape in the first half of 2025

**Vulnerability counts keep rising:** In mid-2025, 23351 new vulnerabilities were recorded. High-severity vulnerabilities made up 43.5%; their share grew, and the exploitation window became much shorter.

**Exponentially faster exploitation has greatly compressed the traditional "patch window":** In 2025, exploitation clearly accelerated, and the time from vulnerability disclosure to weaponized deployment fell to a record low. Cases that used vulnerabilities as the initial attack method grew 34% year on year and made up 20% of all intrusion incidents. Vulnerability exploitation has been the most common initial infection vector for five years in a row (33%), and has passed phishing to become the main threat that enterprises face.

**Exploitation has become an upgraded industry:** The industrial nature of vulnerability exploitation was especially clear in 2025. Attackers used a two-track strategy of stockpiling before conflict and discovery during conflict. On one side, APT groups increased their strategic stockpiles of 0-day vulnerabilities. On the other side, attackers used automated tools to cooperate across the full chain of vulnerability discovery, weaponization, distribution and exploitation, and formed an "Exploitation-as-a-Service" business model.

**Compound attack chains have become mainstream:** Attackers prefer to build multi-stage, multi-technique compound attack chains, in which vulnerability exploitation is only one link. Attacks often start from a single vulnerability, but achieve deep penetration through lateral movement, privilege escalation and persistent control.

**Chinese domestic software vulnerabilities are trending up:** 218 Chinese domestic software vulnerabilities were disclosed. OA systems and network devices became the main attack targets, which shows weaknesses in the security design stage of Chinese software.

### Outlook for vulnerability trends in the second half of 2025

**AI-driven vulnerability discovery:** Attackers use large models to analyze open-source code, and vulnerability discovery efficiency increases 3-5 times. At the same time, adversarial machine learning is used to generate exploit code that bypasses detection.

**The quantum computing threat appears:** As quantum computers develop, traditional public-key encryption algorithms face the risk of being broken, and the need to migrate to post-quantum cryptography is urgent.

**Cloud-native architecture flaws trigger risk:** Kubernetes misconfigurations, service mesh vulnerabilities and Serverless function injection will cause container escape incidents to grow 50%.

**IoT botnets upgrade:** Botnets built by exploiting vulnerabilities in devices such as TOTOLink and D-Link can reach a scale of millions of devices, and DDoS attack peaks exceed 5Tbps.

**Software supply chain attacks become normal:** Vulnerabilities in open-source libraries and third-party components will exceed 60% of the total, and the scope and stealth of incidents similar to the XZUtils backdoor will increase further.

---

## Table of contents

- **Chapter 1: 2025 Mid-Year Vulnerability Landscape Analysis**
  - 1. Vulnerability Counts and Trends
  - 2. Vulnerability Type Distribution and Threat Analysis
  - 3. Distribution of Affected Vendors and Industries
  - 4. Share of Key Vulnerabilities
  - 5. Vulnerability Tag Distribution
  - 6. Top 10 Vulnerabilities by Popularity
  - 7. Most Dangerous CWE Types, Mid-2025
  - 8. Timeliness of Vulnerability Remediation
- **Chapter 2: Analysis of Major Vulnerability Cases**
  - 1. Apache Tomcat Management Panels Hit by Targeted Brute-Force Attacks from a Hacker Group
  - 2. Hackers Exploit a Windows WebDav 0-day Vulnerability to Deliver Malware
  - 3. First Chrome 0-day Vulnerability of 2025 Exploited in Espionage Activity
  - 4. Disclosure Fiasco Casts a Shadow over CrushFTP Exploitation
  - 5. Four Arbitrary File Read Vulnerabilities Disclosed in a Row in the Popular Front-End Tool Vite
  - 6. Critical "IngressNightmare" Vulnerabilities Endanger Kubernetes Environments
- **Chapter 3: Analysis of Key Vulnerability Categories**
  - 1. 0-day Vulnerabilities
  - 2. Vulnerabilities Exploited in the Wild
  - 3. APT and Ransomware Vulnerabilities
  - 4. Vulnerabilities in Chinese Domestic Software
  - 5. Key Vulnerabilities in Other Categories
- **Chapter 4: Outlook on Emerging Technology Trends in Vulnerabilities for the Second Half of 2025**
  - 1. AI-Driven Vulnerability Discovery and Exploitation: Intelligent Escalation of Attack and Defense
  - 2. Quantum Computing Challenges Traditional Cryptography: Migration Is Urgent
  - 3. Cloud-Native and Virtualization Vulnerabilities: Architecture Flaws Trigger Risk
  - 4. IoT Device Vulnerabilities: Botnets Drive Large-Scale Attacks
  - 5. Industrialized Exploitation: The Dark Web Economy Helps Attacks Scale Up
  - 6. Emerging Threats: Supply Chain and AI Leakage Risks
- **Chapter 5: Vulnerability Handling Recommendations**
- **Chapter 6: Conclusion**
- **Chapter 7: QiAnXin Vulnerability Intelligence Service Subscription**

---

# Chapter 1: 2025 Mid-Year Vulnerability Landscape Analysis

## 1. Vulnerability Counts and Trends

In the first half of 2025, cybersecurity vulnerabilities showed three features: **counts kept rising, the share of high-severity vulnerabilities grew, and the exploitation window became much shorter**. Monitoring data from the QiAnXin Security Monitoring and Response Center (also called QiAnXin CERT) recorded 23351 new vulnerabilities. High and critical vulnerabilities totaled 10154, or 43.5% of the total. In the second week of June alone (June 9-15), 464 vulnerabilities were recorded, of which 222 were high-severity (47.8%). **These numbers show that the systemic security risk in cyberspace is getting deeper, and the threat landscape remains serious.**

Using QiAnXin CERT's multi-dimensional screening process, 5498 vulnerabilities with high potential threat were manually analyzed. QiAnXin CERT considers 683 vulnerabilities this year worthy of close attention[^1], 179 vulnerabilities met the standard for a security risk advisory[^2], and 21 of them received in-depth analysis[^3].

| Metric | Value |
|---|---|
| New vulnerabilities detected by the QiAnXin Security Monitoring and Response Center | 23351 |
| Share of high and critical vulnerabilities in the total | 43.5% |
| High-severity vulnerabilities that triggered manual analysis | 5498 |
| Vulnerabilities worthy of close attention this year | 683 |
| Vulnerabilities that met the QiAnXin CERT standard for a security risk advisory | 179 |
| Vulnerabilities given in-depth analysis | 21 |

**Figure 1-1 New vulnerabilities per month, mid-2025** (the original caption reads "New vulnerability entries per month in the QiAnXin CERT vulnerability database, 2024"; unit: count)

| Month | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| New vulnerabilities | 4207 | 3792 | 4188 | 4200 | 4264 | 2570 |

In the first half of 2025, vulnerability counts grew steadily. As of June, new vulnerabilities reached 23351, up 14.0% from the same period last year. This growth continues the rise in vulnerability counts in recent years, and shows that as the technology ecosystem becomes more complex, more hidden security weaknesses in software and systems are found.

[^1]: QiAnXin vulnerability intelligence page: https://ti.qianxin.com/vulnerability/list
[^2]: Vulnerability risk advisory page: https://ti.qianxin.com/vulnerability/notice-list
[^3]: In-depth vulnerability analysis report page: https://ti.qianxin.com/vulnerability/deep-analysis-report

## 2. Vulnerability Type Distribution and Threat Analysis

**Code execution, information disclosure and privilege escalation are still the core vulnerability types that attackers exploit, the same as last year.**

New vulnerabilities in the first half of 2025 are classified by threat type in Figure 1-2:

**Figure 1-2 Vulnerability threat type ranking**

| Threat type | Count |
|---|---|
| Code execution | 13613 |
| Information disclosure | 7791 |
| Denial of service | 7353 |
| Authentication bypass | 2516 |
| Privilege escalation | 1286 |
| Security feature bypass | 771 |
| Command execution | 565 |

The three types with the largest share of vulnerabilities were code execution, information disclosure and denial of service. RCE vulnerabilities have always been a main focus of attackers because they are extremely harmful. In the first half of 2025, RCE vulnerabilities were disclosed in many critical application systems and middleware. Attackers can send crafted requests to execute arbitrary code remotely without authorization and get system privileges. The outbreak of these vulnerabilities shows weaknesses in application systems in areas such as input validation and access control. SQL injection vulnerabilities were still frequent in the first half of the year, mainly in Chinese domestic OA systems and enterprise resource planning (ERP) systems. By count, SQL injection vulnerabilities caused 40 data breach incidents in the first half of the year, which brought large financial losses and reputational damage to enterprises.

## 3. Distribution of Affected Vendors and Industries

The 23351 new vulnerabilities in the first half of 2025 are broken down by affected vendor in Figure 1-3:

**Figure 1-3 Share of vulnerabilities by affected vendor**

| Vendor | Share |
|---|---|
| Other | 80.11% |
| Linux | 6.24% |
| Amazon | 4.26% |
| Microsoft | 2.02% |
| WordPress | 1.64% |
| Open-source projects | 1.58% |
| Apple | 1.25% |
| Adobe | 1.24% |
| Google | 0.74% |
| IBM | 0.51% |
| Oracle | 0.42% |

The ten vendors with the largest share of vulnerabilities were: Linux, Amazon, Microsoft, WordPress, open-source projects, Apple, Adobe, Google, IBM and Oracle. Vendors such as Linux, Microsoft and Apple have many vulnerabilities, and because they release security patches on a regular schedule, they are necessarily a focus of vulnerability handling. Enterprises use more and more open-source software and applications, so these get more attention. Network devices deployed at the network edge play an important role in attack and defense operations, so security researchers pay close attention to them.

Of the new vulnerabilities in mid-2025, 218 have no matching CVE ID on NVD and are not recorded in foreign vulnerability databases; these are vulnerabilities in Chinese domestic software, and their share is shown in Figure 1-4. These vulnerabilities are especially common in OA systems and network devices. Affected industries include government agencies (the main target of APT attacks), finance (frequent exploitation of high-severity vulnerabilities), and energy and critical infrastructure (an area of close attacker attention). These vulnerabilities are a high threat; if attack groups backed by foreign states exploit them, the security results will be very serious.

**Figure 1-4 Share of new Chinese domestic software vulnerabilities, mid-2025**: Chinese domestic software vulnerabilities 9.3%

> Note: 218 / 23351 is about 0.93%. The "9.3%" in the figure is probably a misplaced decimal point; it is transcribed here as in the original figure.

## 4. Share of Key Vulnerabilities

QiAnXin marks as "key vulnerabilities" those that are 0-day, APT-related, exploited in the wild, or have a public exploit/PoC, and that affect widely used software. Technical details or proof-of-concept code for these vulnerabilities are public on the internet, or in-the-wild exploitation has been found, and the affected products are widely deployed. Overall, their threat level is relatively high and they need close attention.

In mid-2025, QiAnXin CERT marked 182 key vulnerabilities, 0.78% of new vulnerabilities in the first half of 2025; 407 vulnerabilities had a public exploit/PoC, 1.74% of new vulnerabilities in the first half of 2025; 86 vulnerabilities were found exploited in the wild, 0.36% of new vulnerabilities in the first half of 2025; 7 were 0-day vulnerabilities, 0.03% of new vulnerabilities in the first half of 2025; and 1 was APT-related, 0.01% of new vulnerabilities in the first half of 2025. The share of each category among new vulnerabilities in mid-2025 is shown in Figure 1-5:

**Figure 1-5 Share of each key vulnerability category among new vulnerabilities for the year**

| Category | Share |
|---|---|
| Vulnerabilities with public exploit/PoC | 1.74% |
| Key vulnerabilities | 0.78% |
| Vulnerabilities exploited in the wild | 0.36% |
| 0-day vulnerabilities | 0.03% |
| APT-related vulnerabilities | 0.01% |

## 5. Vulnerability Tag Distribution

To manage the risk from vulnerabilities more effectively, QiAnXin vulnerability intelligence has built a full mechanism to integrate multi-dimensional vulnerability information and label attributes. It uses tags such as "key vulnerability", "exploited in the wild", "public PoC", "exposure scale", "Botnet type", "attacker name" and "vulnerability alias" to label attributes such as the deployment count of affected systems, whether technical details are public, whether exploit tools or proof-of-concept code (PoC) exist, whether exploitation in the wild has occurred, and whether known exploit kits or large Botnets have integrated the vulnerability as a way to take control of systems. The tag categories covered are shown in Figure 1-6:

**Figure 1-6 Vulnerability tag word cloud**

- Prominent tags: verified by QiAnXin CERT, public PoC, public technical details, public exploit, CISA KEV, weaponized, exploited in the wild (found by QiAnXin), key vulnerability, 0-day vulnerability, 10K-scale, 100K-scale, 1M-scale, 10M-scale
- Attacker, malware and vulnerability alias tags: WHIRLPOOL, SUBMARINE, Storm-0324, UNC4857, TA-505, Nokoyawa, Zenbleed, FROZENBARENTS, Cuba Ransomware, GraphicalProton, LocalPotato, Citrix Bleed, Andariel, Storm-0978, HelloKitty, BlueDelta, Triangulation, BLASTPASS, Fighting Ursa, UNC3886, Looney-Tunables, FIN11, SandWorm, IceFire, SEASPY, DreamBus, Metasploit, APT33, APT29, Condi, Leviathan, Saaiwc, Downfall, Cactus, Lazarus, TA422, Bitter, GoTitan, Bl00dy, Void Rabisu, C3RB3R, Clop, Magniber, FIN7, APT28, Akira, Buhti, h2miner, LockBit 3.0, Forest Blizzard, Pegasus, AndoryuBot, Migraine, OceanLotus, CL0P, LockBit, Kinsing, Mirai, IZ1H9, Predator, Cerber, Reptar, Andariel Group, Terrapin, Mint Sandstorm, Evil MinIO, Earth Lusca, Fancy Bear, Sidecopy, Peach Sandstorm, CorePlague, DirtyNIB, Mythic, FROZENLAKE, Onyx Sleet, RomCom, ThemeBleed, UAC-0057, XORtigate, UNC4841, StackRot, UNC2970, PLUTONIUM, STRONTIUM, TellYouThePass, Winter Vivern

## 6. Top 10 Vulnerabilities by Popularity

Based on QiAnXin CERT's comprehensive vulnerability monitoring data, the top 10 vulnerabilities by public attention in the first half of 2025 are as follows:

| Rank | Vulnerability name | Vulnerability ID | Severity | Remediation |
|---|---|---|---|---|
| 1 | Apache Tomcat remote code execution vulnerability | CVE-2025-24813 | High | Users should upgrade to the latest version as soon as possible: Apache Tomcat >= 11.0.3, Apache Tomcat >= 10.1.35, Apache Tomcat >= 9.0.99 |
| 2 | Windows File Explorer spoofing vulnerability | CVE-2025-24071 | High | Install the patch |
| 3 | Foxmail for Windows remote code execution vulnerability | QVD-2025-13936 | High | The Windows Foxmail official website (https://www.foxmail.com/win) has been updated. All affected Windows users can complete the security fix through the automatic update mechanism or by manually upgrading to the latest version. |
| 4 | Google Chrome out-of-bounds read/write vulnerability | CVE-2025-5419 | High | Users should upgrade to the latest version as soon as possible: Google Chrome(Windows/Mac) >= 137.0.7151.68/.69, Google Chrome(Linux) >= 137.0.7151.68 |
| 5 | Google Chrome sandbox escape vulnerability | CVE-2025-2783 | High | Users should upgrade to the latest version as soon as possible: Google Chrome(Windows) >= 134.0.6998.177/.178 |
| 6 | Windows SMB privilege escalation vulnerability | CVE-2025-33073 | High | Install the patch |
| 7 | VMware ESXi multiple high-severity vulnerabilities | CVE-2025-22224 / CVE-2025-22225 / CVE-2025-22226 | High | Users should upgrade to the latest version as soon as possible: VMware ESXi 8.0 >= ESXi80U3d-24585383 \| ESXi80U2d-24585300, VMware ESXi 7.0 >= ESXi70U3s-24585291, VMware Workstation 17.x >= 17.6.3, VMware Fusion 13.x >= 13.6.3, VMware Cloud Foundation 5.x >= async patch ESXi80U3d-24585383, VMware Cloud Foundation 4.5.x >= async patch ESXi70U3s-24585291, VMware Telco Cloud Platform 5.x, 4.x, 3.x, 2.x >= KB389385, VMware Telco Cloud Infrastructure 3.x, 2.x >= KB389385 (the text in this cell of the original figure is very small; version numbers are transcribed as far as they can be read) |
| 8 | Zabbix groupBy SQL injection vulnerability | CVE-2024-36465 | High | Affected users should upgrade to the latest version: Zabbix 7.0.\* >= 7.0.8rc2, Zabbix 7.2.\* >= 7.2.2rc1, Zabbix 7.4.0alpha1 |
| 9 | Ingress NGINX Controller remote code execution vulnerability | CVE-2025-1974 | High | Affected users should upgrade to the latest version: ingress-nginx v1.12.1, ingress-nginx v1.11.5 |
| 10 | Linux local privilege escalation exploit chain | CVE-2025-6018 / CVE-2025-6019 | High | The vendor has released fixed versions. openSUSE Leap 15 and SUSE Linux Enterprise 15 users should update PAM-related components immediately; the vendor has also released a fixed version of libblockdev, and users should update according to their system type. |

Among the top 10 vulnerabilities by overall public attention in the first half of the year, the most popular was the Apache Tomcat remote code execution vulnerability (CVE-2025-24813). When the application's DefaultServlet has write enabled (disabled by default), Tomcat's default session persistence mechanism and storage location are used, and a dependency library contains a deserialization exploit chain, an unauthenticated attacker can execute malicious code and get server privileges. Because of the wide impact of this vulnerability, affected users should upgrade to Apache Tomcat v11.0.3, v10.1.35 or v9.0.99.

## 7. Most Dangerous CWE Types, Mid-2025

CWE is a list of common software weaknesses or flaws in code, design or architecture that can lead to vulnerabilities; the vulnerabilities themselves are listed in the Common Vulnerabilities and Exposures (CVE) database. Some vulnerabilities are often easy to find and exploit, and they let attackers steal data, take full control of systems or stop applications from running. CWEs are the root causes of these vulnerabilities.

To define the severity levels of software weaknesses, in the first half of 2025 QiAnXin CERT collected the year's 9880 high and critical vulnerabilities and derived a list of the most dangerous CWEs for reference. The ranking of the most dangerous CWEs of mid-2025 is shown in Figure 1-7. This ranking gives reliable information to developers and security professionals, and also gives enterprises and companies guidance for security strategy.

Among the 9880 high and critical vulnerabilities, SQL injection, also called "Improper Neutralization of Special Elements used in an SQL Command" (CWE-89), held first place, with 1502 vulnerabilities, 15.20% of the total. In the first half of 2025, SQL injection was still an important and seriously threatening cybersecurity problem.

Cross-site scripting, also called "Improper Neutralization of Input During Web Page Generation" (CWE-79), was second, with 1040 vulnerabilities, 10.53% of the total. It held a core position in mid-2025, mainly because of its wide attack range, its chain effects with other high-severity vulnerabilities, and the difficulty of defending against it.

Third was cross-site request forgery (CWE-352), with 532 vulnerabilities, 5.38% of the total.

> Note: The total of high and critical vulnerabilities here is 9880, which does not match the 10154 in section 1. It is transcribed here as in the original.

**Figure 1-7 Most dangerous CWE ranking, mid-2025** (in the order shown in the figure; the figure gives no values, and the counts in parentheses come from the body text)

1. SQL injection (CWE-89) — 1502
2. Cross-site scripting (CWE-79) — 1040
3. Cross-site request forgery (CWE-352) — 532
4. Buffer overflow (CWE-120)
5. Out-of-bounds read/write (CWE-119)
6. Improper data validation (CWE-20)
7. Stack overflow (CWE-121)
8. Use-after-free (CWE-119) (as in the original figure; use-after-free is usually CWE-416)
9. Improper limitation of a pathname (CWE-22)
10. Deserialization error (CWE-502)
11. Improper access control (CWE-284)
12. PHP remote file inclusion (CWE-98)
13. Unauthorized access (CWE-862)
14. Arbitrary file upload (CWE-434)
15. Command injection (CWE-77)

Review this list and use it to inform your software security strategy. Prioritizing these weaknesses in development and procurement helps prevent vulnerabilities at the core of the software lifecycle.

## 8. Timeliness of Vulnerability Remediation

Average time to fix a vulnerability in the first half of 2025: 39.6 days, 12% shorter than in 2024. 0-day remediation fell short: of the seven 0-day vulnerabilities, 40% took more than 20 days to fix, and some were exploited before disclosure. Gap between disclosure and exploitation: 50% of vulnerabilities were exploited within 3 days of becoming public.

Notably, among new vulnerabilities in the first half of 2025, 23351 vulnerabilities had CVE IDs. Of these, 23121 vulnerabilities with CVE IDs were found and recorded through QiAnXin CERT's monitoring of first-hand sources before NVD (National Vulnerability Database, the US national vulnerability database) recorded them. This is 27.7% of all vulnerabilities with CVE IDs this year, and on average vulnerabilities were rated about 52.1% faster than NVD. With QiAnXin CERT's multi-source aggregation technology, vulnerability information is captured as soon as the vendor publishes a security advisory, and analysts triage it and add it to the database. The share faster than NVD is shown in Figure 1-8 and Figure 1-9:

**Figure 1-8 Share of vulnerabilities recorded faster than NVD**

| Category | Share | Count |
|---|---|---|
| Faster than NVD | 27.73% | 88701 |
| Remainder | 72.27% | 231211 |

**Figure 1-9 Share of vulnerabilities rated faster than NVD**

| Category | Share |
|---|---|
| Faster than NVD | 52.07% |
| Remainder | 47.93% |

> Note: The "23121" and "27.7%" in the body text and the counts in Figure 1-8 (88701 / 231211) do not match. All values are transcribed here as in the original.

Timely vulnerability discovery is critical in cybersecurity. It directly affects the data security, business continuity and reputation of organizations and individuals. The earlier a vulnerability is found, the smaller the window attackers have to exploit it. Timely discovery reduces attackers' opportunities. Once an asset is confirmed to have a relevant vulnerability, the organization can act quickly, such as patching, updating systems or applying temporary mitigations, to stop potential attacks. Timely remediation reduces the damage from data breaches, service outages and other security incidents, and so lowers the related financial cost and reputational loss.

---

# Chapter 2: Analysis of Major Vulnerability Cases

This chapter reviews the high-risk vulnerabilities linked to the most significant cybersecurity incidents of the first half of 2025. Threat actors have already used these vulnerabilities in cyberattacks, and exploit code for some of them is public on the internet. The threat level is very high, so these vulnerabilities need close attention and priority patching. Prioritizing vulnerability handling based on threat intelligence makes threat elimination much more efficient.

## 1. Hacker Groups Launch Targeted Brute-Force Attacks on Apache Tomcat Manager Panels

### Incident description

Starting on June 5, GreyNoise analysts observed two brute-force campaigns that targeted the Apache Tomcat Manager interface and tried to access Tomcat services over the internet.

By default, Tomcat Manager is configured to allow access only from localhost (127.0.0.1), with no preconfigured credentials and no remote access. But when it is exposed online, the web application can become a target for attackers. The first campaign used nearly 300 unique IP addresses, most of them flagged as malicious, to try to log in to exposed instances. The second used 250 malicious IP addresses to launch brute-force attacks against the Tomcat Manager web application. The threat actors used automated tools to test thousands or even millions of possible credentials.

Researchers said that this attack is very simple to execute and needs no authentication. The only requirement is that Tomcat uses file-based session storage, which is common in many deployments. Worse, base64 encoding lets the exploit bypass most traditional security filters, which makes detection difficult.

Active exploitation has been observed worldwide, and attackers mainly target systems in the United States, Japan, India, South Korea and Mexico.

### Related vulnerabilities

**1. Apache Tomcat Remote Code Execution Vulnerability (CVE-2025-24813)**

| Item | Details |
|---|---|
| Affected versions | 11.0.0-M1 <= Apache Tomcat <= 11.0.2; 10.1.0-M1 <= Apache Tomcat <= 10.1.34; 9.0.0.M1 <= Apache Tomcat <= 9.0.98 |
| Exposure scale | Tens of millions |
| Impact | An unauthenticated attacker can execute malicious code and get server privileges. |
| Remediation | Disable partial PUT: in conf/web.xml, set the allowPartialPut parameter to false, and restart Tomcat to apply the configuration.; Strictly control DefaultServlet write permissions: make sure that readonly=true, block all unauthorized PUT/DELETE requests, and allow only trusted sources to access restricted directories.; Check the application's dependency libraries. |

## 2. Hackers Exploit Windows WebDAV 0-Day to Deliver Malware

### Incident description

Since March 2025, an APT hacker group called "Stealth Falcon" has exploited a Windows WebDAV RCE vulnerability in 0-day attacks against defense and government organizations in Turkey, Qatar, Egypt and Yemen. Stealth Falcon (also known as "FruityArmor") is an APT (advanced persistent threat) group known for cyber-espionage attacks on organizations in the Middle East.

When a .url file sets its WorkingDirectory to a remote WebDAV path, built-in Windows tools can be tricked into executing a malicious executable from that remote location instead of the legitimate location.

This lets attackers force devices to remotely execute arbitrary code from WebDAV servers that they control, without dropping malicious files locally, which makes their operations stealthy and hard to detect.

### Related vulnerabilities

**1. Web Distributed Authoring and Versioning (WEBDAV) Remote Code Execution Vulnerability (CVE-2025-33053)**

| Item | Details |
|---|---|
| Affected versions | Windows Server 2022, 23H2 Edition (Server Core installation); Windows 11 Version 23H2 for x64-based Systems; Windows 11 Version 23H2 for ARM64-based Systems; Windows Server 2025 (Server Core installation); Windows 10 Version 22H2 for 32-bit Systems; Windows 10 Version 22H2 for ARM64-based Systems; Windows 10 Version 22H2 for x64-based Systems; Windows 11 Version 22H2 for x64-based Systems; Windows 11 Version 22H2 for ARM64-based Systems; Windows 10 Version 21H2 for x64-based Systems; Windows Server 2012 R2 (Server Core installation); Windows Server 2012 R2; Windows Server 2012 (Server Core installation); Windows Server 2012; Windows Server 2008 R2 for x64-based Systems Service Pack 1 (Server Core installation); Windows Server 2008 R2 for x64-based Systems Service Pack 1; Windows Server 2008 for x64-based Systems Service Pack 2 (Server Core installation); Windows Server 2008 for x64-based Systems Service Pack 2; Windows Server 2008 for 32-bit Systems Service Pack 2 (Server Core installation); Windows Server 2008 for 32-bit Systems Service Pack 2; Windows Server 2016 (Server Core installation); Windows Server 2016; Windows 10 Version 1607 for x64-based Systems; Windows 10 Version 1607 for 32-bit Systems; Windows 10 for x64-based Systems; Windows 10 for 32-bit Systems; Windows Server 2025; Windows 11 Version 24H2 for x64-based Systems; Windows 11 Version 24H2 for ARM64-based Systems; Windows 10 Version 21H2 for ARM64-based Systems; Windows 10 Version 21H2 for 32-bit Systems; Windows Server 2022 (Server Core installation); Windows Server 2022; Windows Server 2019 (Server Core installation); Windows Server 2019; Windows 10 Version 1809 for x64-based Systems; Windows 10 Version 1809 for 32-bit Systems |
| Exposure scale | Tens of millions |
| Impact | A remote attacker can trick a victim into clicking a specially crafted link and execute arbitrary code on the system. |
| Remediation | The vendor has released security patches. Affected users can download the corresponding patch updates from the vendor, or update the system manually. |

## 3. First Chrome 0-Day of 2025 Exploited in Espionage Campaign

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

## 4. Disclosure Drama Overshadows CrushFTP Exploitation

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

## 5. Popular Front-End Tool Vite Hit by Four Arbitrary File Read Vulnerabilities in a Row

### Incident description

In March 2025, four arbitrary file read vulnerabilities were disclosed one after another in Vite, a popular open-source front-end tool. The series of vulnerabilities came from flaws in the file access control mechanism of the Vite development server and from incomplete patches. Attackers repeatedly bypassed the server.fs.deny restriction with different parameter combinations, path constructions or special characters, and illegally accessed sensitive files outside the project root directory. Vite is widely used in Vue.js project development, and hundreds of thousands of exposed at-risk assets exist in China. Users should check their systems and put protections in place as soon as possible.

### Related vulnerabilities

**1. Vite Arbitrary File Read Vulnerability (CVE-2025-30208)**

| Item | Details |
|---|---|
| Affected versions | 6.2.0 <= Vite <= 6.2.2; 6.1.0 <= Vite <= 6.1.1; 6.0.0 <= Vite <= 6.0.11; 5.0.0 <= Vite <= 5.4.14; Vite <= 4.5.9 |
| Exposure scale | Hundreds of thousands |
| Impact | An attacker can exploit this vulnerability to get sensitive information such as source code, SSH keys, database accounts and user data, which can cause serious consequences such as system data leakage. |
| Remediation | Affected users should upgrade to the latest versions: Vite 6.2.3, 6.1.2, 6.0.12, 5.4.15, 4.5.10. Restrict access to the development server, for example by disabling server.host or binding it to a specific IP address, to reduce the attack surface. |

**2. Vite Arbitrary File Read Vulnerability (CVE-2025-31125)**

| Item | Details |
|---|---|
| Affected versions | 6.2.0 <= Vite <= 6.2.3; 6.1.0 <= Vite <= 6.1.2; 6.0.0 <= Vite <= 6.0.12; 5.0.0 <= Vite <= 5.4.15; Vite <= 4.5.10 |
| Exposure scale | Hundreds of thousands |
| Impact | An attacker can exploit this vulnerability to get sensitive information such as source code, SSH keys, database accounts and user data, which can cause serious consequences such as system data leakage. |
| Remediation | Affected users should upgrade to the latest versions: Vite 6.2.4, 6.1.3, 6.0.13, 5.4.16, 4.5.11. Restrict access to the development server, for example by disabling server.host or binding it to a specific IP address, to reduce the attack surface. |

**3. Vite Arbitrary File Read Vulnerability (CVE-2025-31486)**

| Item | Details |
|---|---|
| Affected versions | 6.2.0 <= Vite <= 6.2.4; 6.1.0 <= Vite <= 6.1.3; 6.0.0 <= Vite <= 6.0.13; 5.0.0 <= Vite <= 5.4.16; Vite <= 4.5.11 |
| Exposure scale | Hundreds of thousands |
| Impact | An attacker can exploit this vulnerability to get sensitive information such as source code, SSH keys, database accounts and user data, which can cause serious consequences such as system data leakage. |
| Remediation | Affected users should upgrade to the latest versions: Vite 6.2.5, 6.1.4, 6.0.14, 5.4.17, 4.5.12. Restrict access to the development server, for example by disabling server.host or binding it to a specific IP address, to reduce the attack surface. |

**4. Vite Arbitrary File Read Vulnerability (CVE-2025-32395)**

| Item | Details |
|---|---|
| Affected versions | 6.2.0 <= Vite <= 6.2.5; 6.1.0 <= Vite <= 6.1.4; 6.0.0 <= Vite <= 6.0.14; 5.0.0 <= Vite <= 5.4.17; Vite <= 4.5.12 |
| Exposure scale | Hundreds of thousands |
| Impact | An attacker can exploit this vulnerability to get sensitive information such as source code, SSH keys, database accounts and user data, which can cause serious consequences such as system data leakage. |
| Remediation | Affected users should upgrade to the latest versions: Vite 6.2.6, 6.1.5, 6.0.15, 5.4.18, 4.5.13. Restrict access to the development server, for example by disabling server.host or binding it to a specific IP address, to reduce the attack surface. |

## 6. Critical "IngressNightmare" Vulnerabilities Endanger Kubernetes Environments

### Incident description

Kubernetes maintainers have released patches for four critical vulnerabilities in the Ingress NGINX Controller. These vulnerabilities affect 6,500 clusters (41% of all internet-facing container orchestration clusters), including clusters used by several Fortune 500 companies.

These vulnerabilities let remote, unauthenticated attackers execute arbitrary commands in affected environments and take full control of Kubernetes clusters. Three of the vulnerabilities (CVE-2025-24514, CVE-2025-1097 and CVE-2025-1098) let attackers inject arbitrary NGINX configuration directives on affected systems, including custom routing rules and security settings. But to achieve remote code execution, an attacker must combine any one of these three vulnerabilities with the fourth vulnerability, CVE-2025-1974.

The four vulnerabilities specifically affect the admission controller component of the NGINX Controller for Kubernetes. This component validates and/or modifies incoming Ingress objects and other resources before the API server processes them. CVE-2025-1974 means that anything on the Pod network can very likely take over your Kubernetes cluster without any credentials or administrative access. In many common cases, all workloads in a cloud VPC, and even anyone connected to the corporate network, can access the Pod network! This is a very serious situation.

### Related vulnerabilities

**1. Ingress NGINX Controller Remote Code Execution Vulnerability (CVE-2025-1974)**

| Item | Details |
|---|---|
| Affected versions | ingress-nginx <= 1.12.0; ingress-nginx <= 1.11.4 |
| Exposure scale | Tens of thousands |
| Impact | An attacker can exploit this vulnerability to execute code remotely, get sensitive information in the cluster, and even take full control of the cluster. |
| Remediation | Upgrade ingress-nginx to v1.11.5, v1.12.1 or any later version. Before upgrading, you can mitigate this vulnerability by setting the "enable-annotation-validation" CLI parameter to "true". |

---

# Chapter 3: Analysis of Key Vulnerability Categories

> Note: the sections in the body of this chapter are "1. Vulnerability Exploitation and Trends", "2. 0-Day Vulnerabilities" and so on, which does not match the numbering in the table of contents (where the list starts with "1. 0-Day Vulnerabilities"). This transcription follows the body.

## 1. Vulnerability Exploitation and Trends

In 2021, the United States identified "publicly exploited vulnerabilities" as the top threat to cybersecurity and created the Known Exploited Vulnerabilities (KEV) catalog for this reason. The catalog requires all federal agencies to give priority to patching these vulnerabilities, which quickly reduces the real-world attack surface. Because this approach works well, the KEV catalog soon became the globally recognized indicator of "vulnerabilities exploited in the wild", and it helps organizations of all types set priorities for vulnerability remediation. The analysis below uses data from KEV and the QiAnXin CERT vulnerability database to examine exploitation over the last five years and forecast the vulnerability landscape for the second half of 2025.

Over the last five years, total exploitation followed an "inverted V" shape: it peaked in 2022 and then fell for three consecutive years. The data for the first half of 2025 shows that legacy risk is stabilizing, but three trends are clear: 0-day exploitation is becoming stealthier, more mobile-focused and more supply-chain-based. Counting the CVE ID years of the vulnerabilities in the KEV catalog shows that the number of exploited vulnerabilities peaked in 2022. Before 2022, the total number of exploited vulnerabilities increased; 2022 was the historical peak, and the number then fell for three consecutive years. The total for 2025 H1 is already less than 60% of the 2022 total. By the first half of 2025, vulnerability governance was starting to show results. The KEV catalog total is expected to rebound slightly in the second half of 2025, but ransomware exploitation will continue to favor "quality over quantity". CISA makes coordinated vulnerability governance an important task. Through a series of measures such as coordinated vulnerability disclosure (CVD), vulnerability disclosure policies (VDP) and related binding operational directives (BOD), together with greater vendor attention to vulnerabilities, legacy vulnerabilities have been brought under control quickly. Figure 3-1 shows exploitation in the KEV catalog over the last five years:

**Figure 3-1 Exploitation in the KEV Catalog over the Last Five Years**

| Year | KEV vulnerabilities disclosed per year | Ransomware-exploited vulnerabilities disclosed per year |
|---|---|---|
| 2021 | 311 | 75 |
| 2022 | 555 | 123 |
| 2023 | 187 | 43 |
| 2024 | 186 | 32 |
| 2025 H1 | 140 | 14 |

As of the first half of 2025, the KEV catalog contains 287 vulnerabilities known to be exploited by ransomware. Their number follows the overall trend and peaked in 2022. As large ransomware groups are tracked and disrupted worldwide, the number of vulnerabilities exploited by ransomware has fallen at the same time. This change is a result of coordinated action by international law enforcement agencies, but ransomware attacks are still the main threat. As the global crackdown on ransomware groups continues, these groups may give priority to vulnerabilities that give effective access, to make their attacks more efficient.

Figure 3-2 shows the top ten affected vendors, based on an analysis of the 1379 vulnerabilities in the KEV catalog as of the first half of 2025. In the first half of 2025, the KEV catalog added 140 vulnerabilities. Microsoft and Apple had the most vulnerabilities, and their main affected products were the Windows operating system and iOS/iPadOS.

**Figure 3-2 Vendor Ranking in the KEV Catalog, First Half of 2025** (the growth ratio is shown as a line with no labeled values in the figure; the values here are approximate readings from the figure)

| Vendor | Total | Growth over last three years | Growth ratio (approx.) |
|---|---|---|---|
| Microsoft | 335 | 87 | ~130 |
| Apple | 83 | 34 | ~190 |
| Cisco | 76 | 15 | ~95 |
| Adobe | 74 | 15 | ~95 |
| Google | 69 | 19 | ~142 |
| Oracle | 39 | 10 | ~125 |
| Apache | 38 | 13 | ~165 |
| Ivanti | 30 | 21 | ~333 |
| VMware | 26 | 10 | ~185 |
| D-Link | 21 | 9 | ~208 |

Across all catalog data, Microsoft has the most serious exploitation, with as many as 335 known exploited vulnerabilities, followed by Apple (83), Cisco (76), Adobe (74) and Google (63). In terms of growth, Apple, Ivanti and Google grew significantly, and Ivanti grew by more than 70% over three years. Exploitation of Cisco, Adobe, Oracle, Apache and others has eased in recent years; their exploitation is relatively serious for vulnerabilities with CVE IDs from 2022 and earlier.

> Note: the text gives 63 for Google and the figure gives 69; both are transcribed as in the original.

In terms of affected products, as Figure 3-3 shows, the number of known exploited vulnerabilities peaked in 2022, which became a key turning point in vulnerability trends. In the first half of 2025, QiAnXin CERT monitoring found that operating systems and browsers were still the most affected products, and this will continue to affect the second half of 2025.

**Figure 3-3 Product Distribution in the KEV Catalog, First Half of 2025** (stacked by 2021, 2022, 2023, 2024 and the first half of 2025; the figure has no labeled values, and the total heights are approximate readings from the figure)

| Product | Cumulative total (approx.) |
|---|---|
| Windows | ~151 |
| iOS/iPados | ~64 |
| Chromium V8 | ~36 |
| Flash Player | ~34 |
| Internet Explorer | ~32 |
| Win32k | ~27 |
| Kernel | ~26 |
| Office | ~25 |
| Exchange Server | ~7 |
| ColdFusion | ~15 |

Microsoft's Windows operating system has the most known exploited vulnerabilities, and the number has grown steadily in recent years. Win32k is a key component of the Windows kernel, and its exploitation was concentrated in 2022 and earlier. Several high-severity 0-day vulnerabilities in Exchange Server were widely exploited in 2021 and 2022 and were a serious threat to users worldwide. Up to 2024, vulnerabilities in Exchange Server and related components were still a main focus for attackers.

Changes in mainstream browser use in recent years moved the focus of browser exploitation from Internet Explorer to Google Chrome. Internet Explorer, the former mainstream browser, has many historically exploited vulnerabilities, but after 2022 the number of newly exploited vulnerabilities is close to 0. Exploited vulnerabilities in the Chromium V8 browser engine began to increase quickly in 2021, and since then their share of exploited vulnerabilities each year has stayed relatively stable. The engine is also a "favorite" of attackers and APT groups.

## 2. 0-Day Vulnerabilities

0-day attacks have become a standard weapon for hackers. In the first half of 2025, QiAnXin CERT recorded 7 new 0-day vulnerabilities. Exploitation in the wild was captured for 85.7% of them, and public exploits/PoCs were found for 57.1%. For nearly one third of the 0-day vulnerabilities exploited in the wild, no public exploit code was detected: the code stayed private and only certain APT groups or individuals used it. Vendors, however, take 1-2 weeks on average to fix a vulnerability, so it is urgent to shorten the time gap during which attackers hold a 0-day.

This section reviews some of the most impactful 0-day vulnerabilities of the first half of 2025. Exploitation in the wild was captured for 6 of them, or 85.7%, as shown in Figure 3-4. This clearly shows that 0-days are highly destructive and extremely hard to defend against, which makes them the best attack weapon for threat actors.

**Figure 3-4 Proportion of 0-days with exploitation in the wild captured**: exploited in the wild 85.7%

Of the 7 most impactful 0-day vulnerabilities investigated this year, vulnerabilities or vulnerability combinations that enable remote command execution account for 71.4%, more than half. This type of vulnerability usually has the highest severity and can be used to take full control of the affected system. The distribution of 0-day vulnerability effects is shown in Figure 3-5:

**Figure 3-5 Distribution of 0-day vulnerability effects**

| Type | Proportion |
|---|---|
| Remote command execution vulnerabilities | 71.4% |
| Other vulnerability types | 28.6% |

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

## 3. Vulnerabilities Exploited in the Wild

Several QiAnXin products can detect in-the-wild attacks on vulnerabilities. With visibility from its own data, QiAnXin can observe the attack activity of many APT groups and cybercrime gangs and quickly learn how vulnerabilities are exploited in the wild. In the first half of 2025, QiAnXin observed the following data:

| Metric | Value |
|---|---|
| 1. Vulnerabilities detected as actually exploited | 500+ |
| 2. Exploitation attempts exceeded | 10 million |
| 3. Attacking IP addresses captured, approx. | 400,000 |

Of these 500+ actually exploited vulnerabilities, 86 were newly disclosed in the first half of 2025. They cover a wide range of operating systems and applications. The top ten are Mircrosoft, Apple, Ivanti, Chinese domestic software, Fortinet, Google, VMware, open-source projects, Palo Alto Networks and SonicWall. The vendor ranking by number of vulnerabilities exploited in the wild in the first half of 2025 is shown in Figure 3-6:

**Figure 3-6 Vendor ranking by number of vulnerabilities exploited in the wild, mid-2025** (the figure shows no values; these are approximate values estimated from bar lengths)

| Vendor | Vulnerabilities exploited in the wild (approx.) |
|---|---|
| Mircrosoft (spelling as in the original) | ~19 |
| Apple | ~7 |
| Ivanti | ~6 |
| Chinese domestic software | ~4 |
| Open-source projects | ~3 |
| VMware | ~3 |
| Google | ~3 |
| Fortinet | ~3 |
| SonicWall | ~2 |
| Palo Alto Networks | ~2 |

Further analysis of these actually exploited vulnerabilities gives the following conclusions:

Remote vulnerabilities account for 89.5% and local vulnerabilities for only 10.5%. The threat types of vulnerabilities exploited in the wild are shown in Figure 3-7:

**Figure 3-7 Remote/local distribution of vulnerabilities exploited in the wild**: remote vulnerabilities 89.5%; local vulnerabilities 10.5%

Of the vulnerabilities known to be exploited in the first half of 2025, vulnerabilities or vulnerability combinations that allow remote command execution account for 52.5%, more than half. These vulnerabilities are usually very dangerous and can be used to take full control of affected systems. Data leakage vulnerabilities account for 22.5%, and they are mainly used to steal sensitive information. Privilege escalation vulnerabilities are mostly local and account for 10.0%. Attackers can exploit them to get higher privileges on affected systems. The distribution of threat types of vulnerabilities exploited in the wild is shown in Figure 3-8:

**Figure 3-8 Distribution of threat types of vulnerabilities exploited in the wild (share by exploitation effect)**

| Type | Share |
|---|---|
| Remote command execution vulnerabilities | 52.5% |
| Data leakage vulnerabilities | 22.5% |
| Other vulnerability types | 15% |
| Privilege escalation vulnerabilities | 10% |

For vulnerabilities known to be exploited in the first half of 2025, the average time between public disclosure and the first detected exploitation in the wild was 16 days, which is even shorter than the 2024 average of 2 days. 30.2% of high-severity vulnerabilities were exploited on the day of release. This shows that attackers with direct financial motives continue to improve their capabilities. It means that attackers continuously monitor security advisories and vulnerability databases so that they can act immediately after a vulnerability is disclosed, and their ability to quickly identify and exploit new vulnerabilities keeps increasing.

> Note: "16 days is even shorter than the 2024 average of 2 days" is not logical. It is transcribed here as in the original.

83.7% of high-severity vulnerabilities were exploited within 21 days of release, so 3 weeks is the golden window for vulnerability handling. Organizations must act quickly to prevent malicious exploitation of these vulnerabilities. The average exploitation time of vulnerabilities exploited in the wild is shown in Figure 3-9:

**Figure 3-9 Distribution of exploitation time for new vulnerabilities exploited in the wild, mid-2025** (the horizontal axis is days after disclosure and the vertical axis is the number of vulnerabilities; the figure shows no values, so these are approximate values read from the figure)

| Days after disclosure | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Number of vulnerabilities (approx.) | 16 | 10 | 6 | 3 | 4 | 4 | 1 | 3 | 5 | 4 | 2 | 0 |

| Days after disclosure | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Number of vulnerabilities (approx.) | 3 | 4 | 2 | 3 | 0 | 2 | 1 | 0 | 0 | 3 | 1 | 1 |

| Days after disclosure | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Number of vulnerabilities (approx.) | 2 | 1 | 1 | 0 | 2 | 0 | 0 | 1 | 2 | 2 | 1 | 0 |

Analysis of some important and typical new vulnerabilities exploited in the wild:

### 1. vBulletin Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-48827 | Tens of thousands | Code execution | 10.0 | Yes | Public | Public | Detected |

vBulletin is one of the most widely used commercial forum platforms based on PHP/MySQL, and it supports thousands of online communities worldwide. Hackers have previously exploited critical vulnerabilities in the platform to break into popular forums and steal large amounts of sensitive user data.

On May 23, 2025, a blog published an article and technical details on the vBulletin remote code execution vulnerability (CVE-2025-48827). Attackers can exploit a template engine processing error through the replaceAdTemplate method to achieve remote code execution. Dewhurst then observed a large number of attack attempts and exploitation. However, the vendor had already fixed the vulnerability in April of the previous year.

### 2. Apple iOS/iPadOS Memory Corruption Vulnerabilities

iOS is a mobile operating system developed by Apple. iPadOS is a family of mobile operating systems that Apple developed from iOS. iPadOS is mainly used on devices such as the iPad, focuses on Apple Pencil, split-screen and multitasking features, and can share tasks with a Mac.

On April 16, 2025, Apple released emergency security updates to patch two 0-day vulnerabilities. Apple stated that these vulnerabilities may have been exploited in extremely sophisticated attacks against specific targeted users on iOS.

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-31200 | Tens of millions | Code execution | 6.8 | No | Not public | Not public | Detected |
| CVE-2025-31201 | Tens of millions | Code execution | 7.5 | No | Not public | Not public | Detected |

CVE-2025-31200: a memory corruption vulnerability exists in the CoreAudio component of iOS. An attacker may exploit it for remote code execution by having an audio stream in a maliciously crafted media file processed.

CVE-2025-31201: an attacker with arbitrary read and write capability can exploit this vulnerability to bypass Pointer Authentication.

### 3. Ivanti Multiple Products Buffer Overflow Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-0282 | Hundreds of thousands | Code execution | 9.0 | No | Public | Public | Detected |

Ivanti Connect Secure, formerly Pulse Connect Secure, is a product that provides an SSL VPN solution. It lets remote users access enterprise resources through a secure channel and keeps data encrypted and secure in transit. Ivanti Connect Secure was developed by Pulse Secure, which Ivanti later acquired, so the product name changed. Ivanti Policy Secure is a network access control (NAC) solution. Ivanti Neurons for ZTA gateways are gateway devices for zero-trust access that protect network assets through dynamic verification and authorization.

On January 8, 2025, Ivanti fixed the Ivanti multiple products buffer overflow vulnerability (CVE-2025-0282). A stack-based buffer overflow vulnerability exists in Ivanti Connect Secure, Ivanti Policy Secure and Ivanti Neurons for ZTA gateways, and an unauthenticated remote attacker can achieve remote code execution on vulnerable devices. Ivanti confirmed that the vulnerability is exploited in the wild.

### 4. Fortinet FortiOS and FortiProxy Authentication Bypass Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-13936 (as in the original; the text gives CVE-2024-55591) | Millions | Code execution | 8.1 | No | Not public | Not public | Detected |

Fortinet FortiOS is a security operating system from the U.S. company Fortinet, built for the FortiGate network security platform. It provides firewall, antivirus, IPSec/SSLVPN, web content filtering, anti-spam and other security functions. FortiProxy is a high-performance secure web gateway from Fortinet. It combines detection technologies such as web filtering, DNS filtering, data loss prevention (DLP), antivirus, intrusion prevention and advanced threat protection to protect users from network attacks.

On January 14, 2025, Fortinet fixed the Fortinet FortiOS and FortiProxy authentication bypass vulnerability (CVE-2024-55591), an authentication bypass vulnerability in FortiOS and FortiProxy. An unauthenticated remote attacker can send crafted requests to the Node.js websocket module, and successful exploitation gives the attacker super-administrator privileges. Fortinet confirmed that the vulnerability is exploited in the wild.

### 5. Palo Alto Networks PAN-OS Authentication Bypass Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-0108 | Tens of thousands | Authentication bypass | 8.2 | Yes | Public | Public | Detected |

PAN-OS is the software that runs Palo Alto Networks next-generation firewalls. By using the key technologies built natively into PAN-OS (App-ID, Content-ID, Device-ID and User-ID), you can get full visibility into and control of the applications in use by all users and devices, at any time and in any place.

On February 13, 2025, Palo Alto Networks fixed the PAN-OS authentication bypass vulnerability (CVE-2025-0108). The vulnerability is caused by different path handling between Nginx and Apache in PAN-OS. An unauthenticated attacker can exploit it to bypass system authentication and access the web interface directly, which can lead to more serious harm such as sensitive data leakage or system takeover.

On March 11, 2025, The Hacker News reported that Palo Alto Networks confirmed that CVE-2025-0108 is being actively exploited. Attackers try to chain the vulnerability with other vulnerabilities (such as CVE-2024-9474 and CVE-2025-0111) to get root-level access to unpatched and unprotected PAN-OS web management interfaces.

## 4. APT and Ransomware Vulnerabilities

1\. APT (advanced persistent threat) attacks continue to occur frequently. These attacks are usually launched by state-sponsored hacker groups to steal sensitive data or intellectual property, or to carry out destructive activities.

**APT attack landscape in the first half of the year:**

**More diverse attack methods:** APT groups now use deepfakes as an attack method, and imitate the voices of key people or make fake videos to deceive targets and get sensitive information. At the same time, the BYOVD technique is increasing in APT attacks: attackers exploit vulnerabilities in drivers to escalate privileges and break through security defenses.

**Rising supply chain attacks on open-source projects:** The backdoor incident in the open-source compression tool XZ shows how weak security protection is in the open-source ecosystem. Many critical open-source projects are maintained by a small number of developers and find it difficult to resist complex APT attacks.

**Clear attack targets shaped by geopolitics:** For example, APT groups from Taiwan have for a long time carried out cyber espionage against Chinese government and public service institutions, stealing important national information and selling it to anti-China forces outside China.

2\. Ransomware attacks are now the malicious cyber attack activity that is the largest threat to government and enterprise organizations. They can directly cause business interruption and data leakage, affect business operations and cause reputational damage. Vulnerability exploitation is a common way for ransomware gangs to get access to target organizations.

**Ransomware attack landscape in the first half of the year:**

**Attack scale and industrialization:** Ransomware attacks are becoming more industrialized and professional, and new ransomware and variants continue to appear. For example, in May 2025 several new double-extortion ransomware families, such as J, Datacarry and Worldleaks, appeared worldwide.

**More advanced attack techniques:** "Double extortion" is now the main attack technique: attackers not only encrypt victims' files but also threaten to leak sensitive data to extort them a second time. At the same time, ransomware often uses vulnerabilities in edge devices as the entry point. For example, vulnerabilities in devices such as Ivanti Connect Secure VPN and Cisco ASA firewalls were used to deploy ransomware.

**More diverse distribution methods:** In addition to vulnerability exploitation, ransomware also spreads through other malware or legitimate remote management tools. For example, the Phorpiex and P2Pinfect botnets were used to deploy ransomware, and some ransomware is disguised as cracking tools for distribution.

### 1. Foxmail for Windows Remote Code Execution Vulnerability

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

## 5. Vulnerabilities in Chinese Domestic Software

In the first half of 2025, with the acceleration of digital transformation and the wide use of Chinese domestic software, the number of vulnerabilities in Chinese domestic software showed an upward trend. More and more Chinese domestic software is deployed and used, so the cybersecurity risks it faces also increase. Attackers pay more attention to Chinese domestic software, which increases the number of vulnerabilities found and disclosed.

Chinese domestic software is widely used in critical industries such as government, finance, energy, and transportation, and in fields such as enterprise office automation. If vulnerabilities in this software are exploited, they can cause serious consequences such as system outages, data breaches, and theft of sensitive information, with a major impact on the security of national critical infrastructure, the business interests of enterprises, and the protection of users' personal information.

Chinese domestic software vendors must continue to give more attention to security issues. To release patches and fixes in time is the most effective way to shorten the cycle from vulnerability discovery to remediation.

### 1. Weaver E-cology9 SQL Injection Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-15550 | Tens of thousands | Code execution | 9.8 | No | Not public | Not public | Not detected |
| QVD-2025-23834 | Tens of thousands | Code execution | 9.8 | Yes | Public | Not public | Not detected |

In the first half of 2025, QiAnXin CERT detected two public SQL vulnerabilities in Weaver E-cology9, which affect versions earlier than v10.74 and v10.75. An unauthenticated remote attacker can exploit these vulnerabilities to get sensitive database information, and can possibly use the Ole component to export a webshell to achieve remote code execution and then get server privileges.

### 2. Qiyuesuo Electronic Signature System Remote Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| QVD-2025-23408 | Tens of thousands | Security feature bypass, code execution | 9.8 | Yes | Public | Public | Not detected |

Qiyuesuo is an electronic signature and seal management platform. The electronic documents it provides have the same legal force as paper documents.

On June 11, 2025, QiAnXin CERT detected that Qiyuesuo officially fixed a security vulnerability. The vulnerability is an unauthorized JDBC injection vulnerability in the management console. An attacker can build malicious database connection parameters to trigger remote code execution through the dbtest interface.

### 3. DataEase Remote Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-49001 | Tens of thousands | Authentication bypass | 9.1 | No | Not public | Not public | Not detected |
| CVE-2025-49002 | Tens of thousands | Code execution | 8.8 | Yes | Public | Not public | Not detected |

DataEase is an open-source data analysis platform. It provides rich data visualization and analysis features that help users easily explore data and support decisions.

On June 5, 2025, QiAnXin CERT detected that a POC for the DataEase remote code execution vulnerabilities was made public. CVE-2025-49001 is caused by an error in the JWT validation mechanism, which lets an attacker forge JWT tokens to bypass the authentication process. CVE-2025-49002 is caused by the H2 database module not strictly filtering user-supplied JDBC connection parameters, and the patch can be bypassed with changes in letter case. An attacker can exploit these vulnerabilities to achieve unauthorized code execution, which threatens the security of user data and systems.

## 6. Key Vulnerabilities in Other Categories

### 1. Apache Kafka Connect Arbitrary File Read Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-27817 | Tens of thousands | Information disclosure | 7.5 | Yes | Public | Public | Not detected |

Apache Kafka is an open-source distributed event streaming platform that is widely used for high-performance data pipelines, streaming analytics, and data integration. It supports high-throughput messaging, has scalability, persistent storage, and high availability, can process massive amounts of data, and provides client libraries for many programming languages.

On June 11, 2025, QiAnXin CERT detected that the vendor officially fixed the Apache Kafka Connect arbitrary file read vulnerability. When the Apache Kafka client processes SASL/OAUTHBEARER connection configuration, it allows an external URL or local file path to be specified through configuration items. An attacker can exploit this vulnerability to read the contents of arbitrary files on the server and return them in the error log.

### 2. Roundcube Webmail Post-Authentication Code Execution Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-49113 | Millions | Code execution | 9.9 | Yes | Public | Public | Unknown |

Roundcube Webmail is a browser-based multilingual IMAP client with an application-like user interface. Roundcube is widely integrated with mainstream hosting control panels such as cPanel and Plesk, which greatly expands the attack surface.

On June 2, 2025, the vendor officially released a patch for a vulnerability that had existed in the codebase for 10 years. After that, a related POC was sold on forums, and on June 6, 2025, the related details and POC became public.

The vulnerability is caused by a logic error in Roundcube Webmail's custom deserialization function when it processes input that contains specific delimiters. It lets an authenticated attacker build a malicious file name to trigger deserialization, and finally achieve remote command execution and take full control of the server.

### 3. Elastic Kibana Prototype Pollution Arbitrary Code Execution Vulnerabilities

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-25015 | Hundreds of thousands | Code execution | 9.9 | No | Not public | Not public | Not detected |
| CVE-2025-25014 | Hundreds of thousands | Code execution | 9.1 | No | Not public | Not public | Not detected |

In the first half of 2025, QiAnXin CERT detected two serious prototype pollution vulnerabilities in Elastic Kibana that lead to arbitrary code execution (CVE-2025-25015, CVE-2025-25014). An attacker with specific privileges can build malicious file uploads and crafted HTTP requests to pollute the JavaScript object prototype chain, bypass validation mechanisms, and execute arbitrary code.

### 4. Ivanti Endpoint Manager Information Disclosure Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2024-13159 | Tens of thousands | Information disclosure | 9.8 | Yes | Public | Not public | Detected |

Ivanti Endpoint Manager (EPM) is a comprehensive endpoint management solution developed by Ivanti. It helps enterprises effectively manage and protect endpoint devices on their networks, including desktops, laptops, servers, mobile devices, and virtual environments.

On January 13, 2025, Ivanti released a patch to fix the Ivanti Endpoint Manager information disclosure vulnerability (CVE-2024-13159). The agent portal of Ivanti EPM has multiple absolute path traversal vulnerabilities. These vulnerabilities let remote unauthenticated attackers disclose sensitive information.

On March 11, 2025, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the vulnerability to its Known Exploited Vulnerabilities (KEV) catalog. No weaponized exploitation of the vulnerability has been found yet.

### 5. Apache OFBiz Server-Side Template Injection Vulnerability

| Vulnerability ID | Exposure scale | Threat type | CVSS score | Details public | PoC status | Exploit status | Exploited in the wild |
|---|---|---|---|---|---|---|---|
| CVE-2025-26865 | Tens of thousands | Information disclosure | 9.8 | No | Not public | Not public | Not detected |

Apache OFBiz is a well-known e-commerce platform. It provides a framework, based on the latest J2EE/XML specifications and technical standards, to build multi-tier, distributed e-commerce web application systems for medium and large enterprises that work across platforms, databases, and application servers.

On March 7, 2025, Apache officially fixed the Apache OFBiz server-side template injection vulnerability (CVE-2025-26865). Apache OFBiz has a server-side template injection vulnerability. An attacker can exploit it to inject malicious template code through crafted input and execute arbitrary code on the server, which can cause sensitive information disclosure, data tampering, or full system compromise.

---

# Chapter 4: Outlook on Emerging Technology Trends in Vulnerabilities for the Second Half of 2025

**Figure 4-1 Predictions for the second half of 2025**

```mermaid
flowchart TB
  C[Predictions for<br>H2 2025]
  C --- N[5G network vulnerabilities]
  N --- N1[Large-scale attacks on the core network]
  N --- N2[Botnets of edge devices]
  C --- A[Automated attacks]
  A --- A1[Expansion of the VaaS market]
  A --- A2['One-click' cloud attack platforms]
  C --- Q[Quantum computing vulnerabilities]
  Q --- Q1[300% growth in disclosures]
  Q --- Q2[Threat to encryption systems]
  C --- I[Industrialization of AI attacks]
  I --- I1[Inference hijacking toolkits]
  I --- I2[Model poisoning services]
```

## 1. AI-Driven Vulnerability Discovery and Exploitation: Attack and Defense Become More Intelligent

**Figure 4-2 Dimensions of AI impact on vulnerability exploitation** (radar chart)

| Dimension | Score |
|---|---|
| Higher development efficiency | 4.5 |
| Ability to bypass detection | 4.0 |
| Attack payload optimization | 4.2 |
| Service model innovation | 3.5 |

Radar chart 4-2 shows clearly the significant impact of AI technology on each dimension of vulnerability exploitation, and indicates that future attacks will be more intelligent and efficient. It also leads to the difficult problems that AI brings in the second half of the year:

**1. AI vulnerability discovery at scale**

- Breakthroughs in automated auditing: Multi-agent systems (such as Argusee) simulate the collaboration of a security team and can efficiently locate 0-day vulnerabilities in the Linux kernel and cloud-native components (such as CVE-2025-37891), with vulnerability discovery efficiency increased by 3 to 5 times.
- Attack path optimization: Attackers use AI to generate adversarial examples that bypass detection (for example by changing the signatures of malicious code), and use LLMs to obfuscate attack payloads automatically, which makes exploitation harder to detect.

**2. AI itself becomes a new attack surface**

- Locally deployed AI frameworks (such as Ollama) expose unauthorized access risks, and model weights and training data can be stolen;
- Malicious prompt injection can trigger remote code execution (for example, the Meta Llama framework vulnerability).

**Defense recommendations:** Deploy vulnerability scanning tools made for AI (such as the FUTURE method), and apply prompt filtering and output review; isolate training environments from production environments.

## 2. Quantum Computing Challenges Traditional Cryptography: Migration Is Urgent

**1. The threat becomes real**

Shor's algorithm can break RSA/ECC encryption, and SIM cards, VPNs and digital certificate systems face the risk of failure. China Mobile Think Tank states that quantum computers may reach the critical point within the next 5 years.

**2. Faster migration**

- China Telecom has deployed the world's first QKD+PQC integrated cryptographic system and achieved quantum-encrypted communication over distances of a thousand kilometers;
- Highly sensitive systems in sectors such as finance and government are the first to start pilots of post-quantum algorithms (such as CRYSTALS-Kyber).

**Challenge:** Post-quantum algorithms use longer keys (256 bits or more), which increases communication latency on resource-constrained devices such as SIM cards.

## 3. Cloud-Native and Virtualization Vulnerabilities: Architecture Flaws Set Off Risk

**1. Kubernetes configuration vulnerabilities become common**

- The IngressNightmare series of vulnerabilities (such as CVE-2025-24514) exposes design flaws in the admission controller. Attackers can take over a cluster with a malicious AdmissionReview request, which affects 43% of cloud environments.
- The root cause is that the control plane and data plane are not separated, which lets Nginx configuration injection and dynamic library loading be abused.

**2. More serverless and container escape attacks**

Function injection and Kubernetes RBAC misconfigurations cause lateral movement, and container escape incidents are expected to increase by 50% in the second half of the year.

**Defense recommendations:** Use service mesh mTLS encryption and container image signature verification; isolate the network of the Ingress controller and restrict the sources that can access AdmissionReview.

## 4. IoT Device Vulnerabilities: Botnets Drive Large-Scale Attacks

**1. Industrialized firmware vulnerability exploitation**

- Attack chain: weak passwords/protocol vulnerabilities (such as Telnet) → implant lightweight RATs (such as NOIRWorm and MiraiX) → build botnets of millions of devices (DDoS peaks of more than 5 Tbps).
- Medical devices (infusion pumps) and smart meters are the worst affected, because firmware is difficult to update, which extends the lifecycle of vulnerabilities.

**2. Exposed communication protocols**

OT protocols such as Modbus TCP are scanned at large scale, with 36,000 probe requests detected each second.

**Countermeasures:** Disable default credentials as a requirement, and deploy endpoint behavior monitoring (for example, to detect abnormal WebSocket connections)

## 5. Industrialized Vulnerability Exploitation: The Dark Web Economy Helps Attacks Scale

**1. Exploit-as-a-Service (EaaS) is mature**

0-day vulnerabilities are traded on the dark web (for example, an ATM vulnerability priced at USD 2 million), and initial access brokers sell RDP access (19%) and WebShells (12%).

**2. Standardized compound attack chains**

Typical chain: edge device vulnerability → lateral movement → ransomware deployment. The time this takes has decreased from weeks to hours.

**3. The remediation window disappears**

28.3% of vulnerabilities are exploited within 24 hours of disclosure, and traditional patching mechanisms no longer work.

## 6. Emerging Threats: Supply Chain and AI Leakage Risks

**1. Sharp increase in open-source supply chain vulnerabilities**

Leaked development secrets (for example, GitLab tokens account for 50%) take an average of 94 days to fix, and attackers use SBOM information to target dependency libraries precisely.

**2. AI data leakage**

15% of employees upload documents that are not desensitized to ChatGPT, and generative AI has become a new channel for sensitive data leakage.

## 7. Building the Defense System and Strategy Recommendations

> Note: This section is not in the table of contents. It is transcribed here from the body text.

**1. Technical defense framework**

- Combined EPSS and KEV model: increases remediation efficiency by 40% and adjusts priorities dynamically.
- AI vulnerability scanning: deploy tools (such as QiAnXin Tianqing) together with whitelists and snapshots.
- Network isolation: implement micro-segmentation to limit lateral movement.

**2. Management process optimization**

- Vulnerability management committee: led by the CISO, with regular reviews.
- Automated response pipeline: connect to the ITSM system for closed-loop management.
- Red team/blue team exercises: simulate 0-day attacks each quarter.

---

# Chapter 5: Vulnerability Handling Recommendations

- **Build a comprehensive vulnerability management system:** Enterprises should use advanced vulnerability scanning tools and patch management systems and perform regular security assessments.
- **Strengthen vulnerability governance capability:** Deploy automated vulnerability scanning and remediation tools to shorten remediation time. Remediate high-severity vulnerabilities first, and strengthen isolation and protection of critical business systems.
- **Respond to emerging threats:** Deploy quantum-resistant algorithms and gradually upgrade existing encryption protocols. Perform continuous security audits of cloud-native architectures and IoT devices to guard against emerging attack surfaces.
- **Strengthen supply chain security:** Perform security assessments of open-source components and third-party service providers to ensure supply chain transparency and security.
- **Improve security awareness and skills:** Run regular cybersecurity training for employees to improve everyone's ability to respond to social engineering and security threats.
- **Adopt zero trust architecture:** Further deploy zero trust security architecture to defend against vulnerability exploitation at every level, from authentication and access control to data protection.
- **Latest risk notifications:** The QiAnXin vulnerability subscription service can help you filter the truly valuable information out of the massive volume of vulnerability information on the internet and receive timely vulnerability intelligence relevant to your organization.

---

# Chapter 6: Summary

In the first half of 2025, the vulnerability landscape showed the **characteristics of concentrated risk, more intelligent attacks, and more systematic defense**. KEV vulnerabilities account for 0.38% and cover 82% of high-risk scenarios. Enterprises must use **data-driven, intelligent decisions and collaborative defense** to move from passive remediation to proactive defense, to deal with an increasingly complex vulnerability threat environment.

---

# Chapter 7: QiAnXin Vulnerability Intelligence Service Subscription

According to big data statistics from the QiAnXin Security Monitoring and Response Center, tens of thousands of vulnerability records are detected each year, with an average of more than a hundred new ones each day. If an enterprise relies on its own security department to handle these vulnerabilities, it must invest considerable resources and cost, and it can easily miss vulnerabilities that seem minor but are very harmful. With the explosive growth of vulnerability information, the traditional "checklist-style" model of vulnerability patching and protection management can no longer meet the needs of deeper digital transformation, and enterprises need reliable external vulnerability intelligence to support and manage secure production. A move from manual to automated vulnerability handling is inevitable, and upgrading an enterprise's security capability and security operations systems requires a more advanced vulnerability intelligence system.

The QiAnXin vulnerability subscription service can help you filter the truly valuable information out of the massive volume of vulnerability information on the internet, receive timely vulnerability intelligence relevant to your organization, and get practical remediation measures with detailed steps. The service gives you real-time, enriched vulnerability information reports, including newly found vulnerabilities, known vulnerabilities, and patch recommendations. You can use the content of the reports to quickly locate and check risks in your own assets, take effective protective measures promptly, and manage enterprise vulnerabilities more efficiently. The QiAnXin vulnerability intelligence service has the following advantages:

### 1. A Comprehensive and Trusted Vulnerability Database

The database contains more than 380,000 vulnerability records since 1999, covering general network product vulnerabilities, industrial control vulnerabilities, Xinchuang (IT application innovation) and government vulnerabilities, connected vehicle vulnerabilities, and other domains. Coverage of open-source vulnerability information reaches 100%, self-researched vulnerability information is more than 20% of the total, and the completeness rate of core information reaches 99%.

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
