/** Lightweight India location list (states + cities across metros, tier-2 and tier-3). Any other town can be typed freely. */
export const STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand',
  'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha',
  'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
] as const;

const RAW: Record<string, string> = {
  'Andhra Pradesh': 'Visakhapatnam, Vijayawada, Guntur, Nellore, Tirupati, Kurnool, Rajahmundry, Kakinada, Kadapa, Anantapur, Eluru, Ongole',
  'Arunachal Pradesh': 'Itanagar, Naharlagun',
  'Assam': 'Guwahati, Silchar, Dibrugarh, Jorhat, Nagaon, Tezpur, Tinsukia',
  'Bihar': 'Patna, Gaya, Bhagalpur, Muzaffarpur, Purnia, Darbhanga, Arrah, Begusarai, Katihar',
  'Chandigarh': 'Chandigarh',
  'Chhattisgarh': 'Raipur, Bhilai, Durg, Bilaspur, Korba, Rajnandgaon, Raigarh, Jagdalpur, Ambikapur',
  'Delhi': 'New Delhi, Delhi',
  'Goa': 'Panaji, Margao, Vasco da Gama, Mapusa',
  'Gujarat': 'Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar, Jamnagar, Gandhinagar, Junagadh, Anand, Bharuch, Mehsana, Morbi',
  'Haryana': 'Gurugram, Faridabad, Panipat, Ambala, Karnal, Hisar, Rohtak, Sonipat, Yamunanagar, Panchkula',
  'Himachal Pradesh': 'Shimla, Dharamshala, Solan, Mandi, Manali',
  'Jammu and Kashmir': 'Srinagar, Jammu, Anantnag, Baramulla',
  'Jharkhand': 'Ranchi, Jamshedpur, Dhanbad, Bokaro, Hazaribagh, Deoghar',
  'Karnataka': 'Bengaluru, Mysuru, Mangaluru, Hubballi, Dharwad, Belagavi, Kalaburagi, Ballari, Davangere, Shivamogga, Tumakuru, Udupi, Vijayapura',
  'Kerala': 'Thiruvananthapuram, Kochi, Kozhikode, Thrissur, Kollam, Kannur, Alappuzha, Palakkad, Kottayam, Malappuram',
  'Ladakh': 'Leh, Kargil',
  'Madhya Pradesh': 'Bhopal, Indore, Jabalpur, Gwalior, Ujjain, Sagar, Dewas, Satna, Ratlam, Rewa, Katni, Singrauli',
  'Maharashtra': 'Mumbai, Pune, Nagpur, Thane, Nashik, Aurangabad, Navi Mumbai, Solapur, Kolhapur, Amravati, Nanded, Sangli, Jalgaon, Akola, Latur, Ahmednagar, Satara, Vasai-Virar',
  'Manipur': 'Imphal',
  'Meghalaya': 'Shillong, Tura',
  'Mizoram': 'Aizawl',
  'Nagaland': 'Kohima, Dimapur',
  'Odisha': 'Bhubaneswar, Cuttack, Rourkela, Berhampur, Sambalpur, Puri, Balasore',
  'Puducherry': 'Puducherry',
  'Punjab': 'Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda, Mohali, Pathankot, Hoshiarpur',
  'Rajasthan': 'Jaipur, Jodhpur, Udaipur, Kota, Bikaner, Ajmer, Bhilwara, Alwar, Sikar, Sri Ganganagar, Pali',
  'Sikkim': 'Gangtok',
  'Tamil Nadu': 'Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tirunelveli, Erode, Vellore, Tiruppur, Thoothukudi, Thanjavur, Hosur, Kanchipuram',
  'Telangana': 'Hyderabad, Warangal, Nizamabad, Karimnagar, Khammam, Secunderabad',
  'Tripura': 'Agartala',
  'Uttar Pradesh': 'Lucknow, Kanpur, Ghaziabad, Noida, Agra, Varanasi, Meerut, Prayagraj, Bareilly, Aligarh, Moradabad, Gorakhpur, Saharanpur, Jhansi, Mathura, Firozabad, Greater Noida',
  'Uttarakhand': 'Dehradun, Haridwar, Roorkee, Haldwani, Rudrapur, Rishikesh, Nainital',
  'West Bengal': 'Kolkata, Howrah, Durgapur, Asansol, Siliguri, Bardhaman, Kharagpur, Malda, Darjeeling',
  'Andaman and Nicobar Islands': 'Port Blair',
  'Dadra and Nagar Haveli and Daman and Diu': 'Daman, Silvassa, Diu',
  'Lakshadweep': 'Kavaratti',
};

export const CITY_STATE: Record<string, string> = {};
export const ALL_CITIES: string[] = [];
for (const [state, list] of Object.entries(RAW)) {
  for (const c of list.split(',').map((x) => x.trim())) {
    CITY_STATE[c.toLowerCase()] = state;
    ALL_CITIES.push(c);
  }
}
ALL_CITIES.sort((a, b) => a.localeCompare(b));

export const PIN_RE = /^[1-9][0-9]{5}$/;
