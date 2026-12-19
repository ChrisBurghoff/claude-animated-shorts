# Marcus Hutchins and the WannaCry Kill Switch

## Fact sources
- Europol, “The ransomware attack on the NHS and its impact” (2017): https://www.europol.europa.eu/cms/sites/default/files/documents/ransomware_attack_on_the_nhs_and_its_impact.pdf
- U.S. CISA, “WannaCry Ransomware” (2017): https://www.cisa.gov/news-events/alerts/2017/05/12/wannacry-ransomware
- UK NCSC, “Incident report: WannaCry 2017”: https://www.ncsc.gov.uk/report/incident-report-wannacry-2017
- Hutchins's first-person account: https://malwaretech.com/2017/05/how-to-accidentally-stop-a-global-cyber-attacks.html

## Script
Marcus Hutchins accidentally hit the brakes on the biggest ransomware outbreak in history.

It was Friday, May 12, 2017. WannaCry was spreading across networks around the world. It encrypted files, displayed a ransom screen, and demanded payment.

Marcus was a twenty-three-year-old malware analyst in a small apartment in Los Angeles. He grabbed a sample and ran it inside a controlled virtual machine.

That's when a strange name appeared: iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea dot com.

Buried in the malware was a check for that internet address. If the address worked, the malware stopped. If it failed, WannaCry kept spreading.

Marcus bought the domain for about ten dollars and pointed it somewhere harmless. It was called sinkholing. The sample's check now found a live address.

The ransomware shut itself down in Marcus's machine. It was a kill switch, almost certainly added by the attackers as a safety check.

Then Marcus published the domain name. Network defenders worldwide began to register and monitor the same patterns. The first global surge slowed.

But this was not a cure. Thousands of machines were already infected. Hospitals and businesses still had to patch the Windows vulnerability and clean their systems.

Marcus had studied a suspicious line of code. One harmless-looking domain name helped contain a crisis that began to spread that morning.

