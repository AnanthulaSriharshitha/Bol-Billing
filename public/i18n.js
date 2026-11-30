// Bol Billing: Telugu / Hindi / English interface text.
// The app is written in English; this file swaps every English text on screen for the chosen language.
// Each entry: English → [Telugu, Hindi]. Rules (RX) handle text with numbers or names inside.
window.I18N = (() => {
  const TR = {
    'Add': ['జోడించు', 'जोड़ें'],
    'Records': ['రికార్డులు', 'रिकॉर्ड'],
    'Customer WhatsApp number (optional)': ['కస్టమర్ WhatsApp నంబర్ (ఐచ్ఛికం)', 'ग्राहक का WhatsApp नंबर (वैकल्पिक)'],
    'Only needed to send the bill on WhatsApp.': ['WhatsApp లో బిల్ పంపడానికి మాత్రమే అవసరం.', 'सिर्फ़ WhatsApp पर बिल भेजने के लिए चाहिए।'],
    'Finish the 10-digit number, or clear it to skip': ['10 అంకెల నంబర్ పూర్తి చేయండి, లేదా దాటవేయడానికి ఖాళీ చేయండి', '10 अंकों का नंबर पूरा करें, या छोड़ने के लिए खाली करें'],
    'No WhatsApp number. Add one to send the bill (optional):': ['WhatsApp నంబర్ లేదు. బిల్ పంపాలంటే నంబర్ ఇవ్వండి (ఐచ్ఛికం):', 'WhatsApp नंबर नहीं है। बिल भेजना हो तो नंबर डालें (वैकल्पिक):'],
    'No Telugu voice on this device, so English was used. Open the app in Microsoft Edge or on an Android phone.': ['ఈ పరికరంలో తెలుగు వాయిస్ లేదు, అందుకే ఇంగ్లీష్‌లో చెప్పింది. app ను Microsoft Edge లో లేదా Android ఫోన్‌లో తెరవండి.', 'इस डिवाइस में तेलुगु आवाज़ नहीं है, इसलिए अंग्रेज़ी में बोला। ऐप को Microsoft Edge या Android फ़ोन में खोलें।'],
    'No Hindi voice on this device, so English was used. Open the app in Microsoft Edge or on an Android phone.': ['ఈ పరికరంలో హిందీ వాయిస్ లేదు, అందుకే ఇంగ్లీష్‌లో చెప్పింది. app ను Microsoft Edge లో లేదా Android ఫోన్‌లో తెరవండి.', 'इस डिवाइस में हिंदी आवाज़ नहीं है, इसलिए अंग्रेज़ी में बोला। ऐप को Microsoft Edge या Android फ़ोन में खोलें।'],
    'No Telugu voice on this device, so announcements are in English. Microsoft Edge or an Android phone usually has one.': ['ఈ పరికరంలో తెలుగు వాయిస్ లేదు, ప్రకటనలు ఇంగ్లీష్‌లో వస్తాయి. Microsoft Edge లేదా Android ఫోన్‌లో సాధారణంగా ఉంటుంది.', 'इस डिवाइस में तेलुगु आवाज़ नहीं है, घोषणाएँ अंग्रेज़ी में होंगी। Microsoft Edge या Android फ़ोन में आमतौर पर होती है।'],
    'No Hindi voice on this device, so announcements are in English. Microsoft Edge or an Android phone usually has one.': ['ఈ పరికరంలో హిందీ వాయిస్ లేదు, ప్రకటనలు ఇంగ్లీష్‌లో వస్తాయి. Microsoft Edge లేదా Android ఫోన్‌లో సాధారణంగా ఉంటుంది.', 'इस डिवाइस में हिंदी आवाज़ नहीं है, घोषणाएँ अंग्रेज़ी में होंगी। Microsoft Edge या Android फ़ोन में आमतौर पर होती है।'],
    'Bol': ['బోల్', 'बोल'],
    'My Kirana Store': ['నా కిరాణా షాప్', 'मेरी किराना दुकान'],
    'Add it once, and every bill gets a QR with the amount filled in.': ['ఒక్కసారి జోడిస్తే, ప్రతి బిల్‌కు మొత్తం నింపిన QR వస్తుంది.', 'एक बार जोड़ें, फिर हर बिल पर रकम भरा QR आएगा।'],
    'Add items to the bill first': ['ముందు బిల్‌లో ఐటమ్‌లు చేర్చండి', 'पहले बिल में आइटम जोड़ें'],
    'Add to stock': ['స్టాక్‌లో చేర్చు', 'स्टॉक में जोड़ें'],
    'Alert below': ['కనీస స్థాయి', 'न्यूनतम स्तर'],
    'Any language: cheeni, चीनी, চিনি, చక్కెర…': ['ఏ భాషైనా: cheeni, चीनी, చక్కెర…', 'कोई भी भाषा: cheeni, चीनी, చక్కెర…'],
    'Average bill': ['సగటు బిల్', 'औसत बिल'],
    'Back to bill': ['బిల్‌కు తిరిగి వెళ్ళు', 'बिल पर वापस'],
    'Backup': ['బ్యాకప్', 'बैकअप'],
    'Backup restored': ['బ్యాకప్ తిరిగి వచ్చింది', 'बैकअप वापस आ गया'],
    'Bill': ['బిల్', 'बिल'],
    'Bills': ['బిల్లులు', 'बिल'],
    'Bills are saved in this browser and on the app server (data/bills.json). Download a backup now and then.': ['బిల్లులు ఈ బ్రౌజర్‌లో మరియు app సర్వర్‌లో (data/bills.json) సేవ్ అవుతాయి. అప్పుడప్పుడు బ్యాకప్ డౌన్‌లోడ్ చేయండి.', 'बिल इस ब्राउज़र और ऐप सर्वर (data/bills.json) में सेव होते हैं। समय-समय पर बैकअप डाउनलोड करें।'],
    'Bills done': ['చేసిన బిల్లులు', 'कुल बिल'],
    'Buying price (₹)': ['కొనుగోలు ధర (₹)', 'खरीद मूल्य (₹)'],
    'Cancel': ['రద్దు', 'रद्द करें'],
    'Cash': ['నగదు', 'नकद'],
    'Cash in drawer': ['డ్రాయర్‌లో నగదు', 'गल्ले में नकद'],
    'Checking…': ['చెక్ చేస్తోంది…', 'जाँच हो रही है…'],
    'Choose item…': ['ఐటమ్ ఎంచుకోండి…', 'आइटम चुनें…'],
    'Clear bill': ['బిల్ క్లియర్ చేయి', 'बिल साफ़ करें'],
    'Collected': ['వసూలు', 'वसूली'],
    'Could not draw the QR.': ['QR తయారు కాలేదు.', 'QR नहीं बन पाया।'],
    'Could not start the microphone.': ['మైక్రోఫోన్ మొదలుకాలేదు.', 'माइक्रोफ़ोन शुरू नहीं हुआ।'],
    'Credited to bank (UPI)': ['బ్యాంక్‌లో జమ (UPI)', 'बैंक में जमा (UPI)'],
    'Customer': ['కస్టమర్', 'ग्राहक'],
    'Customer WhatsApp number': ['కస్టమర్ WhatsApp నంబర్', 'ग्राहक का WhatsApp नंबर'],
    'Customer name (optional)': ['కస్టమర్ పేరు (ఐచ్ఛికం)', 'ग्राहक का नाम (वैकल्पिक)'],
    'Customer paid cash instead': ['కస్టమర్ నగదు ఇచ్చారు', 'ग्राहक ने नकद दिया'],
    'Date': ['తేదీ', 'तारीख'],
    'Day': ['రోజు', 'दिन'],
    'Day by day': ['రోజు వారీగా', 'दिन-ब-दिन'],
    'Day summary': ['రోజు సారాంశం', 'दिन का सारांश'],
    'Delete item': ['ఐటమ్ తొలగించు', 'आइटम हटाएँ'],
    'Deleted': ['తొలగించబడింది', 'हटा दिया'],
    'Didn’t recognise': ['గుర్తించలేదు', 'पहचान नहीं पाया'],
    'Download backup': ['బ్యాకప్ డౌన్‌లోడ్', 'बैकअप डाउनलोड करें'],
    'Edit': ['మార్చు', 'बदलें'],
    'Edit item': ['ఐటమ్ మార్చు', 'आइटम बदलें'],
    'Email this month’s report now': ['ఈ నెల రిపోర్ట్ ఇప్పుడే ఈమెయిల్ చేయి', 'इस महीने की रिपोर्ट अभी ईमेल करें'],
    'Enter a UPI ID like name@bank': ['name@bank లాంటి UPI ID ఇవ్వండి', 'name@bank जैसा UPI ID डालें'],
    'Enter a quantity': ['పరిమాణం ఇవ్వండి', 'मात्रा डालें'],
    'Enter a valid 10-digit mobile number': ['సరైన 10 అంకెల మొబైల్ నంబర్ ఇవ్వండి', 'सही 10 अंकों का मोबाइल नंबर डालें'],
    'Enter the customer’s WhatsApp number': ['కస్టమర్ WhatsApp నంబర్ ఇవ్వండి', 'ग्राहक का WhatsApp नंबर डालें'],
    'Got the number… now say the item': ['సంఖ్య వచ్చింది… ఇప్పుడు ఐటమ్ చెప్పండి', 'संख्या मिल गई… अब आइटम बोलें'],
    'Left': ['మిగిలింది', 'बचा'],
    'Listening… say items one after another. Tap the mic to stop.': ['వింటోంది… ఐటమ్‌లు ఒకదాని తర్వాత ఒకటి చెప్పండి. ఆపడానికి మైక్ నొక్కండి.', 'सुन रहा है… आइटम एक-एक करके बोलें। रोकने के लिए माइक दबाएँ।'],
    'Local names (comma separated)': ['స్థానిక పేర్లు (కామాతో వేరు చేయండి)', 'स्थानीय नाम (कॉमा से अलग करें)'],
    'Loss': ['నష్టం', 'घाटा'],
    'Mic off. Tap to start again.': ['మైక్ ఆఫ్. మళ్లీ మొదలుపెట్టడానికి నొక్కండి.', 'माइक बंद। फिर शुरू करने के लिए दबाएँ।'],
    'Microphone is blocked. Open the app in its own Chrome tab and allow the mic.': ['మైక్రోఫోన్ బ్లాక్ అయింది. app ను సొంత Chrome ట్యాబ్‌లో తెరిచి మైక్ అనుమతించండి.', 'माइक्रोफ़ोन ब्लॉक है। ऐप को अलग Chrome टैब में खोलकर माइक की अनुमति दें।'],
    'Month': ['నెల', 'महीना'],
    'Month summary': ['నెల సారాంశం', 'महीने का सारांश'],
    'Month total': ['నెల మొత్తం', 'महीने का कुल'],
    'Monthly email report': ['నెలవారీ ఈమెయిల్ రిపోర్ట్', 'मासिक ईमेल रिपोर्ट'],
    'Name': ['పేరు', 'नाम'],
    'Name and price are needed': ['పేరు మరియు ధర అవసరం', 'नाम और कीमत ज़रूरी है'],
    'Name shown on UPI': ['UPI లో చూపే పేరు', 'UPI पर दिखने वाला नाम'],
    'Needed to send the bill on WhatsApp.': ['WhatsApp లో బిల్ పంపడానికి అవసరం.', 'WhatsApp पर बिल भेजने के लिए ज़रूरी।'],
    'New bill': ['కొత్త బిల్', 'नया बिल'],
    'New item': ['కొత్త ఐటమ్', 'नया आइटम'],
    '+ New item': ['+ కొత్త ఐటమ్', '+ नया आइटम'],
    'No bills in this month.': ['ఈ నెలలో బిల్లులు లేవు.', 'इस महीने कोई बिल नहीं।'],
    'No bills on this day.': ['ఈ రోజు బిల్లులు లేవు.', 'इस दिन कोई बिल नहीं।'],
    'No customers this month.': ['ఈ నెల కస్టమర్లు లేరు.', 'इस महीने कोई ग्राहक नहीं।'],
    'No items match.': ['సరిపోయే ఐటమ్‌లు లేవు.', 'कोई आइटम नहीं मिला।'],
    'No items yet. Speak or type to start a bill.': ['ఇంకా ఐటమ్‌లు లేవు. బిల్ మొదలుపెట్టడానికి మాట్లాడండి లేదా టైప్ చేయండి.', 'अभी कोई आइटम नहीं। बिल शुरू करने के लिए बोलें या टाइप करें।'],
    'No sales on the previous day to compare.': ['పోల్చడానికి ముందు రోజు అమ్మకాలు లేవు.', 'तुलना के लिए पिछले दिन की बिक्री नहीं है।'],
    'No sales yet.': ['ఇంకా అమ్మకాలు లేవు.', 'अभी कोई बिक्री नहीं।'],
    'Not recognised. Teach it below': ['గుర్తించలేదు. కింద నేర్పించండి', 'पहचाना नहीं। नीचे सिखाएँ'],
    'Not sent': ['పంపలేదు', 'नहीं भेजा'],
    'Not sent: the app server is not running': ['పంపలేదు: app సర్వర్ నడవడం లేదు', 'नहीं भेजा: ऐप सर्वर नहीं चल रहा'],
    'OFF': ['ఆఫ్', 'बंद'],
    'ON': ['ఆన్', 'चालू'],
    'On the 1st of every month this report is emailed automatically, if Gmail is set up on the server.': ['సర్వర్‌లో Gmail సెట్ చేస్తే, ప్రతి నెల 1వ తేదీన ఈ రిపోర్ట్ ఆటోమేటిక్‌గా ఈమెయిల్ అవుతుంది.', 'सर्वर पर Gmail सेट हो तो, हर महीने की 1 तारीख को यह रिपोर्ट अपने-आप ईमेल होगी।'],
    'Pick a month first': ['ముందు నెల ఎంచుకోండి', 'पहले महीना चुनें'],
    'Profit': ['లాభం', 'मुनाफ़ा'],
    'Profit uses the buying prices set in Stock. Sample items start at 85% of the selling price, so set your real buying prices.': ['లాభం స్టాక్‌లో పెట్టిన కొనుగోలు ధరలతో లెక్కిస్తారు. నమూనా ఐటమ్‌లకు అమ్మకం ధరలో 85% పెట్టాం, మీ నిజమైన కొనుగోలు ధరలు పెట్టండి.', 'मुनाफ़ा स्टॉक में दिए खरीद मूल्य से गिना जाता है। सैंपल आइटम में बिक्री मूल्य का 85% रखा है, अपने असली खरीद मूल्य डालें।'],
    'QR needs internet the first time the app opens. On this phone you can': ['app మొదటిసారి తెరిచినప్పుడు QR కు ఇంటర్నెట్ కావాలి. ఈ ఫోన్‌లో మీరు', 'ऐप पहली बार खुलने पर QR के लिए इंटरनेट चाहिए। इस फ़ोन पर आप'],
    'Reconnecting voice… keep speaking in a moment': ['వాయిస్ మళ్లీ కనెక్ట్ అవుతోంది… కాసేపట్లో మాట్లాడండి', 'आवाज़ फिर से जुड़ रही है… थोड़ी देर में बोलें'],
    'Resend PDF automatically': ['PDF మళ్లీ ఆటోమేటిక్‌గా పంపు', 'PDF फिर से अपने-आप भेजें'],
    'Reset all data': ['మొత్తం డేటా రీసెట్', 'सारा डेटा रीसेट करें'],
    'Reset to sample items': ['నమూనా ఐటమ్‌లకు రీసెట్ అయింది', 'सैंपल आइटम पर रीसेट हो गया'],
    'Restock by voice: “20 packet Maggi aaya”': ['వాయిస్‌తో స్టాక్ చేర్చండి: “20 ప్యాకెట్ మ్యాగీ వచ్చింది”', 'आवाज़ से स्टॉक जोड़ें: “20 पैकेट मैगी आया”'],
    '+ Restock': ['+ స్టాక్ చేర్చు', '+ स्टॉक जोड़ें'],
    'Restore from backup': ['బ్యాకప్ నుండి తిరిగి తెచ్చు', 'बैकअप से वापस लाएँ'],
    'Sales': ['అమ్మకాలు', 'बिक्री'],
    'Save': ['సేవ్', 'सेव करें'],
    'Save & add': ['సేవ్ చేసి జోడించు', 'सेव करके जोड़ें'],
    'Save and show QR': ['సేవ్ చేసి QR చూపించు', 'सेव करके QR दिखाएँ'],
    'Saved': ['సేవ్ అయింది', 'सेव हो गया'],
    'Scan to pay': ['స్కాన్ చేసి చెల్లించండి', 'स्कैन करके भुगतान करें'],
    'Selling price (₹)': ['అమ్మకం ధర (₹)', 'बिक्री मूल्य (₹)'],
    'Send on WhatsApp': ['WhatsApp లో పంపు', 'WhatsApp पर भेजें'],
    'Sending…': ['పంపుతోంది…', 'भेज रहे हैं…'],
    'Set your UPI ID': ['మీ UPI ID పెట్టండి', 'अपना UPI ID डालें'],
    'Settings': ['సెట్టింగ్స్', 'सेटिंग्स'],
    'Shop name': ['షాప్ పేరు', 'दुकान का नाम'],
    'Skip': ['వదిలేయి', 'छोड़ें'],
    'Sold': ['అమ్మినవి', 'बिका'],
    'Sold at a loss': ['నష్టానికి అమ్మినవి', 'घाटे में बिका'],
    'Stock': ['స్టాక్', 'स्टॉक'],
    'Stock left': ['మిగిలిన స్టాక్', 'बचा स्टॉक'],
    'Take payment': ['చెల్లింపు తీసుకోండి', 'भुगतान लें'],
    'Tap a day to open its bills.': ['ఆ రోజు బిల్లులు చూడటానికి రోజుపై నొక్కండి.', 'उस दिन के बिल देखने के लिए दिन पर टैप करें।'],
    'Tap again to delete': ['తొలగించడానికి మళ్లీ నొక్కండి', 'हटाने के लिए फिर दबाएँ'],
    'Tap again to erase everything': ['అన్నీ తొలగించడానికి మళ్లీ నొక్కండి', 'सब मिटाने के लिए फिर दबाएँ'],
    'Tap the mic once, then say items one after another: “2 kilo cheeni… 3 Maggi…”. Tap again to stop.': ['మైక్ ఒకసారి నొక్కి, ఐటమ్‌లు ఒకదాని తర్వాత ఒకటి చెప్పండి: “రెండు కిలోల చక్కెర… మూడు మ్యాగీ…”. ఆపడానికి మళ్లీ నొక్కండి.', 'माइक एक बार दबाएँ, फिर आइटम एक-एक करके बोलें: “दो किलो चीनी… तीन मैगी…”। रोकने के लिए फिर दबाएँ।'],
    'Test the payment announcement': ['చెల్లింపు ప్రకటన పరీక్షించు', 'भुगतान की घोषणा जाँचें'],
    'That file is not a valid backup': ['ఆ ఫైల్ సరైన బ్యాకప్ కాదు', 'यह फ़ाइल सही बैकअप नहीं है'],
    'The mic listens in one language at a time. Announcements use your phone’s voice for this language if it has one, otherwise English.': ['మైక్ ఒకసారి ఒక భాషే వింటుంది. ఈ భాష వాయిస్ ఫోన్‌లో ఉంటే ప్రకటనలు అందులో, లేకపోతే ఇంగ్లీష్‌లో వస్తాయి.', 'माइक एक समय में एक ही भाषा सुनता है। इस भाषा की आवाज़ फ़ोन में हो तो घोषणाएँ उसमें, वरना अंग्रेज़ी में होंगी।'],
    ': the app server is not running (start it with node server.js or docker compose up).': [': app సర్వర్ నడవడం లేదు (node server.js లేదా docker compose up తో మొదలుపెట్టండి).', ': ऐप सर्वर नहीं चल रहा (node server.js या docker compose up से शुरू करें)।'],
    '(key not set): add the WhatsApp keys to .env on the server and restart it. Until then, bills open in WhatsApp to send manually.': ['(key సెట్ చేయలేదు): సర్వర్‌లో .env లో WhatsApp keys పెట్టి మళ్లీ మొదలుపెట్టండి. అప్పటివరకు బిల్లులు WhatsApp లో తెరుచుకుంటాయి, మీరే పంపాలి.', '(key सेट नहीं): सर्वर पर .env में WhatsApp keys डालकर फिर शुरू करें। तब तक बिल WhatsApp में खुलेंगे, आपको भेजना होगा।'],
    '(Gmail not set): add GMAIL_USER and GMAIL_APP_PASSWORD to .env on the server and restart it. Month summary still works in the app.': ['(Gmail సెట్ చేయలేదు): సర్వర్‌లో .env లో GMAIL_USER, GMAIL_APP_PASSWORD పెట్టి మళ్లీ మొదలుపెట్టండి. నెల సారాంశం app లో పనిచేస్తుంది.', '(Gmail सेट नहीं): सर्वर पर .env में GMAIL_USER और GMAIL_APP_PASSWORD डालकर फिर शुरू करें। महीने का सारांश ऐप में चलता रहेगा।'],
    '. Which item is it? The app will remember this word.': ['. ఇది ఏ ఐటమ్? app ఈ పదాన్ని గుర్తుంచుకుంటుంది.', '. यह कौन-सा आइटम है? ऐप यह शब्द याद रखेगा।'],
    'Today': ['ఈరోజు', 'आज'],
    'Top items': ['ఎక్కువగా అమ్ముడైనవి', 'सबसे ज़्यादा बिके'],
    'Total': ['మొత్తం', 'कुल'],
    'Total sales today': ['ఈరోజు మొత్తం అమ్మకాలు', 'आज की कुल बिक्री'],
    'Try sending again': ['మళ్లీ పంపి చూడు', 'फिर से भेजें'],
    'Unit': ['యూనిట్', 'इकाई'],
    'Used to make the payment QR. A merchant UPI ID works best.': ['చెల్లింపు QR తయారీకి. మర్చంట్ UPI ID బాగా పనిచేస్తుంది.', 'भुगतान QR बनाने के लिए। मर्चेंट UPI ID सबसे अच्छा है।'],
    'Voice input needs Google Chrome (on Android or computer). You can type instead.': ['వాయిస్‌కు Google Chrome కావాలి (Android లేదా కంప్యూటర్). బదులుగా టైప్ చేయవచ్చు.', 'आवाज़ के लिए Google Chrome चाहिए (Android या कंप्यूटर)। आप टाइप भी कर सकते हैं।'],
    'Voice language': ['వాయిస్ భాష', 'आवाज़ की भाषा'],
    'Voice needs internet in Chrome. Check the connection.': ['వాయిస్‌కు Chrome లో ఇంటర్నెట్ అవసరం. కనెక్షన్ చూడండి.', 'आवाज़ के लिए Chrome में इंटरनेट ज़रूरी है। कनेक्शन जाँचें।'],
    'WhatsApp auto-send': ['WhatsApp ఆటో-సెండ్', 'WhatsApp ऑटो-भेजना'],
    'Your UPI ID': ['మీ UPI ID', 'आपका UPI ID'],
    'bills': ['బిల్లులు', 'बिल'],
    'items': ['ఐటమ్‌లు', 'आइटम'],
    'open a UPI app': ['UPI app తెరవండి', 'UPI ऐप खोलें'],
    '✓ Bill sent on WhatsApp': ['✓ బిల్ WhatsApp లో పంపబడింది', '✓ बिल WhatsApp पर भेज दिया'],
    '✓ UPI payment received': ['✓ UPI చెల్లింపు వచ్చింది', '✓ UPI भुगतान मिल गया'],
    // placeholders and labels
    'Or type: 2 kg sugar, 3 maggi': ['లేదా టైప్ చేయండి: 2 కిలో చక్కెర, 3 మ్యాగీ', 'या टाइप करें: 2 किलो चीनी, 3 मैगी'],
    'Search items': ['ఐటమ్‌లు వెతకండి', 'आइटम खोजें'],
    'Same as shop name if empty': ['ఖాళీగా ఉంటే షాప్ పేరే', 'खाली हो तो दुकान का नाम'],
    'Used in the announcement': ['ప్రకటనలో వాడతాం', 'घोषणा में इस्तेमाल होगा'],
    '10-digit mobile': ['10 అంకెల మొబైల్', '10 अंकों का मोबाइल'],
    'Speak items': ['ఐటమ్‌లు చెప్పండి', 'आइटम बोलें'],
    'Type items': ['ఐటమ్‌లు టైప్ చేయండి', 'आइटम टाइप करें'],
    'Restock by voice': ['వాయిస్‌తో స్టాక్', 'आवाज़ से स्टॉक'],
  };
  const F = (te, hi) => [te, hi];
  // [regex, Telugu, Hindi]: replacement strings ($1…) or functions(match, …groups)
  const cashWord = (m, k) => m === 'UPI' ? 'UPI' : (k ? 'नकद' : 'నగదు');
  const RX = [
    [/^Alert below (.+)$/, 'కనీసం $1', 'न्यूनतम $1'],
    [/^All bills \((\d+)\)$/, 'అన్ని బిల్లులు ($1)', 'सभी बिल ($1)'],
    [/^Customers \((\d+)\)$/, 'కస్టమర్లు ($1)', 'ग्राहक ($1)'],
    [/^Running low \((\d+)\)$/, 'తక్కువగా ఉన్నవి ($1)', 'कम बचे ($1)'],
    [/^Email (.+) report to Gmail$/, '$1 రిపోర్ట్ Gmail కు పంపు', '$1 की रिपोर्ट Gmail पर भेजें'],
    [/^Total sales in (.+)$/, '$1 లో మొత్తం అమ్మకాలు', '$1 में कुल बिक्री'],
    [/^Total sales on (.+)$/, '$1 న మొత్తం అమ్మకాలు', '$1 की कुल बिक्री'],
    [/^(\d+) bills? on (\d+) days? · Profit$/, '$2 రోజుల్లో $1 బిల్లులు · లాభం', '$2 दिनों में $1 बिल · मुनाफ़ा'],
    [/^(\d+) bills? on (\d+) days? · Loss$/, '$2 రోజుల్లో $1 బిల్లులు · నష్టం', '$2 दिनों में $1 बिल · घाटा'],
    [/^(Profit|Loss) (today|that day) · sales (.+) − buying cost (.+)$/,
      (_, p, d, s, c) => `${d === 'today' ? 'ఈరోజు' : 'ఆ రోజు'} ${p === 'Profit' ? 'లాభం' : 'నష్టం'} · అమ్మకాలు ${s} − కొనుగోలు ఖర్చు ${c}`,
      (_, p, d, s, c) => `${d === 'today' ? 'आज' : 'उस दिन'} ${p === 'Profit' ? 'मुनाफ़ा' : 'घाटा'} · बिक्री ${s} − खरीद लागत ${c}`],
    [/^(\d+)% finished$/, '$1% అయిపోయింది', '$1% ख़त्म'],
    [/^(\d+)% margin$/, '$1% మార్జిన్', '$1% मार्जिन'],
    [/^Now (.+) left$/, 'ఇప్పుడు $1 మిగిలింది', 'अभी $1 बचा है'],
    [/^only (.+) left$/, '$1 మాత్రమే మిగిలింది', 'सिर्फ़ $1 बचा'],
    [/^(.+) · (.+) left$/, '$1 · $2 మిగిలింది', '$1 · $2 बचा'],
    [/^Pay to (\S+) using any UPI app$/, 'ఏ UPI app తోనైనా $1 కు చెల్లించండి', 'किसी भी UPI ऐप से $1 को भुगतान करें'],
    [/^Profit (₹[\d.,]+)\/(.+)$/, 'లాభం $1/$2', 'मुनाफ़ा $1/$2'],
    [/^Quantity received \((.+)\)$/, 'వచ్చిన పరిమాణం ($1)', 'आई मात्रा ($1)'],
    [/^Restock (.+)$/, '$1 స్టాక్ చేర్చు', '$1 का स्टॉक जोड़ें'],
    [/^Tap Send to open (\+\d+)’s WhatsApp chat with the bill ready\.$/, 'కింది బటన్ నొక్కితే $1 WhatsApp చాట్ బిల్‌తో సిద్ధంగా తెరుచుకుంటుంది.', 'नीचे बटन दबाएँ, $1 की WhatsApp चैट बिल के साथ खुलेगी।'],
    [/^To (\+\d+)$/, '$1 కు', '$1 को'],
    [/^(₹[\d.,]+) received · (UPI|Cash)$/, (_, a, m) => `${a} వచ్చింది · ${cashWord(m, 0)}`, (_, a, m) => `${a} मिले · ${cashWord(m, 1)}`],
    [/^✓ Bill will be sent to (\+\d+)$/, '✓ బిల్ $1 కు పంపబడుతుంది', '✓ बिल $1 पर भेजा जाएगा'],
    [/^(\+\d+) · (\d+) bills?$/, '$1 · $2 బిల్లులు', '$1 · $2 बिल'],
    [/^\(qty (.+?)\)\. Which item is it\? The app will remember this word\.$/, '(పరిమాణం $1). ఇది ఏ ఐటమ్? app ఈ పదాన్ని గుర్తుంచుకుంటుంది.', '(मात्रा $1). यह कौन-सा आइटम है? ऐप यह शब्द याद रखेगा।'],
    [/^Sending (?:PDF )?bill on WhatsApp to (\+\d+)…$/, '$1 కు WhatsApp లో PDF బిల్ పంపుతోంది…', '$1 को WhatsApp पर PDF बिल भेज रहे हैं…'],
    [/^✓ PDF bill sent on WhatsApp to (\+\d+)$/, '✓ PDF బిల్ $1 కు WhatsApp లో పంపబడింది', '✓ PDF बिल $1 को WhatsApp पर भेज दिया'],
    [/^Couldn’t send automatically: (.+)$/, 'ఆటోమేటిక్‌గా పంపలేకపోయాం: $1', 'अपने-आप नहीं भेज पाए: $1'],
    [/^Learned “(.+)” = (.+)$/, '“$1” = $2 నేర్చుకున్నాం', '“$1” = $2 सीख लिया'],
    [/^Stock added: (.+)$/, 'స్టాక్ చేర్చబడింది: $1', 'स्टॉक जोड़ा गया: $1'],
    [/^Added (.+)$/, '$1 చేర్చబడింది', '$1 जोड़ा गया'],
    [/^Saved (.+)$/, '$1 సేవ్ అయింది', '$1 सेव हो गया'],
    [/^Didn’t recognise (“.+”)\. Add it as a local name in Edit\.$/, '$1 గుర్తించలేదు. మార్చు లో స్థానిక పేరుగా చేర్చండి.', '$1 पहचाना नहीं। बदलें में स्थानीय नाम के रूप में जोड़ें।'],
    [/^Heard (“.*”) but found no item\. Say the item name with the quantity\.$/, '$1 విన్నాం కానీ ఐటమ్ దొరకలేదు. పరిమాణంతో ఐటమ్ పేరు చెప్పండి.', '$1 सुना पर आइटम नहीं मिला। मात्रा के साथ आइटम का नाम बोलें।'],
    [/^✓ (Telugu|Hindi) voice found: (.+)$/, (_, l, n) => `✓ ${l === 'Telugu' ? 'తెలుగు' : 'హిందీ'} వాయిస్ దొరికింది: ${n}`, (_, l, n) => `✓ ${l === 'Telugu' ? 'तेलुगु' : 'हिंदी'} आवाज़ मिली: ${n}`],
    [/^✓ Sent on WhatsApp to (\+\d+)$/, '✓ $1 కు WhatsApp లో పంపబడింది', '✓ $1 को WhatsApp पर भेज दिया'],
    [/^Not sent: (.+)$/, 'పంపలేదు: $1', 'नहीं भेजा: $1'],
    [/^✓ Report emailed to (.+)$/, '✓ రిపోర్ట్ $1 కు ఈమెయిల్ అయింది', '✓ रिपोर्ट $1 को ईमेल हो गई'],
    [/^(.+): the selling price is below the buying price\. Fix it in Stock → Edit\.$/, '$1: అమ్మకం ధర కొనుగోలు ధర కంటే తక్కువ. స్టాక్ → మార్చు లో సరిచేయండి.', '$1: बिक्री मूल्य खरीद मूल्य से कम है। स्टॉक → बदलें में ठीक करें।'],
    [/^vs previous day \((.+)\)$/, 'ముందు రోజుతో పోలిస్తే ($1)', 'पिछले दिन की तुलना में ($1)'],
    [/^: bills are sent automatically \((.+)\)\.$/, ': బిల్లులు ఆటోమేటిక్‌గా వెళ్తాయి ($1).', ': बिल अपने-आप जाते हैं ($1)।'],
    [/^: last month’s report is emailed to (.+) on the 1st of every month\.$/, ': గత నెల రిపోర్ట్ ప్రతి నెల 1వ తేదీన $1 కు ఈమెయిల్ అవుతుంది.', ': पिछले महीने की रिपोर्ट हर महीने की 1 तारीख को $1 को ईमेल होगी।'],
  ];
  // Item names and units inside any text
  const ITEMS = {
    'Cooking oil': F('వంట నూనె', 'खाने का तेल'), 'Chilli powder': F('కారం పొడి', 'लाल मिर्च पाउडर'), 'Toor dal': F('కంది పప్పు', 'अरहर दाल'),
    'Cold drink': F('కూల్ డ్రింక్', 'कोल्ड ड्रिंक'), 'Parle-G': F('పార్లే-జి', 'पारले-जी'), 'Toothpaste': F('టూత్‌పేస్ట్', 'टूथपेस्ट'),
    'Detergent': F('డిటర్జెంట్', 'डिटर्जेंट'), 'Matchbox': F('అగ్గిపెట్టె', 'माचिस'), 'Shampoo': F('షాంపూ', 'शैम्पू'),
    'Sugar': F('చక్కెర', 'चीनी'), 'Rice': F('బియ్యం', 'चावल'), 'Atta': F('గోధుమ పిండి', 'आटा'), 'Besan': F('శనగ పిండి', 'बेसन'),
    'Salt': F('ఉప్పు', 'नमक'), 'Ghee': F('నెయ్యి', 'घी'), 'Milk': F('పాలు', 'दूध'), 'Bread': F('బ్రెడ్', 'ब्रेड'), 'Eggs': F('గుడ్లు', 'अंडे'),
    'Maggi': F('మ్యాగీ', 'मैगी'), 'Tea': F('టీ పొడి', 'चायपत्ती'), 'Soap': F('సబ్బు', 'साबुन'), 'Onion': F('ఉల్లిపాయలు', 'प्याज'),
    'Potato': F('బంగాళదుంపలు', 'आलू'), 'Haldi': F('పసుపు', 'हल्दी'), 'Chips': F('చిప్స్', 'चिप्स'),
  };
  const ITEM_RX = Object.keys(ITEMS).sort((a, b) => b.length - a.length).map(n => [new RegExp('(^|[^A-Za-z-])' + n.replace(/[-]/g, '\\-') + '(?![A-Za-z])', 'g'), ITEMS[n]]);
  const UNITS = [[/\bkg\b/g, F('కిలో', 'किलो')], [/\bpkt\b/g, F('ప్యాకెట్', 'पैकेट')], [/\bpc\b/g, F('పీస్', 'पीस')], [/(\d ?|\/ ?)L\b/g, F('లీటర్', 'लीटर'), true]];

  let k = -1; // -1 English, 0 Telugu, 1 Hindi
  const words = s => {
    for (const [re, t] of ITEM_RX) s = s.replace(re, (m, pre) => pre + t[k]);
    for (const [re, t, keep] of UNITS) s = s.replace(re, keep ? (m, pre) => pre + t[k] : t[k]);
    return s;
  };
  function tr(en) {
    if (k < 0) return en;
    if (TR[en]) return TR[en][k];
    for (const r of RX) if (r[0].test(en)) return words(en.replace(r[0], r[1 + k]));
    return words(en);
  }
  const ORIG = new WeakMap(), ATTRS = ['placeholder', 'aria-label', 'title'];
  function node(n) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,svg,[data-raw]')) return;
    const cur = n.nodeValue;
    let en = ORIG.get(n);
    if (en === undefined || (cur !== en && cur !== n._tr)) { en = cur; ORIG.set(n, en); }
    const m = en.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2];
    if (!core || !/[A-Za-z]/.test(core) || core[0] === '“') { if (cur !== en) n.nodeValue = en; return; }
    const out = m[1] + tr(core) + m[3];
    if (out !== cur) { n._tr = out; n.nodeValue = out; }
  }
  function attrs(el) {
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      let en = el.getAttribute('data-en-' + a);
      if (en === null) { en = el.getAttribute(a); el.setAttribute('data-en-' + a, en); }
      const v = tr(en);
      if (el.getAttribute(a) !== v) el.setAttribute(a, v);
    }
  }
  function tree(root) {
    if (root.nodeType === 3) return node(root);
    if (root.nodeType !== 1 || root.closest('script,style')) return;
    attrs(root);
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(attrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) node(n);
  }
  let started = false;
  function setLang(code) {
    k = code.startsWith('te') ? 0 : code.startsWith('hi') ? 1 : -1;
    document.documentElement.lang = code.slice(0, 2);
    if (!started) {
      started = true;
      new MutationObserver(ms => {
        for (const m of ms) m.type === 'characterData' ? node(m.target) : m.addedNodes.forEach(tree);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    tree(document.body);
  }
  return { setLang, tr };
})();
