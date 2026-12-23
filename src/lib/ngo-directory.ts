import { NGOS, ngoHref } from '@/lib/ngos';

/**
 * The searchable directory on /animal-ngos. Three layers: groups with their own page (ngos.ts), groups people can contact
 * (CONTACTS), and animal groups on the Animal Welfare Board of India list that we have no contact details for (RECOGNISED).
 * Size goes by what a group says it runs, never by quality: big = a hospital or several centres; medium = one shelter,
 * clinic or ambulance; small = volunteers, feeding or foster homes. Blank = the group does not say.
 */
export type Size = 'big' | 'medium' | 'small' | '';
export type DirectoryItem = { name: string; cities: string[]; size: Size; note: string; phones: Array<{ number: string; label?: string }>; href?: string; page?: string };

/** city | name | size (b, m, s or -) | phones, comma separated | website | note */
const CONTACTS = `
Ahmedabad|Bezuban Charitable Trust|b|+91 88664 21316, +91 97141 35771|https://www.bezubancharitabletrust.com/|Hospital and ambulances at Valad. Listed as 24 hours
Ahmedabad|Asha and Pets Foundation|s|+91 97141 06509, +91 98796 65656|https://ashaandpets.org/|Emergency rescue, fostering and free adoptions. Best reached in the daytime
Ahmedabad|Animal Care Charitable Trust|m|+91 97270 53682|https://www.animalcares.org/|Free treatment for injured street animals, Paldi
Ahmedabad|SPCA Ahmedabad|m||https://www.spcaahmedabad.org/|Cruelty cases, shelter and vet support
Ahmedabad|Maa Animal Foundation|-||https://maaanimalfoundation.com|Rescue, vet care, sterilisation and adoption. Also covers Gandhinagar
Ahmedabad|The Abhaydaan Charitable Trust|m||https://abhaay.org|Lifetime care sanctuary at Pipan
Amritsar|Animal Welfare and Care Services|-|+91 98150 44044||Ranjit Avenue. Number from a pet directory
Amritsar|Zariyaan For Voiceless|-|+91 99142 78427||Lahori Gate. Number from a pet directory
Bengaluru|PfA Wildlife Hospital|b|+91 99000 25370|https://www.pfawildlifehospital.org/|Wild animals and birds only. On call all year
Bengaluru|Karuna Animal Welfare Association|m|+91 80 2341 1181|https://karunaanimalwelfare.org/|Shelter and ambulance. Accident cases day and night
Bengaluru|Sarvoham Animal Foundation|m|1800 102 8032|https://sarvoham.org/|Street dog rescue, treatment and rehoming, JP Nagar. Toll free
Bengaluru|ALAI Rescues|m|+91 97392 88282|https://alairescues.in/|Runs rescue ambulances
Bengaluru|SARWA|-|+91 92415 37109, +91 99452 13796|https://sarwa.ngo/|Injured animals. Listed as 24 hours
Bengaluru|Voice of Stray Dogs (VOSD)|b||https://www.vosd.in/|Lifelong sanctuary and free remote vet advice. Does not offer dogs for adoption
Bhopal|Rescue Routes|m|+91 70672 23922|https://www.rescueroutes.org/|Rescue, treatment and sterilisation of street animals
Chandigarh, Mohali, Panchkula|MowgliAid|m|+91 80549 11911|https://mowgliaid.org/|Animal ambulance, including large animals
Chandigarh, Mohali, Panchkula|The Bhau Project|m|+91 88470 08090|https://thebhauproject.com/|Ambulances, medical care and shelter
Chandigarh, Mohali, Panchkula|Furever Friends|s|+91 82838 05252|https://www.facebook.com/ifureverfriends/|Volunteer-run rescue, treatment and adoption
Chandigarh|SPCA Chandigarh|b|+91 172 269 6450, +91 172 269 6491|https://chandigarh.gov.in/helpline|Hospital and office lines on the official helpline page
Chandigarh|Society for Welfare of Animals|m||https://chdanimalhusbandry.gov.in/Welfare.aspx|Government shelter and infirmary, Sector 38
Mohali|Whooftown Foundation|m||https://whooftown.com/|Street dog rescue, rehoming and boarding, Dhakoran Khurd
Mohali|RAFAT NGO Foundation|s||http://rafatngo.in|Feeding, first aid, adoption and fostering, Zirakpur
Chennai|Animal Care Trust|m|+91 90031 50947|https://animalrehab.org/|Shelter in New Washermenpet
Chennai|Besant Memorial Animal Dispensary|m||https://www.ts-bmad.org/|Outpatient clinic and permanent care, Adyar
Chennai|SANS Animal Welfare Trust|m||https://www.sanstrust.org/|Rescue and rehoming, with first-year care after adoption
Chennai|Madras Animal Rescue Society|m||https://madrasanimalrescuesociety.org/|Shelter near Tiruporur and sterilisation drives. Contact by email
Chennai|Prithvi Animal Welfare Society|m||https://paws.org.in/|Shelter, feeding and sterilisation. Also covers Chengalpattu
Coimbatore|The Pawsome People Project|-|+91 99408 54800|https://pawsomepeople.org/|Treats and releases injured street dogs
Dehradun|Raahat Animal Hospital (PFA Dehradun)|b|+91 99976 99474||WhatsApp text only, 10 am to 4 pm. Hospital and sanctuary on Sahastradhara Road
Dehradun|Healing Saathi|b|+91 72920 05697, +91 86799 65697||Sanctuary and vet hospital, Selaqui and west Dehradun
Dehradun|Hope For Animals|-|+91 78180 37628||Treats and rehomes injured dogs, Sudhowala
Dehradun|Doon Animal Welfare|m|+91 79002 83333||Cow shelter, dog sanctuary and emergency rescue, Hasanpur
Dehradun|Samarth India Charitable Trust|m|+91 95481 47061||Shelter for special-needs dogs, Dalanwala
Delhi|Delhi Stray Animal Care Foundation (DeSAC)|-|+91 99997 75775|https://desac.org/|Emergency rescue
Delhi|Pet Animal Welfare Society (PAWS)|m|+91 98100 36255|https://www.pawsindia.org/|Low-cost clinic
Delhi|Sonadi Charitable Trust|-|+91 92127 97696, +91 98100 54693|https://sonadicharitabletrust.org/|WhatsApp on the second number
Delhi|Delhi SPCA|b|+91 11 2396 5369, +91 11 2397 2805|https://development.delhi.gov.in/development/dspca|Government-run animal hospital
Delhi|Karan Puri Foundation|m|+91 98100 13673|http://www.karanpurifoundation.org/|Rescue and ambulance service
Delhi|Kannan Animal Welfare|m||https://kannananimalwelfare.org/|Shelter, rescue, sterilisation and adoption, Kapashera
Delhi|Red Paws Rescue|m||https://www.redpawsrescue.com/our-work|Ambulance rescue, rehoming and sterilisation
Goa|Goa Animal Welfare Trust|b||http://www.gawt.org|Animal hospital, shelter and adoption in South Goa
Gurugram|Umeed For Animals Foundation|m|+91 99999 56541|https://umeedforanimals.org/|Rescue, recovery and adoption events. 10 am to 4 pm
Gurugram|Safe House for Animals|m||https://www.safehouseforanimals.org/|Shelter, free clinic and adoption
Gurugram|Karma Animal Foundation|m||https://www.karmaanimalfoundation.org/|Shelter for about 100 dogs. Contact by email
Gurugram|Jeev Aashraya Gurugram|s|+91 98219 47927|https://www.jeevaashraya.com/gurugram|Feeder network and community kitchen. No rescue van
Hyderabad|AASRA|m|+91 78939 93955, +91 99498 72527|https://weaasra.org/|Long-term shelter and adoption, Bowrampet
Hyderabad|Animal Warriors Conservation Society|-|+91 96978 87888|https://www.awcsindia.org/|Mainly wildlife rescue
Hyderabad|Animal Welfare Society|m|+91 88850 00588|https://www.animalwelfaresociety.in/|Centre number. Ask for hours
Hyderabad|RAR Charitable Trust|s||https://www.rarcharitabletrust.org/animal-welfare/|Rescue, vet care, adoption and fostering
Indore|Jasraj Animal Shelter (TAWS)|m|+91 87706 72085|https://www.facebook.com/jasrajanimalsheltertaws/|Rescue, treatment and shelter near Rau bypass
Indore|People For Animals Indore|-|+91 94797 13971|https://www.peopleforanimalsindia.org/|Not a 24-hour line
Indore|Samta Jivdaya Trust|-||https://www.samta-jivdaya.org/|Rescue, vaccination, sterilisation and adoption
Indore|Vale of Dogs Foundation|s||https://valeofdogs.com|Feeding, medical rescue and rehoming
Indore|The Canine Help|s||https://www.instagram.com/thecaninehelp/|Care, behaviour help and adoption appeals. Contact on Instagram
Indore|AWARE|-||http://www.awareindore.org|Sterilisation, rabies camps and help with conflicts. Contact by email
Jaipur|Dakash Animal Welfare Foundation|m|+91 96944 71194|https://www.dakashanimalwelfarefoundation.com/|Rescue, free clinic, kennels and adoption. Listed as 24 hours
Jaipur|Jaipur Animal Welfare Association|m|+91 99839 04242, +91 88753 33397|https://www.jaipuranimalwelfareassociation.org/|Shelters old and disabled animals. Gives guidance, not rescue
Jaipur|Jaipur Canine Club|s|+91 93528 53116|https://www.jprcanine.com/about|Volunteer group
Kochi|DAYA Animal Welfare Organisation|m|+91 62384 17127|https://dayaawo.org/|Rescue and adoptions. Based in Muvattupuzha, so ask if it can reach you
Kolkata|Love N Care For Animals|m|+91 94330 75715, +91 98300 37693|https://www.lovencareforanimals.co.in/|Shelter and mobile clinics for dogs, cattle, horses and birds
Kolkata|PRCA Chhaya Animal Hospital|b|+91 98302 11138, +91 98302 79138|https://prca-chhaya.in/|Hospital, shelter and dog ambulances
Kolkata|Bela Seshe|s|+91 86228 78874|https://belaseshe.org/|Small volunteer group
Kolkata|Kolkata Street Dog Welfare Foundation|s|+91 90889 24285|https://kolkatastreetdogfoundation.co.in/|Mainly feeding, with medical care when needed
Kolkata|Ashari, People For Animals Kolkata|b||https://peopleforanimalsko.wixsite.com/website|Shelter and hospital, Mukundapur
Lucknow|Jeev Aashraya|b|+91 80093 92222, +91 80095 21111|https://www.jeevaashraya.com/|Cattle and dogs. Animal hospital line: +91 74588 50912
Lucknow|IGSS (Indu Sewa Sansthan)|m|+91 98382 22033, +91 98394 22033|https://igssngo.com/animal_welfare|Rescue, shelter homes and adoption
Lucknow|Pyaare Panje Animal Welfare Foundation|s|+91 93052 12752|https://pyaarepanje.org/|Small volunteer group with a recovery shelter, Jankipuram Extension
Lucknow|ITLC Foundation|m||https://itlcfoundation.org/animal-welfare|Rescue, shelters and adoption
Lucknow|Aasra The Helping Hands|s||https://www.instagram.com/aasrathehelpinghands/|Rescue, feeding, adoption and fostering. Contact on Instagram
Ludhiana|People For Animals Ludhiana|-|+91 88474 96541, +91 81465 66551|https://www.peopleforanimalsindia.org/|Vardhman Nagar. Number from a pet directory
Mumbai|Mumbai Animal Association|m|+91 86553 70005|https://maa-india.org/|Kandivali, Borivali and Dahisar
Mumbai|Save Our Strays|-|+91 98201 41310|https://www.saveourstraysmumbai.org/|Mainly sterilisation
Mumbai|Animals Matter To Me|-|+91 99207 37737, +91 99201 12227|https://amtmindia.org/|Rescue and care
Mumbai|World For All Animal Care and Adoptions|s||https://www.worldforall.co|Finds homes through a network of vetted foster families
Mumbai|Utkarsh Animal Hospital|b||https://www.utkarshglobalfoundation.org/animalwelfare/hospital/utkarsh-animal-hospital-mumbai|Hospital with more than 400 kennels
Mumbai|Animal Rescue and Care|m||https://animalrescueandcare.com|Rescue and shelter for special-needs dogs, Vikhroli and Kurla
Mumbai|Human Welfare Charitable Trust|-||https://human-welfare.org/animal-welfare/|Rescue and sterilisation drives, Malad West
Mysuru|People For Animals Mysuru|b|+91 98456 54429, +91 821 259 8213|https://pfamysore.org/|Shelter, clinic, wildlife rescue and adoption. 9 am to 10 pm
Nagpur|People For Animals Vidarbha|m|+91 99215 46863|https://peopleforanimalsindia.org/units/details/60|Shelter at Bhandewadi
Nagpur|Nagpur Street Dogs|s||https://www.nagpurstreetdog.org/|Community rescue, treatment and rehoming. Contact by email
Nagpur|Rise for Tails|m||https://www.risefortails.org/|Rescue and treatment centre. Contact by email
Navi Mumbai|Jeevrakshak Social Foundation|m||https://jeevrakshaksocialfoundation.org|Emergency rescue, recovery shelter and adoption, Kharghar
Navi Mumbai|Hands That Heal Animal Care Foundation|m|+91 77189 82119|https://www.handsthatheal.in|Shelter and rehoming near Panvel. Number from a pet directory
Navi Mumbai|Furever Meals|s||https://www.furevermeals.org/|Feeding group. Contact form on its site
Noida|Nishabd Dog Shelter|m|+91 80101 00700|https://nishabd.org/|No-kill shelter, Sector 115. 9 am to 7 pm, Monday to Saturday
Noida|Noida Animal Shelter and Hospital (SPCA)|b|+91 99993 52343|https://spcanoida.blogspot.com/|Sector 94
Noida|Save A Stray|m|+91 98996 00421|https://saveastray.in/|Feeding, shelter, treatment and adoption
Noida|House of Stray Animals|-|+91 98180 48398|https://www.facebook.com/hsanoida|Number from its Facebook page
Noida|PAM POSH Foundation|-|+91 92204 41116|https://www.facebook.com/poshfoundation.in|Number from its Facebook page
Noida|Vaikuntha Animal Rescue and Wellness Centre|m||https://vaikuntha.co.in/|Rescue, surgery and recovery, Greater Noida West
Noida|Hope 4 Speechless Souls|m||https://hope4speechlesssouls.org.in/|Shelter for paralysed and disabled dogs
Pune|Blue Cross Society of Pune|m|1800 419 9005|https://bcspune.org/|Free clinic for street animals. Toll free
Pune|Saahas For Animals|m|+91 84595 92034|https://saahasforpune.org/|Day and night response. Also covers Pimpri-Chinchwad
Pune|Mission Possible Foundation|b|+91 99218 81894|https://missionpossiblepune.org|Two shelters and rehoming
Pune|Animal Rescue Trust|m||https://animalrescuetrust.org/about|Rescue centre and retirement home, Manjri to Theur road
Pune|Sinhgad Animal Welfare Charitable Trust|s||https://sawct.org|Volunteer rescue, rehoming, lost and found
Surat|Prayas Team|m|+91 98251 19081|http://www.prayas-india.org/|Accident and trauma care for dogs and cats
Surat|Nature Club Surat (SPCA)|-|+91 98254 80908, +91 98250 57678|| Bird, kite-string and snake rescue, Vesu
Surat|Premal Jivdaya Trust|m|+91 77788 84411, +91 76229 38000||Injured animals and birds, Parvat Patiya. Second number after 7 pm
Surat|Karuna Pakshi Tirth Hospital|b|+91 94290 18441||Bird and animal hospital, Parle Point. Number not re-checked
Thane|Thane CPCA|b|+91 87676 12344, +91 93222 71966|https://www.thanecpca.org/|Hospital, mobile clinics and ambulances. 9:30 am to 6:30 pm
Thane, Mumbai|RAWW|-|+91 76666 80202, +91 98697 80202|https://www.raww.in/|Wild animals. The helpline finds the nearest rescuer
Thane, Mumbai|Wildlife Welfare Association|-|+91 97573 22901|https://www.wwaindia.org/|Wildlife only
Thane|Hope Animals Welfare Foundation|m|+91 91362 63344|https://www.hopeanimalcare.in/|Shelter. 9 am to 6 pm, Monday to Saturday
Thane|Mypalclub Foundation|m|+91 93246 99829|https://www.mypalclub.org/|Mobile street treatment. 10 am to 6 pm, closed Wednesday
Thane|PAWS Dombivli|-|+91 98201 61114|https://www.facebook.com/pawsthane|Last visible post was in August 2024, so check first
Thane|PAWS Asia|m||https://pawsasia.org|Centre for injured and disabled dogs, Murbad
Thane|Khushiyaan Foundation, Home for Paws|m||https://khushiyaanfoundation.org/homeforpaws.php|Shelter for treated dogs, with adoption
Thane|Dombivli Animal Welfare Association|s||https://www.facebook.com/dombivlianimalwelfareassociation/|Street animal care, sterilisation and adoption. Contact on Facebook
Vadodara|VCARE (Vadodara Centre for Animal Rescue and Emergency)|m|+91 94090 27166|https://www.vadodaracare.org.in/contactus.php|Shelter for disabled and abandoned animals, near Padra
Vadodara|Vadodara SPCA|b||http://www.vadodaraspca.org|Hospital, shelter and ambulances, Chapad
`;

/** state: group @ city or district; ... Names from the AWBI list of recognised organisations dated 31 May 2026. */
const RECOGNISED = `
Andhra Pradesh: SPCA Kakinada@Kakinada; People for Animals@Kakinada; Animal Rescue Organization@Kakinada; SPCA Kurnool@Kurnool; Blue Cross of Kurnool@Kurnool; Blue Cross Youth Sewa Sangham@Kurnool; People for Animals@Guntur; Help For Animals Society@Guntur; People For Animals@East Godavari; Blue Cross Association@Rajahmundry; Pragathi SPCA@Anantapur; Adarsha SPCA@Anantapur; Blue Cross Animals and Environmental Welfare Society@Visakhapatnam; Blue Cross Society of Srikakulam@Srikakulam
Assam: Assam State SPCA@Guwahati; Blue Cross Society of Assam@Guwahati; People for Animals@Guwahati; Hailakandi SPCA@Hailakandi; Morigaon District SPCA@Morigaon
Bihar: State SPCA Bihar@Patna; Blue Cross Society of Patna@Patna; Blue Cross Society@Madhubani
Dadra and Nagar Haveli: Silvassa Animal Welfare Society@Silvassa
Delhi: Stray Care@Delhi; Stray Relief and Animal Welfare (STRAW)@Delhi; Kalyani Animal Welfare Foundation@Delhi; Jeevan Jyoti Animal Welfare Society@Delhi; Society for Animal Welfare Organisation@Delhi
Goa: Goa SPCA@Goa; People for Animals Goa@Goa; International Animal Rescue@Goa
Gujarat: People For Animals@Ahmedabad; 4LEG Rescue Foundation@Ahmedabad; Gujarat SPCA@Vadodara; RRSA@Anand; SPCA Banaskantha@Banaskantha; Sabarkantha District SPCA@Sabarkantha
Haryana: Dog Rescue Organisation@Yamunanagar; SPCA Yamunanagar@Yamunanagar; Ambala SPCA@Ambala; Haryana SPCA@Ambala; Blue Cross Society@Hisar; People for Animals Haryana Rural@Hisar; SPCA Sonepat@Sonipat; SPCA Rohtak@Rohtak; SPCA Kaithal@Kaithal; SPCA Mohindergarh@Mahendragarh; SPCA Panchkula@Panchkula; SPCA Jind@Jind; People For Animals@Jind; SPCA Kurukshetra@Kurukshetra; SPCA Bhiwani@Bhiwani; People for Animals@Charkhi Dadri; SPCA Fatehabad@Fatehabad; People for Animals@Fatehabad; SPCA Panipat@Panipat; People for Animals@Faridabad
Himachal Pradesh: District SPCA@Mandi; SPCA Una@Una; SPCA Solan@Solan; People for Animals@Solan; Stray Dogs Birth Control Society@Shimla; Manali Strays Trust@Manali
Jammu and Kashmir: SPCA Jammu@Jammu; SPCA Kashmir@Srinagar; Companion Animal Welfare Society@Kathua
Jharkhand: People For Animals@Ranchi; SPCA Jharkhand@Ranchi; Animal Welfare Trust@Ranchi; Jharkhand Animal Welfare Society@Jamshedpur; People For Animals@Dumka
Karnataka: SPCA Mysore@Mysuru; Animal Welfare Association@Mysuru; Animal Rescue and Rehabilitation Trust@Bengaluru; Care of Voiceless Animals Trust@Bengaluru; Spandana Animal Welfare and Prakruthi Seva Society@Bengaluru; Wildlife Rescue and Rehabilitation Centre@Bengaluru; People For Animals@Hubballi; Kodagu SPCA@Madikeri; SPCA Hassan@Hassan; ASRA@Chikkaballapur; Animal Welfare Society@Chitradurga
Kerala: SPCA Thiruvananthapuram@Thiruvananthapuram; Animal Rescue Kerala@Thiruvananthapuram; Street Dog Watch Association@Thiruvananthapuram; VOICE@Thiruvananthapuram; Karuna SPCA@Kochi; PAWS Thrissur@Thrissur; People for Animals@Thrissur; SPCA Thrissur@Thrissur; Kozhikode SPCA@Kozhikode; SPCA Kannur@Kannur; SPCA Kollam@Kollam; People for Animals@Kollam; SPCA Kottayam@Kottayam; SPCA Palakkad@Palakkad; SPCA Alappuzha@Alappuzha; SPCA Wayanad@Wayanad; SPCA Malappuram@Malappuram; Idukki SPCA@Idukki; SPCA Pathanamthitta@Pathanamthitta
Madhya Pradesh: People For Animals@Gwalior
Maharashtra: All India Animal Welfare Association@Mumbai; People For Animals@Mumbai; Rroaming Paws Foundation@Mumbai; Humane Society International India@Mumbai; Voice of Animals in Distress@Navi Mumbai; Animal Welfare Association@Navi Mumbai; Thane SPCA@Thane; Animal Welfare Society@Thane; SPCA Pune@Pune; Jeevraksha Animal Welfare Trust@Pune; Canine Control and Care Trust@Pune; Nagpur SPCA@Nagpur; SPCA Saoner@Nagpur; Deolali SPCA@Nashik; SPCA Kolhapur@Kolhapur; Chandrapur SPCA@Chandrapur; People for Animals@Chandrapur; Jalna SPCA@Jalna; Sprash SPCA@Jalna; Jalna District Animal Welfare Society@Jalna; Pashu Kalyan Mandal (SPCA)@Parbhani; AWARE@Parbhani; People for Animals@Solapur; People for Animals@Wardha; Nanded SPCA@Nanded; Buldhana SPCA@Buldhana; People For Animals@Sangli; Universal Animal Welfare Society@Beed; People for Animals@Bhandara
Manipur: SPCA Imphal@Imphal; People For Animals@Imphal; Manipur State Animal Welfare Society@Imphal; People For Animals@Thoubal; Voluntary Animal Welfare Organisation@Thoubal
Mizoram: Hnahthial Animal Welfare Association@Aizawl
Nagaland: Animal Welfare Society of Nagaland@Kohima; Naga SPCA@Dimapur
Odisha: Animal Welfare Society of Orissa@Bhubaneswar; Orissa State Council for Animal Welfare@Bhubaneswar; People for Animals@Bhubaneswar; State SPCA Orissa@Cuttack; District SPCA@Cuttack; District SPCA@Puri; Animal Rescue and Maintenance Youths (ARMY)@Rourkela; People for Animals@Rourkela; District SPCA@Sundargarh; People For Animals@Berhampur; District SPCA@Ganjam; District SPCA@Dhenkanal; District Animal Welfare Organisation@Dhenkanal; District SPCA@Nayagarh; District SPCA@Mayurbhanj; District SPCA@Keonjhar; District SPCA@Balasore; People for Animals@Balasore; District SPCA@Bhadrak; SPCA Kandhamal@Kandhamal; District SPCA@Gajapati; District SPCA@Jagatsinghpur; People for Animals@Jagatsinghpur; District SPCA@Jharsuguda; District SPCA@Bargarh; District SPCA@Kendrapara; People For Animals@Kendrapara; SPCA Angul@Angul; People for Animals@Angul; SPCA Boudh@Boudh; District SPCA@Rayagada; District SPCA@Sambalpur; District SPCA@Koraput; District SPCA@Jajpur; District SPCA@Balangir; District SPCA@Khurda
Puducherry: SPCA Pondicherry@Puducherry; Blue Cross Society of Pondicherry@Puducherry
Punjab: SPCA Amritsar@Amritsar; Animal Welfare Charitable Trust@Amritsar; SPCA Ludhiana@Ludhiana; Jalandhar SPCA@Jalandhar; People for Animals@Jalandhar; SPCA Mohali@Mohali; Jain Animal Welfare Society@Patiala; Compassion for Animal Welfare Association@Patiala; SPCA Bathinda@Bathinda; SPCA Ropar@Ropar; People for Animals@Ropar; SPCA Moga@Moga; District SPCA@Gurdaspur; SPCA Faridkot@Faridkot; SPCA Shahid Bhagat Singh Nagar@Nawanshahr
Rajasthan: Sneh Animal Welfare Foundation@Jaipur; Blue Cross Animal Welfare Society@Jaipur; SPCA Jodhpur@Jodhpur; SPCA Bikaner@Bikaner; Canine Welfare Society@Bikaner; International Desert Animal Welfare Organisation@Bikaner; Kota Animal Welfare Trust@Kota; The Voice of Street Animals Society@Sikar; District SPCA@Sikar; Siddhi Animal Welfare Society@Jhunjhunu
Tamil Nadu: SPCA Chennai@Chennai; People for Animals@Chennai; Voice for Animals Charitable Trust@Chennai; Bairavan Animal Welfare Centre@Chennai; Trust for Animal Welfare@Chennai; Blue Cross of Coimbatore@Coimbatore; Coimbatore District SPCA@Coimbatore; People for Animals@Coimbatore; People for Animals@Madurai; District SPCA@Tiruchirappalli; SPCA Salem@Salem; SPCA Vellore@Vellore; People for Animals@Vellore; New World Animal Rescue (Blue Cross)@Vellore; Nilgiri SPCA@Ooty; Erode District SPCA@Erode; Hosur Animal Welfare Society@Hosur; SPCA Thanjavur@Thanjavur; People for Animals@Kumbakonam; SPCA Tirunelveli@Tirunelveli; SPCA Tuticorin@Thoothukudi; SPCA Cuddalore@Cuddalore; SPCA Nagapattinam@Nagapattinam; SPCA Villupuram@Villupuram; SPCA Thiruvannamalai@Tiruvannamalai; Arunachala Animal Sanctuary and Rescue Shelter@Tiruvannamalai; SPCA Dindigul@Dindigul; Society for Animal Welfare@Dindigul; Kanchipuram District SPCA@Kanchipuram; Blue Cross of Kanchipuram@Kanchipuram; SPCA Namakkal@Namakkal; SPCA Pudukkottai@Pudukkottai; SPCA Dharmapuri@Dharmapuri; SPCA Theni@Theni; Thiruvarur District SPCA@Thiruvarur; Rural Society for Animal Welfare@Perambalur; Jeeva Karunya Animal Welfare Charitable Trust@Nagercoil
Telangana: SPCA Hyderabad and Secunderabad@Hyderabad; Animal Rescue and Rehabilitation Society@Hyderabad; Vets Society for Animal Welfare and Rural Development@Hyderabad; Kakatiya SPCA@Warangal; Society of Animal Welfare@Khammam
Tripura: People for Animals@Agartala; Animal Welfare Centre@Agartala; Animal Welfare and Nurture Organisation@Agartala; k-Nine An Animal Welfare Society@Agartala; Belonia Animal Welfare Centre@Belonia
Uttar Pradesh: People For Animals@Lucknow; Blue Cross of Lucknow@Lucknow; Animal Welfare Council of India@Lucknow; Kanpur SPCA@Kanpur; SPCA Agra@Agra; Bareilly SPCA@Bareilly; SPCA Allahabad@Prayagraj; SPCA Saharanpur@Saharanpur; People for Animals Trust@Ghaziabad; SPCA Jhansi@Jhansi; SPCA Azamgarh@Azamgarh; Basti SPCA@Basti; SPCA Hathras@Hathras; SPCA Kushinagar@Kushinagar; People for Animals@Firozabad; SPCA Firozabad@Firozabad; People for Animals@Amroha; Unnao SPCA@Unnao; People for Animals@Unnao; People for Animals@Shahjahanpur; People for Animals@Sonbhadra; Society For Human And Animal Welfare@Pilibhit
Uttarakhand: SPCA Haridwar@Haridwar; District SPCA@Nainital; District SPCA@Almora; SPCA Pauri Garhwal@Pauri; District SPCA@Bageshwar; District SPCA@Uttarkashi; SPCA Udham Singh Nagar@Udham Singh Nagar; SPCA Pithoragarh@Pithoragarh; SPCA Chamoli@Chamoli; District SPCA@Tehri Garhwal; SPCA Champawat@Champawat
West Bengal: Calcutta SPCA@Kolkata; Friends of Dogs@Kolkata; Mother of Stray Dogs and Cats@Kolkata; Animal Welfare Society of Veterinarians@Kolkata; Howrah Animal Welfare Organisation@Howrah; Uluberia SPCA@Howrah; Burdwan District SPCA@Bardhaman; Burdwan Society for Animal Welfare@Bardhaman; People for Animals@Siliguri; People for Animals@Alipurduar; Sundarban Animal Welfare Organisation@South 24 Parganas; People for Animals International Trust@Nadia
`;

/** Cities and size for the groups that have their own page. "All India" shows whatever city is chosen. */
const FEATURED: Record<string, [string[], Size]> = {
  'blue-cross-of-india': [['Chennai'], 'big'], 'cupa-bengaluru': [['Bengaluru'], 'big'], 'charlies-animal-rescue-centre': [['Bengaluru'], 'medium'],
  'animal-aid-unlimited-udaipur': [['Udaipur'], 'big'], 'help-in-suffering-jaipur': [['Jaipur'], 'big'], 'friendicoes-delhi': [['Delhi', 'Gurugram'], 'big'],
  'sanjay-gandhi-animal-care-centre': [['Delhi'], 'big'], 'people-for-animals': [['All India'], 'big'], 'wildlife-sos': [['Delhi', 'Agra', 'Vadodara', 'Srinagar'], 'big'],
  'welfare-of-stray-dogs-mumbai': [['Mumbai'], 'medium'], 'bombay-spca': [['Mumbai'], 'big'], 'yoda-mumbai': [['Mumbai', 'Navi Mumbai', 'Thane'], 'medium'],
  'in-defense-of-animals-india': [['Mumbai', 'Navi Mumbai'], 'big'], 'resq-pune': [['Pune'], 'big'], 'blue-cross-of-hyderabad': [['Hyderabad'], 'big'], 'pfa-hyderabad': [['Hyderabad'], 'medium'],
  'visakha-spca': [['Visakhapatnam'], 'big'], 'karuna-society-puttaparthi': [['Puttaparthi'], 'big'], 'jivdaya-ahmedabad': [['Ahmedabad'], 'big'],
  'arham-always-care': [['Ahmedabad', 'Chennai', 'Hyderabad', 'Indore', 'Kolkata', 'Mumbai', 'Pune'], 'big'], 'animal-rescue-care-kolkata': [['Kolkata'], 'medium'], 'animal-rescue-kochi': [['Kochi'], 'medium'],
  'humane-animal-society-coimbatore': [['Coimbatore'], 'big'], 'wvs-goa-foundation': [['Goa'], 'big'], 'dharamsala-animal-rescue': [['Dharamsala'], 'medium'], 'peepal-farm': [['Dharamsala'], 'medium'], fiapo: [['All India'], 'big'],
};

const SIZE: Record<string, Size> = { b: 'big', m: 'medium', s: 'small', '-': '' };

export const DIRECTORY: DirectoryItem[] = [
  ...NGOS.map((n) => {
    const [cities, size] = FEATURED[n.slug] ?? [[n.city], '' as Size];
    return { name: n.name, cities, size, note: n.summary, phones: n.phones.map((p) => ({ number: p.number, label: p.label })), href: n.site, page: ngoHref(n.slug) };
  }),
  ...CONTACTS.trim().split('\n').map((l) => {
    const [city, name, size, phones, href, note] = l.split('|').map((x) => x.trim());
    return { name, cities: city.split(', '), size: SIZE[size], note, phones: phones ? phones.split(', ').map((number) => ({ number })) : [], href: href || undefined };
  }),
];

export const RECOGNISED_GROUPS = RECOGNISED.trim().split('\n').flatMap((l) => {
  const i = l.indexOf(':');
  return l.slice(i + 1).split(';').map((x) => { const [name, city] = x.trim().split('@'); return { name, city, state: l.slice(0, i) }; });
});
export const AWBI_LIST = 'https://awbi.gov.in/uploads/documents/178230542422List%20of%20AWOs%20as%20on%2031.05.2026.pdf';

export const DIRECTORY_CITIES = [...new Set([...DIRECTORY.flatMap((d) => d.cities), ...RECOGNISED_GROUPS.map((r) => r.city)])].filter((c) => c !== 'All India').sort((a, b) => a.localeCompare(b));
