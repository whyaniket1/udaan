
let hi=localStorage.lang==='hi',t=(a,b)=>hi?b:a
const icons=['globe','megaphone','badge-check','landmark','shield-check','flame']
function render(){
let saved=Array.from(document.querySelectorAll('#lead [name]'),x=>x.tagName==='SELECT'?x.selectedIndex:x.value)
document.documentElement.lang=hi?'hi':'en'
let data=t([
['Website Design','Turn visits into enquiries with a fast, mobile-friendly website.','Showcase your products with photos and pricing|Give customers one-tap calling and WhatsApp|Build a landing page for each campaign'],
['Digital Marketing','Reach customers on Google, Instagram and Facebook.','Improve search visibility with SEO and Google Business Profile|Plan social posts and reels around your offers|Run targeted ads and track calls and enquiries'],
['Certifications','Get help with registrations, documents and audit preparation.','MSME Udyam registration and ZED certification|ISO documentation and audit preparation|GST registration and FSSAI licensing support'],
['Business Loans','Explore funding for stock, new machinery or expansion.','Compare business and machinery loan options|Check MUDRA and working capital requirements|Prepare application documents. Lenders decide approval and rates.'],
['Insurance','Explore cover for your team, premises and equipment.','Review business and machinery risks|Compare health and fire cover|Check exclusions, deductibles and insurer terms'],
['Fire Safety','Prepare your workplace for emergencies and inspections.','Arrange a fire safety audit|Choose and install fire safety equipment|Prepare paperwork for a fire NOC. The authority decides approval.']
],[
['वेबसाइट डिज़ाइन','ऐसी वेबसाइट बनवाएँ जिससे ग्राहक मोबाइल पर भी आसानी से संपर्क करें।','फ़ोटो और कीमतों के साथ अपने प्रोडक्ट दिखाएँ|एक टैप में कॉल और WhatsApp की सुविधा दें|हर विज्ञापन के लिए अलग लैंडिंग पेज बनवाएँ'],
['डिजिटल मार्केटिंग','Google, Instagram और Facebook पर नए ग्राहकों तक पहुँचें।','SEO और Google Business Profile से लोकल सर्च में दिखें|ऑफ़र के लिए पोस्ट और रील्स की योजना बनाएँ|विज्ञापन चलाएँ और कॉल व पूछताछ का हिसाब रखें'],
['सर्टिफिकेशन','रजिस्ट्रेशन से ऑडिट तक ज़रूरी कागज़ात तैयार करें।','MSME उद्यम रजिस्ट्रेशन और ZED सर्टिफिकेशन|ISO के दस्तावेज़ और ऑडिट की तैयारी|GST रजिस्ट्रेशन और FSSAI लाइसेंस में मदद'],
['बिज़नेस लोन','स्टॉक, मशीनरी या कारोबार बढ़ाने के लिए लोन के विकल्प देखें।','बिज़नेस और मशीनरी लोन की तुलना करें|मुद्रा लोन और वर्किंग कैपिटल की शर्तें जानें|आवेदन तैयार करें। मंज़ूरी और ब्याज दर का फ़ैसला ऋणदाता करता है।'],
['बीमा','टीम, दुकान और मशीनों के लिए बीमा चुनें।','कारोबार और मशीनों के जोखिम समझें|स्वास्थ्य और अग्नि बीमा की तुलना करें|कवर की सीमाएँ और बीमा कंपनी की शर्तें समझें'],
['अग्नि सुरक्षा','आग से बचाव और निरीक्षण की तैयारी करें।','फ़ायर सेफ़्टी ऑडिट करवाएँ|सुरक्षा उपकरण चुनें और लगवाएँ|फ़ायर NOC के कागज़ तैयार करें। मंज़ूरी संबंधित विभाग देता है।']
])
window.services=data
let i=page,d=data[i],book=t('Book a consultation','बात करने का समय चुनें'),all=t('Our services','हमारी सेवाएँ'),emi=t('EMI calculator','EMI कैलकुलेटर'),find=t('Find my service','सेवा चुनने में मदद'),logo='<a class="logo" href="index.html#home"><svg width="36" height="32" viewBox="0 0 36 32" fill="#214aff"><path d="M0 20L18 2H35L5 32L12 17Z M19 32L35 16V26L29 32Z"/></svg>Udaan<small>A unit of Devaki Enterprises</small></a>'
app.innerHTML=`<header id="home">${logo}<nav><a href="index.html#home">${t('Home','होम')}</a><a href="index.html#services">${all}</a><button onclick="calc()">${emi}</button><a href="index.html#faq">${t('FAQs','सवाल')}</a><a class="contact-link" href="${i===6?'#lead':'contact.html'+(d?'?service='+paths[i]:'')}">${symbolIcon('message')}${t("Contact","संपर्क")}</a></nav><aside><button class="lang" onclick="hi=!hi;localStorage.lang=hi?'hi':'en';render()"><b class="${hi?'':'active'}">EN</b><b class="${hi?'active':''}">हिंदी</b></button><a class="direct" aria-label="WhatsApp" href="${wa(t('Hi, I’d like to discuss ','नमस्ते, मुझे जानकारी चाहिए — ')+(d?d[0]:t('business services','बिज़नेस सेवाएँ')))}"><b>WhatsApp</b></a><button id="menu" aria-label="Menu" onclick="document.querySelector('nav').classList.toggle('open')">☰</button></aside></header>
${i===6?enquiry():d?detail(i):`<main><article><div class="tag">${t('Digital & business solutions','डिजिटल और बिज़नेस सेवाएँ')}</div><h1>${t('Get found.','ऑनलाइन दिखें।')}<br><span>${t('Get ','')}<em>${t('customers.','ग्राहक बढ़ाएँ।')}<svg viewBox="0 0 400 20" preserveAspectRatio="none"><path fill="#ffcb1f" d="M0 16Q160 -9 399 9Q402 14 389 15Q229 6 5 20Z"/></svg></em></span></h1><p>${t('We build websites and run digital marketing campaigns that turn local searches and social scrolls into real business enquiries.','हम वेबसाइट बनाते हैं और Google व सोशल मीडिया पर आपका प्रचार करते हैं, ताकि ग्राहक आपको ढूँढें और सीधे संपर्क करें।')}</p><div class="row"><button class="btn" onclick="contact(0)">${symbolIcon('screen')}${t('Get a website','वेबसाइट बनवाएँ')}</button><a class="btn outline" href="index.html#services">${symbolIcon('grid')}${t('Explore services','सभी सेवाएँ')}</a></div></article>${portrait(7)}</main><div class="strip">${data.map(([x],j)=>`<a href="${url(j)}">${serviceIcon(j)}${x}</a>`).join('')}</div>
<section id="services"><div class="tag">${all}</div><h2>${t('What does your business need?','आपके बिज़नेस को क्या चाहिए?')}</h2><div class="grid">${data.map(([x,y],j)=>`<a class="card" href="${url(j)}"><div class="service-badge">${serviceIcon(j)}</div><h3>${x}</h3><p>${y}</p><div class="read-link">${symbolIcon('book')}${t('Explore this service','सेवा को समझें')}</div></a>`).join('')}</div><button class="btn black" onclick="quiz()">${symbolIcon('compass')}${find}</button></section>
${lesson(7)}${guide(-1)}<section id="faq"><h2>${t('Common questions','अक्सर पूछे जाने वाले सवाल')}</h2>${t([['How much will my website cost?','Share the number of pages, languages and features you need on WhatsApp for a tailored quote.'],['Can you promote my existing website?','Yes. Send your website address and target locations so we can suggest search, social or paid campaigns.'],['Can I start without a website?','Yes. A Google Business Profile and social pages can help local customers call or message you directly.'],['Are approvals guaranteed?','No. Lenders, insurers and issuing authorities make their own decisions.']], [['वेबसाइट कितने में बनेगी?','पेजों की संख्या, भाषा और ज़रूरी सुविधाएँ WhatsApp पर बताएँ। उसी हिसाब से हम खर्च बताएँगे।'],['क्या मेरी मौजूदा वेबसाइट का प्रचार हो सकता है?','हाँ। वेबसाइट का लिंक और शहर भेजें। हम SEO, सोशल मीडिया या विज्ञापन का सुझाव देंगे।'],['क्या वेबसाइट के बिना शुरुआत कर सकते हैं?','हाँ। Google Business Profile और सोशल मीडिया से ग्राहक सीधे संपर्क कर सकते हैं।'],['क्या मंज़ूरी की गारंटी है?','नहीं। ऋणदाता, बीमा कंपनी और संबंधित विभाग अपने फ़ैसले खुद लेते हैं।']]).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`}${i===6?lesson(6):""}${i>=0?guide(i):""}${siteFooter(logo,i)}`
document.title=(d?d[0]:i===6?t('Contact','संपर्क'):t('Business solutions','बिज़नेस सेवाएँ'))+' | Udaan'
document.querySelectorAll('#lead [name]').forEach((x,k)=>{if(saved.length)x[x.tagName==='SELECT'?'selectedIndex':'value']=saved[k]})
widget()
}
function pop(title,html){box.innerHTML='<button class="close" aria-label="Close" onclick="box.close()">×</button><h3>'+title+'</h3>'+html;box.showModal()}
function quiz(){pop(t('What’s your goal?','आपका लक्ष्य क्या है?'),t(['Show my products online','Get more calls and leads','Register or certify my business','Fund expansion','Cover business risks','Prepare for fire inspection'],['प्रोडक्ट ऑनलाइन दिखाना','ज़्यादा कॉल पाना','रजिस्ट्रेशन या सर्टिफिकेट लेना','बिज़नेस के लिए पैसे जुटाना','बीमा लेना','फ़ायर निरीक्षण की तैयारी']).map((x,i)=>`<a class="choice" onclick="box.close()" href="${url(i)}">${serviceIcon(i)}${x}</a>`).join(''))}
function calc(){pop(t('Monthly EMI','मासिक EMI'),`<form id="loan" oninput="estimate()" onsubmit="return false">${t(['Loan amount ₹','Annual interest %','Months'],['लोन राशि ₹','सालाना ब्याज %','महीने']).map((x,i)=>`<label>${x}<input required type="number" min="${i===1?0:1}" step="${i===1?'any':1}" max="${[1e10,100,600][i]}" value="${[500000,10,36][i]}"></label>`).join('')}</form><h3 id="result"></h3><p>${t('Estimate only, excluding fees.','अनुमानित राशि, शुल्क अलग।')}</p><a href="business-loans.html" onclick="box.close()">${serviceIcon(3)}${services[3][0]}</a>`);estimate()}
function estimate(){let [p,r,n]=Array.from(loan.elements,x=>+x.value);r/=1200;result.textContent=loan.checkValidity()?'₹'+Math.round(r?p*r/(1-(1+r)**-n):p/n).toLocaleString('en-IN'):'—'}
render();onhashchange=()=>{document.querySelector("nav").classList.remove("open");(document.getElementById(location.hash.slice(1))||app).scrollIntoView()};onhashchange()

function siteFooter(brand, current){
  const form = current===6 ? '#lead' : 'contact.html'+(current>=0?'?service='+paths[current]:'')
  return `<footer class="base">
    <div class="base-inner">
      <div class="invitation">
        <h2>${t('Ready to get <span>noticed online?</span>','ऑनलाइन <span>पहचान बनाएँ।</span>')}</h2>
        <a class="btn" href="${form}">${symbolIcon('message')}${t('Discuss your project','अपने प्रोजेक्ट पर बात करें')}</a>
      </div>
      <div class="directory">
        <div>${brand}<p>${t('From your first website to your next campaign, we help customers find and reach you.','पहली वेबसाइट से लेकर अगले विज्ञापन तक, हम ग्राहकों को आपसे जुड़ने में मदद करते हैं।')}</p></div>
        <div class="service-links"><h3>${t('Services','सेवाएँ')}</h3>
          ${services.map(([name],j)=>`<a href="${url(j)}">${name}</a>`).join('')}
        </div>
        <div><h3>${t('Explore','उपयोगी लिंक')}</h3>
          <a href="index.html#home">${t('Home','होम')}</a>
          <button onclick="quiz()">${t('Find a service','सेवा चुनें')}</button>
          <button onclick="calc()">${t('EMI calculator','EMI कैलकुलेटर')}</button>
          <a href="index.html#faq">${t('FAQs','आम सवाल')}</a>
        </div>
        <div class="reach"><h3>${t('Get in touch','संपर्क करें')}</h3>
          <a href="tel:+919208312422">+91 92083 12422</a>
          <a href="${form}">${t('Contact form','संपर्क फ़ॉर्म')}</a>
          <a class="whats" href="https://wa.me/919208312422">WhatsApp</a>
        </div>
      </div>
      <div class="legal">© ${new Date().getFullYear()} Devaki Enterprises <a href="#home">${t('Back to top','ऊपर जाएँ')}</a></div>
    </div>
  </footer>`
}
