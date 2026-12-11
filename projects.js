var D=["All","Firewall migration","SD-WAN and campus","Remote access and identity","WAF and ADC","Wireless and voice","Email and DNS security","Cloud and monitoring"];
var P=[
[1,"EBL","Sep 2025","Migrated the card-network FortiGate firewall from Cisco ASA with matching security profiles.","Fortinet"],
[1,"Mercantile Bank","Dec 2023","Migrated Palo Alto 3050 to FortiGate 401F for DC and DR, with FortiManager and FortiAnalyzer.","Fortinet"],
[1,"SEBL","Jan 2025","Migrated Palo Alto to FortiGate FG-200F for banking and branch traffic security.","Fortinet"],
[1,"United Group","Jan 2024","Moved MikroTik to FortiGate 400F at DC and DR with zone-based policy.","Fortinet"],
[1,"Biman Bangladesh","Apr 2024","Migrated Sophos XG550 to Palo Alto, re-established Sabre VPN tunnels and GlobalProtect.","Palo Alto"],
[1,"T.K Group","Mar 2025","Migrated Sophos XG330 to Palo Alto PA-450 for core internet services.","Palo Alto"],
[1,"Standard Chartered Bank","Jan 2023","Deployed three FortiGate 400E firewalls across head office and DR.","Fortinet"],
[1,"BRAC Bank","Feb 2023","Configured FortiGate 200E HA at HQ plus a DR firewall with FortiAnalyzer.","Fortinet"],
[1,"LankaBangla Finance","Nov 2021","Migrated Cyberoam 750iNG to Sophos XGS 4500. In 2025 added a FortiGate at DR.","Sophos"],
[2,"Bhutan National Bank","Feb 2024","SD-WAN across DC and DR with FortiManager, on-prem FortiSandbox and ZTNA profiles.","Fortinet"],
[2,"Opsonin Pharma","Nov 2024","Cisco SD-WAN with C8300 routers over IPsec between HQ, factory and depots, with C9500 distribution.","Cisco"],
[2,"Coca-Cola Bangladesh","Mar 2025","Cisco SD-WAN C8300 and C8200, Palo Alto PA-450 and PA-460, and Catalyst 9300 core.","Cisco"],
[2,"GMS Composite","Mar 2025","Catalyst 9500 core, Secure Firewall 3105 in the DMZ, server-farm and distribution switches.","Cisco"],
[2,"Aarong","Jan 2021","FortiGate SD-WAN with head-office firewall and FortiAP Wi-Fi. HA 400F pair added in 2025.","Fortinet"],
[3,"Asgar Ali Hospital","Dec 2024","Migrated Sophos to FortiGate as internet gateway and added Cisco Umbrella DNS security.","Fortinet"],
[3,"EGCB","Oct 2024","Migrated MikroTik to FortiGate with site-to-site IPsec, AD authentication and SSL VPN.","Fortinet"],
[3,"Berger Paints","Dec 2024","XG-100F firewall with FortiAuthenticator for central authentication and MFA.","Fortinet"],
[3,"Southeast Bank","Jun 2021","Separated BACH, RTGS, NPSB and local services on a firewall linked to Bangladesh Bank.","Fortinet"],
[3,"Renaissance Decor","Jul 2024","Palo Alto site-to-site IPsec and GlobalProtect remote access.","Palo Alto"],
[4,"Aristopharma","Apr 2025","FortiWeb FWB-600F application firewall with FortiAnalyzer logging.","Fortinet"],
[4,"Pragati Life Insurance","Nov 2024","FortiGate migration plus FortiWeb with API security for mobile users.","Fortinet"],
[4,"Southtech Group","Dec 2019","FortiADC 300E load balancing with real-server health checks.","Fortinet"],
[4,"IPDC Finance","Jun 2020","FortiWeb 400D protecting HTTP and HTTPS application servers.","Fortinet"],
[5,"IUB","Jun 2025","FortiGate 400F HA with Wi-Fi 6 and Wi-Fi 7 FortiAPs, managed through FortiManager.","Fortinet"],
[5,"Aristo Eye Hospital","Jul 2025","Palo Alto PA-450, Meraki access points and Grandstream IP phones.","Palo Alto"],
[5,"Sun Pharma Bangladesh","Jun 2023","New network with FortiGate, Cisco and Ruckus ICX7150 switches, Cambium Wi-Fi.","Ruckus"],
[6,"Confidence Group","Jul 2025","Migrated mail security from Exchange Online Protection to Cisco ESA with MX, SPF, DKIM and DMARC.","Cisco"],
[7,"Fiber@Home (PICO Cloud)","Mar 2025","FG-6001F chassis, FortiDDoS, FortiNAC, FortiPAM, FortiMail, FortiADC, FortiWeb, FortiSIEM and ZTNA.","Fortinet"],
[7,"DFCC Bank","Aug 2023","FortiGate on GCP running banking services, with site-to-site VPN to DC and DR.","Fortinet"],
[7,"Echo-Tex","Jun 2023","SolarWinds NPM dashboard collecting SNMP data from Cisco switches and Sophos firewalls.","SolarWinds"]];
var cur=0,tabs=document.getElementById('tabs'),list=document.getElementById('proj'),cnt=document.getElementById('count');
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function draw(){
 tabs.innerHTML='';
 D.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===cur);b.onclick=function(){cur=i;draw()};tabs.appendChild(b)});
 var r=P.filter(function(p){return cur===0||p[0]===cur});
 cnt.textContent=r.length+' projects'+(cur?' in '+D[cur]:'');
 list.innerHTML=r.map(function(p){return '<li><div class="when">'+esc(p[2])+'</div><div><h3>'+esc(p[1])+'</h3><p>'+esc(p[3])+'</p><span class="tag">'+esc(p[4])+'</span><span class="tag">'+esc(D[p[0]])+'</span></div></li>'}).join('');
}
draw();
