const paths=['website-design','digital-marketing','certifications','business-loans','insurance','fire-safety','contact']
const page=paths.indexOf(location.pathname.split('/').filter(Boolean).pop()?.replace('.html',''))
const url=i=>paths[i]+'.html'
const copy=()=>t([
['Give your business a front door that’s always open.','Someone just asked for your catalogue. Send one link with photos, specifications and a quote button on every product.','A local shop can start with one page covering hours, directions and bestsellers. A manufacturer can add filterable product ranges and downloadable specifications.','What if I already have a website?','Send us the link and one task customers struggle with. We can review the mobile layout and simplify the route from product to enquiry.','Your top three products, a few photos and the action you want visitors to take.','Plan my website'],
['Make the next local search count.','Someone nearby is searching for exactly what you sell. Can they find your location, see your work and reach you in a tap?','A salon could pair a Google Maps listing with short before-and-after reels. A machinery supplier could test search ads linked to a product page and track quotation requests.','How do we know what’s working?','Choose one outcome, like booked visits. Compare enquiries, bookings and cost per booking across campaigns before increasing spend.','Your target neighbourhoods, current social links and a comfortable monthly ad budget.','Plan my campaign'],
['Know which paperwork comes first.','A buyer asks for a certificate before placing an order. We help you identify the exact requirement and prepare for review.','For a food unit, FSSAI licensing and MSME registration serve different purposes. We map the business activity to each requirement and flag missing records before submission.','Does Udyam registration include ZED?','They’re separate. Udyam registers an MSME. ZED assesses manufacturing practices. Government Udyam registration is free on the official portal.','Your industry, business structure and the exact wording of any buyer request.','Check my requirements'],
['Put a number on your next move.','Adding a machine or stocking up for peak season? Start with how long it will take for that investment to earn money back.','For equipment, compare the monthly instalment with expected extra earnings after operating costs. For inventory, map the time between paying suppliers and collecting invoices.','Is the lowest EMI the cheapest loan?','A longer term can lower the EMI while increasing total interest. Compare fees, repayment terms and the total amount payable.','The loan purpose, approximate amount and a monthly payment you could manage in a slow month.','Discuss funding'],
['What would it cost to reopen?','If a machine stopped tomorrow, what would it take to restart production? Start your cover review with that question.','A workshop might need separate protection for fire, machinery breakdown and lost operating income. We help you compare the policy wording against those risks.','What should I check at renewal?','Review new equipment, peak stock values and changes to the premises. Check limits and exclusions with your insurer before renewing.','Your type of business, assets to protect and renewal month. Leave policy numbers out of the form.','Review my needs'],
['Make every exit easy to find.','Walk from the busiest corner of your premises to the nearest exit. Would a new employee know the way if the lights went out?','A warehouse review can cover access routes, alarm coverage and equipment service dates. We help organise observations into a list of actions for a qualified professional.','Does installing extinguishers secure a fire NOC?','Approval depends on building use and local rules. The fire authority may also review plans, exits, systems and inspection records.','Your city, building use, approximate floor area and any upcoming inspection date.','Discuss a safety review']
],[
['दुकान बंद हो, फिर भी आपका काम दिखे।','किसी ने कैटलॉग माँगा? एक लिंक भेजें जिसमें हर प्रोडक्ट की फ़ोटो, जानकारी और दाम पूछने का बटन हो।','दुकान के लिए एक पेज पर समय, रास्ता और लोकप्रिय सामान दिखाएँ। फ़ैक्टरी के लिए अलग-अलग मॉडल, फ़िल्टर और डाउनलोड करने लायक स्पेसिफिकेशन जोड़ें।','मेरी वेबसाइट पहले से है तो?','लिंक भेजें और बताएँ कि ग्राहक कहाँ अटकते हैं। हम मोबाइल पर प्रोडक्ट देखने से पूछताछ तक का रास्ता आसान बनाने के सुझाव देंगे।','तीन खास प्रोडक्ट, कुछ तस्वीरें और आपकी पसंद का संपर्क तरीका।','वेबसाइट की बात करें'],
['पास के ग्राहक आपको आसानी से ढूँढें।','कोई आपके इलाके में वही चीज़ ढूँढ रहा है जो आप बेचते हैं। क्या उसे आपका पता, काम की झलक और फ़ोन नंबर तुरंत मिलते हैं?','सैलून Google Maps के साथ काम की रील्स दिखा सकता है। मशीन विक्रेता सर्च विज्ञापन से ग्राहक को सीधे मॉडल के पेज पर लाकर कोटेशन की माँग गिन सकते हैं।','प्रचार का असर कैसे मापें?','एक लक्ष्य चुनें, जैसे बुकिंग। बजट बढ़ाने से पहले हर अभियान की पूछताछ, बुकिंग और प्रति बुकिंग खर्च की तुलना करें।','अपने इलाके, सोशल मीडिया लिंक और प्रचार का मासिक बजट।','प्रचार की योजना बनाएँ'],
['पहले कौन सा कागज़ चाहिए?','ऑर्डर देने से पहले खरीदार ने सर्टिफिकेट माँगा है? सही ज़रूरत समझने और दस्तावेज़ तैयार करने में हम मदद करेंगे।','खाद्य कारोबार में FSSAI लाइसेंस और MSME रजिस्ट्रेशन के मकसद अलग हैं। हम काम के हिसाब से ज़रूरत और अधूरे कागज़ पहचानते हैं।','क्या उद्यम के साथ ZED भी मिलता है?','दोनों अलग हैं। उद्यम MSME का पंजीकरण है और ZED निर्माण प्रक्रियाओं का आकलन करता है। सरकारी पोर्टल पर उद्यम पंजीकरण मुफ़्त है।','आपका उद्योग, फर्म का प्रकार और खरीदार की माँग।','ज़रूरत समझें'],
['बिज़नेस बढ़ाएँ, किस्त सोचकर चुनें।','नई मशीन खरीदनी है या सीज़न का स्टॉक? पहले देखें कि लगाया हुआ पैसा कब वापस आएगा।','मशीन की किस्त की तुलना खर्च काटकर बचने वाली अतिरिक्त कमाई से करें। स्टॉक के लिए सप्लायर को भुगतान से ग्राहक की पेमेंट तक का समय देखें।','क्या कम EMI वाला लोन सस्ता है?','लंबी अवधि में किस्त घट सकती है पर कुल ब्याज बढ़ सकता है। फ़ीस, शर्तें और कुल भुगतान देखें।','लोन का मकसद, अनुमानित राशि और मंदी के महीने में दे सकने वाली किस्त।','लोन पर बात करें'],
['काम फिर शुरू करने में कितना लगेगा?','अगर कल मशीन रुक जाए तो उत्पादन दोबारा शुरू करने में कितना खर्च आएगा? बीमा की समीक्षा यहीं से करें।','वर्कशॉप में आग, मशीन की खराबी और काम बंद होने से कमाई के नुकसान के लिए अलग कवर लग सकते हैं। हम पॉलिसी की शर्तें समझने में मदद करते हैं।','रिन्यूअल पर क्या देखें?','नई मशीन, सबसे ज़्यादा स्टॉक की कीमत और परिसर में बदलाव देखें। बीमा कंपनी से सीमा और अपवाद समझें।','कारोबार, संपत्ति और रिन्यूअल का महीना। पॉलिसी नंबर साझा न करें।','बीमा पर बात करें'],
['आपातकाल में रास्ता साफ़ दिखे।','अगर बिजली चली जाए तो क्या नया कर्मचारी भी बाहर निकलने का रास्ता ढूँढ पाएगा?','गोदाम में निकास, अलार्म और उपकरण की सर्विस तारीखों की जाँच ज़रूरी है। हम विशेषज्ञ के लिए सुधार की सूची तैयार करने में मदद करते हैं।','क्या अग्निशामक लगाने से NOC मिलती है?','मंज़ूरी भवन के इस्तेमाल और स्थानीय नियमों पर निर्भर है। विभाग नक्शे, निकास और निरीक्षण रिकॉर्ड भी देख सकता है।','शहर, भवन का उपयोग, क्षेत्रफल और निरीक्षण की तारीख।','सुरक्षा पर बात करें']
])
function detail(i){
let [title,intro,example,q,a,prep,cta]=copy()[i], [name,,items]=services[i]
return `<section class="feature tone${i}"><div><div class="tag">${name}</div><h1>${title}</h1><p>${intro}</p><div class="row"><button class="btn" onclick="contact(${i})">${symbolIcon('message')}${cta}</button>${i===3?'<button class="btn outline" onclick="calc()">EMI</button>':''}</div></div>${portrait(i)}</section>${lesson(i)}
<section><h2>${t('How we can help','हम कैसे मदद करेंगे')}</h2><div class="steps">${items.split('|').map((x,k)=>`<div><span>0${k+1}</span><h3>${x}</h3></div>`).join('')}</div>
<div class="grid"><div><h3>${t('What this looks like','एक उदाहरण')}</h3><p>${example}</p><h3>${q}</h3><p>${a}</p></div><div class="brief"><h3>${t('Let’s get started','शुरुआत करें')}</h3><p>${prep}</p><button class="btn" onclick="contact(${i})">${symbolIcon('message')}${cta}</button></div></div><a href="index.html#services">${symbolIcon('grid')}${t('All services','सभी सेवाएँ')}</a></section>`
}
function contact(i){location.href=url(6)+(i>=0&&i<6?'?service='+paths[i]:'')}
function enquiry(){
let i=paths.indexOf(new URLSearchParams(location.search).get('service'))
return `<section class="grid enquiry"><div><div class="tag">${t('Contact us','संपर्क करें')}</div><h1>${t('What’s next for <span>your business?</span>','आपका <span>अगला कदम?</span>')}</h1><p>${t('Tell us what you’re planning. We’ll discuss options, costs and your preferred timeline in Hindi or English.','अपनी योजना बताएँ। हम विकल्प, खर्च और समय पर हिंदी या अंग्रेज़ी में बात करेंगे।')}</p>${portrait(6)}<div class="channels"><a class="direct" href="https://wa.me/919208312422">${t('Chat on WhatsApp','WhatsApp पर बात करें')}</a><a class="dial" href="tel:+919208312422"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3h4l2 5-2 2q2 4 6 6l2-2 5 2v4q-1 3-8-1T4 10Q1 4 4 3Z"/></svg>+91 92083 12422</a></div><p>Devaki Enterprises</p></div>
<form class="brief" id="lead" onsubmit="handoff(event)"><h3>${t('Tell us about your project','अपने काम के बारे में बताएँ')}</h3>
${t(['Your name','Phone number','Business name','City','Email','Service','Preferred call time (IST)','Project details'],['नाम','फ़ोन नंबर','फर्म का नाम','शहर','ईमेल','सेवा','कॉल का समय (IST)','काम की जानकारी']).map((x,k)=>`<label>${x}${[0,1,5,7].includes(k)?' *':''}${k===5?`<select name="field5" required>${[...services, [t('Help me choose','चुनने में मदद चाहिए')]].map(([s],j)=>`<option ${j===(i<0?6:i)?'selected':''}>${s}</option>`).join('')}</select>`:k===7?`<textarea name="field7" required maxlength="800" rows="4" placeholder="${t('Your goal, timeline and rough budget…','लक्ष्य, समय और अनुमानित बजट…')}"></textarea>`:`<input name="field${k}" maxlength="90" ${['required pattern=".*[^ ].*" autocomplete="name"','type="tel" required pattern="[+]?[0-9 ]{8,18}" placeholder="+91 98765 43210"','autocomplete="organization"','autocomplete="address-level2"','type="email"','', 'type="datetime-local" min="'+new Date(Date.now()+19800000).toISOString().slice(0,16)+'"'][k]}>`}</label>`).join('')}
<p>* ${t('Required. Review and send in WhatsApp to complete your request. Please leave out ID and bank details.','अनिवार्य। अनुरोध पूरा करने के लिए WhatsApp पर संदेश जाँचकर भेजें। बैंक या पहचान पत्र की जानकारी न दें।')}</p><button class="btn direct">${t('Continue to WhatsApp','WhatsApp पर आगे बढ़ें')}</button></form></section>`
}
const wa=x=>'https://wa.me/919208312422?text='+encodeURIComponent(x)
function handoff(e){
e.preventDefault()
let fields=[...e.target.querySelectorAll('input,select,textarea')]
for(let x of fields){x.setCustomValidity(x.required&&!x.value.trim()||x.type==='tel'&&!/^\d{8,15}$/.test(x.value.replace(/\D/g,''))?t('Check this field','जानकारी जाँचें'):'');x.oninput=()=>x.setCustomValidity('');if(!x.reportValidity())return}
window.open(wa(fields.filter(x=>x.value).map(x=>x.parentNode.firstChild.textContent.replace(' *','')+': '+x.value).join('\n')),'_blank','noopener')
}
function widget(){
document.querySelector('#widget')?.remove()
document.body.insertAdjacentHTML('beforeend',`<div id="widget"><button class="btn" id="launch" onclick="toggleChat(true)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 12a9 9 0 1 0-16 6l-1 4 5-2a9 9 0 0 0 12-8Z"/><path d="M7 10h10M7 14h6"/></svg>${t('Chat','चैट')}</button><div id="chat" hidden><div class="row"><b>Udaan · ${t('Automated guide','ऑटोमैटिक गाइड')}</b><button aria-label="Close" onclick="toggleChat(false)">×</button></div><div id="thread" role="log"><p>${t('Hi! What would you like to do? Pick a topic or type a question.','नमस्ते! आपको किस काम में मदद चाहिए? विषय चुनें या सवाल लिखें।')}</p>${services.map(([s],i)=>`<button onclick="reply(this.textContent,${i})">${s}</button>`).join('')}</div><form class="row" onsubmit="event.preventDefault();reply(this.elements[0].value);this.reset()"><input maxlength="350" required aria-label="Message" placeholder="${t('Type a question…','सवाल लिखें…')}"><button aria-label="${t('Send','भेजें')}">${symbolIcon('send')}</button></form><a target="_blank" href="https://wa.me/919208312422">${t('Talk to our team on WhatsApp','WhatsApp पर टीम से बात करें')}</a></div></div>`)
}
function toggleChat(show){chat.hidden=!show;launch.style.display=show?'none':'';if(show)chat.querySelector('input').focus();else launch.focus()}
let topic=page<6?page:-1
function reply(x,i){
if(!x.trim())return
let node=document.createElement('p');node.className='mine';node.textContent=x;thread.append(node)
let k=i??[/website|web design|site|वेब|कैटलॉग/i,/adverts?|marketing|seo|social|ads|instagram|google|प्रचार|मार्केट|ग्राहक/i,/gst|zed|udyam|iso|msme|certif|रजिस्ट्रेशन|उद्यम|सर्टि/i,/loan|emi|लोन|ऋण/i,/insurance|बीमा/i,/fire|noc|आग|अग्नि/i].findIndex(r=>r.test(x))
if(k>=0)topic=k
let cost=/cost|price|budget|charge|कीमत|खर्च|दाम|कितना/i.test(x)
let msg=cost?t('For a quote, tell us your city, scope and timeline.','कोटेशन के लिए शहर, काम और समय बताएँ।'):k>=0?services[k][1]+' '+copy()[k][2]:t('I can guide you through the six services above. For this question, send it to our team on WhatsApp.','मैं ऊपर दी गई सेवाओं की जानकारी दे सकता हूँ। अपना सवाल हमारी टीम को WhatsApp पर भेजें।')
thread.insertAdjacentHTML('beforeend',`<p>${msg}</p>${topic>=0?`<a href="${url(topic)}">${services[topic][0]}</a> · `:''}<a href="${url(6)}${topic>=0?'?service='+paths[topic]:''}">${t('Contact form','संपर्क फ़ॉर्म')}</a><br><a target="_blank" href="${wa((topic>=0?services[topic][0]+' — ':'')+x)}">${t('Send on WhatsApp','WhatsApp पर भेजें')}</a>`)
thread.scrollTop=thread.scrollHeight
}

function portrait(i){
  const scenes=[
    '<rect x="7" y="12" width="50" height="40" rx="5"/><path d="M7 23h50M14 18h1m6 0h1M23 31l-7 6 7 6m18-12 7 6-7 6M35 29l-6 16"/>',
    '<path d="M9 27h14l27-14v38L23 38H9ZM23 27v11m-9 0 5 14h9l-5-14M56 25l5-4m-5 12h6m-6 7 5 4"/>',
    '<path d="M32 47H9V11h46v18M17 21h29M17 29h14M17 37h8M39 47l-2 12 8-5 9 5-3-12"/><circle cx="45" cy="39" r="11"/><path d="m40 39 4 4 6-8"/>',
    '<path d="M17 11h32M17 22h32M22 11c22 0 22 23 0 23h-5l23 21"/>',
    '<path d="M32 6Q43 14 54 14v15q0 18-22 29Q10 47 10 29V14Q21 14 32 6ZM21 31l8 8 15-17"/>',
    '<path d="M31 6c1 16-19 21-17 36 3 20 36 20 37-3 1-8-3-14-7-18 0 7-4 9-4 9S42 14 31 6ZM32 34c-1 8-14 14 0 22 14-7 4-19 0-22Z"/>',
    '<path d="M7 13h41v26H24L12 48v-9H7ZM49 24h9v25h-6v9l-11-9H30M17 25h1m9 0h1m9 0h1"/>',
    '<path d="M10 26h44v29H10ZM7 26l6-16h38l6 16M19 26v-4m13 4v-4m13 4v-4M19 55V38h12v17m7-17h8v7h-8Z"/>'
  ]
  return `<figure class="portrait shot${i}"><img src="photo${i}.jpg" alt="" fetchpriority="high">
    <svg class="stamp" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${scenes[i]}</svg>
    </figure>`
}

function guide(i){
 const entries=[
 [`How much website do you need?
One offer, one page|Running a seasonal promotion? Bring visitors straight to the offer, show the price or starting range and give them a booking button. A focused page works well when every visitor has the same decision to make.
A site for local customers|Give each service its own page. Show the areas you cover, directions and opening hours. Answer the questions customers usually ask on their first call in the language they use at home.
A catalogue for trade buyers|Let buyers compare sizes, materials and model numbers. Include the selected product in the WhatsApp enquiry so your sales team can reply with availability and a quote.
Try the 30-second test|Hand a phone to someone who has never visited your site. Can they tell what you sell, where you work and how to ask for a price in half a minute? Watch where they pause. That’s a good place to start a redesign.
What changes the cost of a website?|A second language, product photography, online payments and appointment scheduling all affect the scope. Ask for a breakdown of the build, domain renewal, hosting and ongoing updates.
What should I check before launch?|Open the site on mobile data, submit a test enquiry and confirm it reaches the right person. Check map directions, phone numbers and both languages. Agree who will own the domain and update the content.`,
`आपके काम के लिए कैसी वेबसाइट सही है?
एक ऑफ़र, एक पेज|त्योहार पर खास छूट दे रहे हैं? विज्ञापन से ग्राहक को सीधे ऑफ़र पर लाएँ। कीमत या शुरुआती रेट दिखाएँ और पास में बुकिंग का बटन रखें। जब ग्राहक को एक ही फ़ैसला लेना हो तो एक पेज काफ़ी हो सकता है।
स्थानीय ग्राहकों के लिए वेबसाइट|हर सेवा को अलग पेज दें। इलाके, दुकान तक का रास्ता और खुलने का समय लिखें। पहली कॉल पर लोग जो सवाल पूछते हैं, उनके जवाब उनकी भाषा में दें।
थोक खरीदारों के लिए कैटलॉग|खरीदार साइज़, सामग्री और मॉडल नंबर की तुलना कर सकें। WhatsApp संदेश में चुना हुआ मॉडल जोड़ें ताकि आपकी टीम तुरंत स्टॉक और भाव बता सके।
30 सेकंड में जाँचें|किसी नए व्यक्ति को फ़ोन पर वेबसाइट दिखाएँ। क्या आधे मिनट में उन्हें समझ आया कि आप क्या बेचते हैं, कहाँ काम करते हैं और भाव कैसे पूछें? जहाँ वे रुकें, वहीं से सुधार शुरू करें।
वेबसाइट की कीमत किन बातों पर निर्भर है?|दूसरी भाषा, फ़ोटोग्राफ़ी, ऑनलाइन पेमेंट और बुकिंग से खर्च बदलता है। डिज़ाइन, डोमेन रिन्यूअल, होस्टिंग और अपडेट का खर्च अलग-अलग पूछें।
लॉन्च से पहले क्या जाँचें?|मोबाइल डेटा पर साइट खोलें। फ़ॉर्म भरकर देखें कि संदेश सही व्यक्ति तक पहुँचा या नहीं। मैप, फ़ोन नंबर और दोनों भाषाएँ जाँचें। डोमेन किसके नाम होगा और बदलाव कौन करेगा, यह तय करें। `],
[`Where should your first campaign run?
Google Search and Maps|When customers search for a service nearby, accurate hours, categories, photos and directions help them choose. For search ads, match each search phrase to a page that answers that exact need.
Instagram and Facebook|Show a product in use, answer a common objection or take viewers behind the scenes. Try the same offer as a short video and a photo post. Compare the conversations each one starts.
WhatsApp follow-up|Give each campaign its own opening message. Ask for the product, quantity and location, then record which enquiries become quotes and which quotes become sales.
What did a booking actually cost?|Imagine spending ₹6,000 on ads that bring 30 enquiries and six bookings. That’s ₹200 per enquiry and ₹1,000 in ad spend per booking. Compare that figure with the profit on each booking before increasing your budget.
Should I start with SEO or paid ads?|SEO helps service pages become easier to find over time. Paid ads can test demand for a specific offer or location sooner. If your landing page is unclear, fix it before paying for more visits.
What belongs in a monthly review?|Look at spend, qualified enquiries, bookings and sales by channel. Separate advertising spend from management fees. Pick one change to test next month so you can see what made a difference.`,
`पहला विज्ञापन कहाँ चलाएँ?
Google सर्च और मैप्स|आसपास सेवा ढूँढने वालों के लिए सही समय, श्रेणी, तस्वीरें और रास्ता ज़रूरी हैं। सर्च विज्ञापन से लोगों को उसी पेज पर भेजें जहाँ उनकी ज़रूरत का जवाब मिले।
Instagram और Facebook|प्रोडक्ट का इस्तेमाल दिखाएँ, किसी आम शंका का जवाब दें या काम की झलक दिखाएँ। एक ही ऑफ़र की रील और फ़ोटो पोस्ट आज़माएँ। देखें किससे ज़्यादा बातचीत शुरू हुई।
WhatsApp पर आगे की बात|हर अभियान के लिए अलग शुरुआती संदेश रखें। प्रोडक्ट, मात्रा और जगह पूछें। लिखें कि कितनी पूछताछ पर भाव भेजा और कितने ऑर्डर मिले।
एक बुकिंग पर कितना खर्च हुआ?|मान लीजिए ₹6,000 के विज्ञापन से 30 लोगों ने संपर्क किया और छह बुकिंग मिलीं। हर पूछताछ पर ₹200 और हर बुकिंग पर ₹1,000 लगे। बजट बढ़ाने से पहले इसे एक बुकिंग पर होने वाले मुनाफ़े से मिलाएँ।
पहले SEO करें या विज्ञापन चलाएँ?|SEO से समय के साथ आपके पेज सर्च में आसानी से मिल सकते हैं। विज्ञापन से किसी इलाके या ऑफ़र की माँग जल्दी परख सकते हैं। पहले जाँच लें कि पेज पर ऑफ़र साफ़ है।
हर महीने क्या देखें?|हर माध्यम का खर्च, काम की पूछताछ, बुकिंग और बिक्री देखें। विज्ञापन का खर्च और मैनेजमेंट फ़ीस अलग रखें। अगले महीने एक बदलाव आज़माएँ ताकि उसका असर समझ आए। `],
[`Which document does your buyer need?
MSME and Udyam|If the buyer needs proof of MSME registration, check the enterprise name and activity on your Udyam record against the details on your quotation.
ZED and ISO|A tender may specify a ZED level or an ISO standard. Confirm the exact wording, the site covered and the submission deadline before planning an assessment.
GST and FSSAI|Tax registration and food licensing answer different questions. Your activities, locations and scale help determine which requirements apply.
Read the purchase order twice|If a buyer asks for ISO 9001 for a manufacturing site, check whether the certificate covers that location and activity. A matching company name alone may be insufficient.
What can delay an application?|Different spellings of a business name, outdated addresses and missing activity records can lead to follow-up queries. Compare records before submitting.
Who issues the certificate?|The relevant authority or certification body makes the decision. We help organise records, identify gaps and prepare responses.`,
`खरीदार को कौन सा दस्तावेज़ चाहिए?
MSME और उद्यम|अगर खरीदार को MSME पंजीकरण का प्रमाण चाहिए तो उद्यम रिकॉर्ड में फर्म का नाम और काम का विवरण अपने कोटेशन से मिलाएँ।
ZED और ISO|टेंडर में ZED का स्तर या ISO का कोई खास मानक माँगा जा सकता है। जाँच से पहले सही शब्द, लागू परिसर और अंतिम तारीख की पुष्टि करें।
GST और FSSAI|कर पंजीकरण और खाद्य लाइसेंस के उद्देश्य अलग हैं। कारोबार की गतिविधि, जगह और पैमाने के अनुसार ज़रूरतें बदलती हैं।
ऑर्डर की शर्तें ध्यान से पढ़ें|अगर खरीदार फ़ैक्टरी के लिए ISO 9001 माँगता है तो देखें कि सर्टिफिकेट में वही स्थान और गतिविधि शामिल हैं। सिर्फ़ कंपनी का नाम मिलना काफ़ी नहीं हो सकता।
आवेदन में देरी क्यों होती है?|फर्म के नाम की अलग वर्तनी, पुराने पते और अधूरे रिकॉर्ड से अतिरिक्त सवाल आ सकते हैं। आवेदन से पहले विवरण मिलाएँ।
सर्टिफिकेट कौन देता है?|फ़ैसला संबंधित विभाग या प्रमाणन संस्था का है। हम रिकॉर्ड व्यवस्थित करने, कमियाँ खोजने और जवाब तैयार करने में मदद करते हैं।`],
[`Match repayment to your cash flow
Machinery finance|Include delivery, installation and training in your estimate. Check when the first payment falls due against the date the machine can start earning.
Working capital|List supplier payment dates beside expected customer receipts. The widest gap shows when the business may need short-term funds.
MUDRA enquiries|Describe the activity you want to fund and how you will use the money. Ask a participating lender which category and eligibility rules apply.
A 30-day gap to plan for|If you pay a supplier on day 15 and your customer pays on day 45, you need to cover 30 days. Include wages and rent due in that period when estimating the gap.
What should I compare in two offers?|Compare the amount you actually receive, annual percentage rate, instalment schedule, fees and early repayment conditions. Check whether the rate can change.
Can I rely on the EMI estimate?|The calculator assumes a fixed rate and equal monthly payments. Confirm the final repayment schedule and charges with the lender.`,
`किस्त को कमाई के हिसाब से चुनें
मशीनरी फ़ाइनेंस|मशीन की डिलीवरी, इंस्टॉलेशन और ट्रेनिंग का खर्च जोड़ें। पहली किस्त की तारीख और मशीन से आमदनी शुरू होने की तारीख मिलाएँ।
वर्किंग कैपिटल|सप्लायर को भुगतान और ग्राहकों से पैसे मिलने की तारीखें साथ लिखें। सबसे बड़ा अंतर बताएगा कि कब अतिरिक्त रकम की ज़रूरत पड़ सकती है।
मुद्रा लोन|बताएँ कि पैसा किस काम के लिए चाहिए और कहाँ खर्च होगा। योजना से जुड़े ऋणदाता से लागू श्रेणी और पात्रता पूछें।
30 दिन के अंतर की तैयारी|अगर सप्लायर को 15वें दिन और ग्राहक से आपको 45वें दिन भुगतान होता है तो 30 दिन का खर्च सँभालना होगा। इस दौरान मिलने वाली तनख्वाहों और किराये का खर्च भी जोड़ें।
दो प्रस्ताव कैसे मिलाएँ?|खाते में मिलने वाली रकम, वार्षिक प्रतिशत दर, किस्तें, फ़ीस और समय से पहले भुगतान की शर्तें मिलाएँ। पूछें कि दर बदल सकती है या नहीं।
EMI का अनुमान कितना सही है?|कैलकुलेटर स्थिर ब्याज दर और समान मासिक किस्तें मानता है। अंतिम किस्तों और शुल्क की पुष्टि ऋणदाता से करें।`],
[`What would you need to replace?
Stock and premises|List inventory by location and note the highest value held during peak season. Check how the policy treats stock stored away from your usual address.
Equipment|Record each machine’s model, age and replacement cost. Ask whether electrical and mechanical breakdown require separate cover.
People|For group health cover, check eligible employees, dependent rules, waiting periods and nearby network hospitals.
Before the festive rush|A shop may hold twice its usual stock before a festival. Check the policy limit and ask the insurer about temporary increases before extra goods arrive.
What is a deductible?|It is the portion of a covered loss you bear under the policy. Compare the deductible as well as the premium when reviewing quotes.
What records help with a claim?|Keep invoices, asset lists and dated photos in a secure place. Follow the insurer’s reporting deadlines and document requirements if a loss occurs.`,
`नुकसान के बाद क्या बदलना पड़ेगा?
स्टॉक और परिसर|हर जगह का माल और सीज़न में उसका सबसे अधिक मूल्य लिखें। दूसरे पते पर रखे सामान की पॉलिसी शर्तें जाँचें।
उपकरण|हर मशीन का मॉडल, उम्र और नई मशीन की कीमत लिखें। पूछें कि बिजली या मशीन की खराबी के लिए अलग कवर चाहिए या नहीं।
कर्मचारी|समूह स्वास्थ्य बीमा में पात्रता, आश्रितों के नियम, प्रतीक्षा अवधि और पास के नेटवर्क अस्पताल देखें।
त्योहार से पहले की तैयारी|त्योहार पर दुकान में सामान्य से दोगुना स्टॉक हो सकता है। सामान आने से पहले बीमा सीमा जाँचें और अस्थायी बढ़ोतरी के बारे में कंपनी से पूछें।
डिडक्टिबल क्या है?|कवर किए गए नुकसान का वह हिस्सा जो पॉलिसी के अनुसार आप खुद चुकाते हैं। प्रस्तावों में प्रीमियम के साथ यह राशि भी देखें।
क्लेम में कौन से रिकॉर्ड काम आते हैं?|बिल, संपत्ति की सूची और तारीख वाली तस्वीरें सुरक्षित रखें। नुकसान होने पर बीमा कंपनी की सूचना समय सीमा और दस्तावेज़ संबंधी निर्देश मानें।`],
[`A walkthrough before inspection
Walk the exit routes|Start at workstations and storage areas. Note blocked passages, unclear signs and doors that staff cannot readily use to leave.
Review equipment records|Match each alarm and extinguisher to its location and service record. Flag missing tags or overdue checks for a qualified technician.
Include every shift|Identify who alerts staff, assists visitors and checks attendance at the assembly point. Include temporary workers in the briefing.
After a layout change|New shelving can hide an exit sign or block access to equipment. Repeat the walkthrough after moving stock and ask a qualified professional to review the revised layout.
What should an inspection file contain?|Gather available floor plans, equipment service reports, drill records and earlier notices. Confirm the local authority’s checklist for your building.
How often should equipment be checked?|Follow the applicable local rules, manufacturer instructions and professional service schedule. Record the next due date and assign someone to follow up.`,
`निरीक्षण से पहले परिसर का जायज़ा
निकास तक चलकर देखें|काम और भंडारण वाली जगहों से शुरू करें। बंद रास्ते, अस्पष्ट संकेत और बाहर निकलने में बाधा डालने वाले दरवाज़े नोट करें।
उपकरणों का रिकॉर्ड|हर अलार्म और अग्निशामक की जगह और सर्विस रिकॉर्ड मिलाएँ। टैग गायब हो या जाँच की तारीख निकल गई हो तो योग्य तकनीशियन को बताएँ।
हर शिफ़्ट की तैयारी|तय करें कि कौन सूचना देगा, आगंतुकों की मदद करेगा और तय सुरक्षित जगह पर हाज़िरी लेगा। अस्थायी कर्मचारियों को भी समझाएँ।
लेआउट बदलने के बाद|नई शेल्फ़ निकास का संकेत ढक सकती है या उपकरण तक पहुँच रोक सकती है। स्टॉक हटाने या रखने के बाद फिर से जाँचें और विशेषज्ञ से नया लेआउट दिखाकर सलाह लें।
निरीक्षण की फ़ाइल में क्या रखें?|उपलब्ध नक्शे, सर्विस रिपोर्ट, अभ्यास का रिकॉर्ड और पुराने नोटिस रखें। स्थानीय विभाग से अपने भवन की सूची की पुष्टि करें।
उपकरण कब जाँचें?|स्थानीय नियम, निर्माता के निर्देश और विशेषज्ञ के सर्विस कार्यक्रम का पालन करें। अगली तारीख लिखें और ज़िम्मेदारी तय करें।`],
[`Make the first conversation count
Start with your business|Tell us what you sell, who buys it and where you operate. A public website or social profile can help us understand your current setup.
Name one priority|More calls, a catalogue for buyers or a certificate for a tender? Tell us what needs to happen first and whether you have a deadline.
Choose how to talk|Use the form for a detailed request or call directly for a quick question. Mention whether you prefer Hindi or English and suggest a convenient time.
A sample enquiry|“I run a furniture workshop in Jaipur. I’d like a Hindi and English catalogue for 25 designs, with a WhatsApp button for each item. Can we discuss costs on Friday afternoon?”
When is my request sent?|The form opens a draft in WhatsApp. Review the details and press Send there. Your preferred call time is a request until we confirm it with you.
What should I leave out?|Please keep passwords, OTPs, bank information, identity documents and policy numbers out of the enquiry. A short summary is enough to start.`,
`पहली बातचीत में क्या बताएँ?
कारोबार से शुरुआत करें|क्या बेचते हैं, किसे बेचते हैं और कहाँ काम करते हैं, यह बताएँ। वेबसाइट या सोशल मीडिया का सार्वजनिक लिंक भी दे सकते हैं।
एक प्राथमिकता चुनें|ज़्यादा कॉल, खरीदारों के लिए कैटलॉग या टेंडर के लिए सर्टिफिकेट? सबसे ज़रूरी काम और उसकी अंतिम तारीख बताएँ।
बात करने का तरीका|विस्तार के लिए फ़ॉर्म भरें या छोटे सवाल के लिए सीधे कॉल करें। अपनी पसंद की भाषा और सुविधाजनक समय बताएँ।
संदेश का उदाहरण|“जयपुर में मेरी फ़र्नीचर वर्कशॉप है। मुझे 25 डिज़ाइन का हिंदी और अंग्रेज़ी कैटलॉग चाहिए। हर डिज़ाइन पर WhatsApp बटन हो। क्या शुक्रवार दोपहर को खर्च पर बात हो सकती है?”
अनुरोध कब भेजा जाएगा?|फ़ॉर्म से WhatsApp पर संदेश खुलेगा। उसे पढ़कर वहाँ भेजें दबाएँ। कॉल का समय हमारी पुष्टि के बाद तय होगा।
क्या साझा नहीं करना चाहिए?|पासवर्ड, OTP, बैंक विवरण, पहचान पत्र और पॉलिसी नंबर न भेजें। शुरुआत के लिए थोड़ी जानकारी काफ़ी है।`],
[`Where are you starting from?
I rely on referrals|Give happy customers a link they can pass along. A small website with real work samples, service areas and a WhatsApp button makes introductions easier.
People visit but rarely call|Check the page your ads lead to. If the offer is hard to find or the enquiry form asks too much, visitors may leave before you hear from them.
I’m opening a new location|Plan the launch around your opening date. Review registrations, equipment cover and fire safety while preparing local listings and opening offers.
One product, two routes to a sale|A tile supplier can show room photos on Instagram for homeowners and a specification catalogue for contractors. Both audiences can reach the same team with different questions already filled in on WhatsApp.`,
`आप कहाँ से शुरुआत कर रहे हैं?
ग्राहक पहचान से आते हैं|खुश ग्राहकों को ऐसा लिंक दें जिसे वे दूसरों को भेज सकें। वेबसाइट पर अपने काम की तस्वीरें, सेवा क्षेत्र और WhatsApp बटन रखें।
लोग साइट देखते हैं पर कॉल कम आती हैं|विज्ञापन से खुलने वाला पेज देखें। अगर ऑफ़र ढूँढना मुश्किल है या फ़ॉर्म बहुत लंबा है तो लोग बिना संपर्क किए लौट सकते हैं।
नई शाखा खोल रहा हूँ|उद्घाटन की तारीख से योजना बनाएँ। स्थानीय लिस्टिंग और ऑफ़र तैयार करते समय पंजीकरण, उपकरण बीमा और अग्नि सुरक्षा भी जाँचें।
एक प्रोडक्ट, बिक्री के दो रास्ते|टाइल विक्रेता घर बनाने वालों को Instagram पर सजे कमरों की तस्वीरें और ठेकेदारों को तकनीकी कैटलॉग दिखा सकता है। दोनों अलग-अलग सवालों वाले तैयार WhatsApp संदेश से एक ही टीम तक पहुँच सकते हैं।`]
 ]
 const [title,...rows]=t(...entries[i<0?7:i]).split('\n')
 const parts=rows.map(x=>x.split('|'))
 const [tip,body]=parts[3]
 return `<section class="guide"><div class="tag">${t('Practical guide','काम की बातें')}</div><h2>${title}</h2>
 <div class="options">${parts.slice(0,3).map(([h,p],j)=>`<div><h3>${h}</h3><p>${p}</p>${i<0?`<a href="${url(j)}">${serviceIcon(j)}${services[j][0]}</a>`:''}</div>`).join('')}</div>
 <div class="note"><h3>${tip}</h3><p>${body}</p></div>
 ${parts.slice(4).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
 <div class="row">${i===6?`<a href="#lead" class="btn">${symbolIcon('form')}${t('Start my enquiry','फ़ॉर्म भरें')}</a>`:`<button class="btn" onclick="contact(${i})">${symbolIcon('message')}${t('Discuss my project','अपने काम पर बात करें')}</button>`}
 ${i>=0&&i<6?`<a class="btn outline" href="${url([1,0,3,2,5,4][i])}">${serviceIcon([1,0,3,2,5,4][i])}${services[[1,0,3,2,5,4][i]][0]}</a>`:''}</div></section>`
}

function lesson(i){
  const lessons = [
    [
      ['Could a buyer choose after closing time?', 'A customer sees a chair at 10 pm. If your website shows the size, finish and delivery area, they can check whether it fits and send the model number while the shop is closed.', 'Which details should go beside the photo?', 'Start with the last three questions buyers asked before ordering. For a chair, that might be seat height, fabric options and delivery cost. Put those answers next to the enquiry button.', 'A shopper compares furniture on a mobile catalogue'],
      ['दुकान बंद होने के बाद भी ग्राहक कैसे चुनें?', 'रात दस बजे किसी को आपकी कुर्सी पसंद आई। वेबसाइट पर माप, रंग और डिलीवरी का इलाका लिखा हो तो वे घर में जगह नापकर उसी समय मॉडल नंबर भेज सकते हैं।', 'फ़ोटो के साथ क्या लिखना चाहिए?', 'ऑर्डर देने से पहले ग्राहकों ने जो तीन सवाल पूछे थे, उनसे शुरुआत करें। कुर्सी के लिए सीट की ऊँचाई, कपड़े के विकल्प और डिलीवरी का खर्च हो सकते हैं। ये जवाब पूछताछ के बटन के पास रखें।', 'फ़ोन पर फ़र्नीचर का कैटलॉग देखते हुए ग्राहक']
    ],
    [
      ['Which post brings buyers to your door?', 'A reel can reach thousands of people outside your delivery area. Mentioning your city, price and order deadline helps nearby buyers decide whether to contact you.', 'Would you choose 100 likes or 5 orders?', 'If sales are the goal, compare completed orders and profit after ad costs. Give each post its own WhatsApp message, then mark which conversations led to a sale.', 'A small business owner photographs ceramics for a social post'],
      ['किस पोस्ट से ग्राहक दुकान तक आएँगे?', 'आपकी रील हज़ारों ऐसे लोगों तक पहुँच सकती है जिनके शहर में आप डिलीवरी नहीं करते। शहर, दाम और ऑर्डर की आखिरी तारीख लिखने से स्थानीय ग्राहक जल्दी तय कर पाते हैं कि संपर्क करें या नहीं।', '100 लाइक या 5 ऑर्डर, क्या ज़्यादा काम आया?', 'अगर लक्ष्य बिक्री है तो पूरे हुए ऑर्डर और विज्ञापन का खर्च घटाकर बचे मुनाफ़े की तुलना करें। हर पोस्ट का शुरुआती WhatsApp संदेश अलग रखें और देखें किस बातचीत से बिक्री हुई।', 'सोशल मीडिया पोस्ट के लिए कप की फ़ोटो लेतीं उद्यमी']
    ],
    [
      ['Why can the right product still miss a tender?', 'A buyer may need proof that a particular factory follows a quality standard. If the certificate lists another site or activity, the buyer may be unable to accept it, even when the sample passes inspection.', 'What should I check before paying a fee?', 'Match the standard, scope, site and validity dates to the tender. If a requirement is unclear, ask the buyer for written clarification before applying.', 'Quality engineers review an inspection checklist in a workshop'],
      ['अच्छा प्रोडक्ट होने पर भी टेंडर क्यों छूट सकता है?', 'खरीदार माँग सकता है कि जिस फ़ैक्टरी में सामान बनता है, वहीं गुणवत्ता का मानक लागू हो। प्रमाणपत्र में दूसरी जगह या अलग काम दर्ज है तो सैंपल पास होने पर भी दस्तावेज़ अस्वीकार हो सकता है।', 'फ़ीस देने से पहले क्या जाँचें?', 'टेंडर में लिखा मानक, काम का दायरा, परिसर और वैधता की तारीखें प्रमाणपत्र से मिलाएँ। शर्त साफ़ न हो तो आवेदन से पहले खरीदार से लिखित में पूछें।', 'वर्कशॉप में निरीक्षण की सूची जाँचते इंजीनियर']
    ],
    [
      ['Can a profitable month still leave you short?', 'A customer may pay in 60 days while your first EMI is due in 30. The order can earn a profit and still leave you without enough cash for the instalment.', 'How do I spot a shortfall?', 'Suppose you have ₹30,000 available after wages and rent. A ₹24,000 EMI leaves ₹6,000. If a repair costs ₹10,000 before the customer pays, you are ₹4,000 short. Try this with your slowest month.', 'A garment workshop owner checks expenses against a ledger'],
      ['मुनाफ़े के बाद भी किस्त के पैसे कम कैसे पड़ते हैं?', 'ग्राहक 60 दिन में पैसे देगा, पर पहली EMI 30 दिन में देनी है। ऑर्डर में मुनाफ़ा होते हुए भी किस्त की तारीख पर नकद कम पड़ सकता है।', 'कमी का अंदाज़ा कैसे लगाएँ?', 'मान लें वेतन और किराये के बाद ₹30,000 बचे। ₹24,000 की किस्त के बाद ₹6,000 रहेंगे। ग्राहक के भुगतान से पहले ₹10,000 की मरम्मत आई तो ₹4,000 कम पड़ेंगे। यही हिसाब सबसे कम बिक्री वाले महीने का लगाएँ।', 'सिलाई यूनिट की मालकिन बही में खर्च जाँचती हुईं']
    ],
    [
      ['Would today’s cover replace today’s stock?', 'A policy bought when shelves were half full may leave a gap during a busy season. Location, policy limits and the way stock is valued can all affect a claim.', 'What if stock rises from ₹5 lakh to ₹8 lakh?', 'With a ₹5 lakh stock limit, ₹3 lakh of value sits above that limit. Some policies also reduce partial claims for underinsurance. Ask the insurer to explain the calculation in writing before peak season.', 'A warehouse manager records stock levels on a tablet'],
      ['क्या आज के स्टॉक के लिए बीमा काफ़ी है?', 'जब गोदाम आधा भरा था तब ली गई पॉलिसी त्योहार के सीज़न में कम पड़ सकती है। माल की जगह, बीमा सीमा और मूल्य तय करने का तरीका क्लेम पर असर डालते हैं।', 'स्टॉक ₹5 लाख से बढ़कर ₹8 लाख हो जाए तो?', 'अगर स्टॉक की बीमा सीमा ₹5 लाख है तो ₹3 लाख का माल उस सीमा से ऊपर है। कुछ पॉलिसियों में कम बीमा होने पर आंशिक नुकसान के क्लेम में भी कटौती होती है। सीज़न से पहले कंपनी से लिखित में हिसाब समझें।', 'गोदाम में टैबलेट पर स्टॉक दर्ज करते प्रबंधक']
    ],
    [
      ['Could a first-time visitor find the exit?', 'Staff may know a second way out, but a visitor has to follow the signs. A stack of cartons can hide a sign or narrow the escape route just when everyone needs it.', 'What can we check on a normal workday?', 'Walk the route from a visitor’s seat to the assembly point. Check that signs are visible and paths are clear. Report obstructions promptly and have a qualified professional assess the escape routes.', 'A wall-mounted extinguisher beside a clear exit route'],
      ['पहली बार आए व्यक्ति को निकास दिखेगा?', 'कर्मचारियों को दूसरा रास्ता पता हो सकता है, लेकिन आगंतुक संकेत देखकर ही बाहर निकलेंगे। डिब्बों का ढेर संकेत छिपा सकता है या ज़रूरत के समय रास्ता सँकरा कर सकता है।', 'सामान्य दिन में क्या जाँच सकते हैं?', 'आगंतुक की सीट से तय सुरक्षित स्थान तक चलकर देखें। संकेत साफ़ दिखें और रास्ते खुले हों। रुकावट की सूचना तुरंत दें और योग्य विशेषज्ञ से निकास मार्गों की जाँच करवाएँ।', 'खुले निकास मार्ग के पास दीवार पर लगा अग्निशामक']
    ],
    [
      ['Why share your goal before asking for a price?', 'A shop that wants local calls may need just one page. A supplier with 200 products may need search, filters and a catalogue. Knowing what your customer should do helps us estimate the work more accurately.', 'What if I don’t know my budget yet?', 'Share one must-have feature and one thing that can wait. For example, start with WhatsApp orders and consider online payments later. Ask for separate estimates for each stage.', 'A business enquiry being discussed by phone'],
      ['कीमत पूछते समय अपना मकसद क्यों बताएँ?', 'दुकान पर फ़ोन कॉल बढ़ाने के लिए एक पेज काफ़ी हो सकता है। 200 प्रोडक्ट वाले सप्लायर को सर्च, फ़िल्टर और कैटलॉग चाहिए हो सकते हैं। ग्राहक से आप क्या करवाना चाहते हैं, यह जानकर खर्च का बेहतर अनुमान लगता है।', 'अगर अभी बजट तय नहीं है तो?', 'एक ज़रूरी सुविधा और एक ऐसी चीज़ बताएँ जो बाद में हो सकती है। जैसे अभी WhatsApp पर ऑर्डर लें और ऑनलाइन पेमेंट बाद में जोड़ें। दोनों चरणों का खर्च अलग पूछें।', 'फ़ोन पर ग्राहक की ज़रूरत समझतीं सलाहकार']
    ],
    [
      ['What happens after someone recommends you?', 'A friend shares your shop’s name. The buyer checks their phone for photos, prices and opening hours. If they find an old number or a closed location, a good recommendation can end there.', 'Try a two-minute customer check', 'Search your business name and city on someone else’s phone. Compare the number and hours across Maps, social media and your website. Then try calling from each listing.', 'A shop owner checking a phone in a lighting store'],
      ['किसी ने आपकी दुकान का नाम बताया। फिर क्या?', 'सिफ़ारिश मिलने पर ग्राहक फ़ोन पर तस्वीरें, दाम और खुलने का समय देखता है। पुराना नंबर या गलत पता मिले तो बात वहीं रुक सकती है।', 'दो मिनट के लिए ग्राहक बनकर देखें', 'किसी दूसरे के फ़ोन पर अपने कारोबार का नाम और शहर खोजें। मैप्स, सोशल मीडिया और वेबसाइट पर फ़ोन नंबर और समय मिलाएँ। फिर हर जगह से कॉल करके देखें।', 'लाइट की दुकान में फ़ोन देखते दुकानदार']
    ]
  ]
  const [title,why,question,answer,alt]=lessons[i][hi?1:0]
  return `<section class="lesson"><img src="lesson${i}.webp" loading="lazy" decoding="async" alt="${alt}">
    <div><div class="lesson-label">${symbolIcon('book')}${t('Why it matters','यह क्यों ज़रूरी है')}</div>
    <h2>${title}</h2><p>${why}</p><details><summary>${question}</summary><p>${answer}</p></details></div></section>`
}

function symbolIcon(key){
 const artwork={
   book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
   grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
   message:'<path d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-7 4v-4q-2-1-2-3V7a3 3 0 0 1 3-3Z"/><path d="M7 9h9m-9 4h6"/>',
   form:'<path d="M14 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M9 15l1-4 9-9 3 3-9 9Z"/>',
   send:'<path d="m2 10 20-8-8 20-3-9-9-3Zm9 3L22 2"/>',
   compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
   screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M2 8h20M9 21h6m-3-4v4"/>'
 }
 return `<svg class="symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${artwork[key]}</svg>`
}
function serviceIcon(i){return `<img class="service-symbol" src="${icons[i]}.svg" alt="">`}
