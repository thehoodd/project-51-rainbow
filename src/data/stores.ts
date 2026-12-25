export interface Store {
  id: string;
  slug: string;
  name: string;
  area: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  lat: number;
  lng: number;
  verified: boolean;
  phone?: string;
  googleMapsQueryUrl: string;
}

export const STORES: Store[] = [
  {
    id: "1",
    slug: "parvat-patiya-surat",
    name: "51 Rainbow Ice Cream",
    area: "Parvat Patiya",
    address: "Aai Mata Chowk, Karunesh Nagar, D V Park Society, Parvat Patiya, Surat, Gujarat 395010",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395010",
    lat: 21.179589,
    lng: 72.866238,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Parvat+Patiya+Surat+395010"
  },
  {
    id: "2",
    slug: "varachha-hirabaug-surat",
    name: "51 Rainbow Ice Cream",
    area: "Varachha",
    address: "Sarti Complex, near Hirabaug Road, Varachha Main Rd, G-4, Surat, Gujarat 395006",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395006",
    lat: 21.213011,
    lng: 72.857258,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Varachha+Main+Rd+Hirabaug+Surat+395006"
  },
  {
    id: "3",
    slug: "ring-road-rustampura-surat",
    name: "SOH By 51 Rainbow Ice Cream",
    area: "Rustampura",
    address: "Century Building, 21st, Ring Rd, beside Empire State Building, opp. Ambedkar ji Pratima, Maan Darwaja, Rustampura, Surat, Gujarat 395002",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395002",
    lat: 21.185548,
    lng: 72.829448,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=SOH+By+51+Rainbow+Ice+Cream+Ring+Road+Rustampura+Surat+395002"
  },
  {
    id: "4",
    slug: "zampa-bazaar-surat",
    name: "51 Rainbow Ice Cream",
    area: "Zampa Bazaar",
    address: "Gachi Sheri, Zampa Bazaar, Mahidharpura, Bhagal, Surat, Gujarat 395003",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395003",
    lat: 21.202390,
    lng: 72.834464,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Zampa+Bazaar+Mahidharpura+Surat+395003"
  },
  {
    id: "5",
    slug: "chowk-bazar-gopipura-surat",
    name: "51 Rainbow Ice Cream",
    area: "Chowk Bazar",
    address: "36, 395008, 10/24/36, Chowk Bazar Rd, Chowk Bazar, Gopipura, Surat, Gujarat 395003",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395003",
    lat: 21.190190,
    lng: 72.822185,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Chowk+Bazar+Gopipura+Surat+395003"
  },
  {
    id: "6",
    slug: "railway-station-varachha-surat",
    name: "51Rainbow Icecream",
    area: "Railway Station Area",
    address: "Sunrise Restaurent, opp. Surat Railway Station, Sufi Baug, Railway Station Area, Varachha, Surat, Gujarat 395003",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395003",
    lat: 21.205056,
    lng: 72.840685,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Surat+Railway+Station+Varachha+395003"
  },
  {
    id: "7",
    slug: "udhana-darwaja-rustampura-surat",
    name: "51 Rainbow Icecream",
    area: "Udhana Darwaja",
    address: "109, Morcha Masjid Complex, Udhana Darwaja, Rustampura, Surat, Gujarat 395002",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395002",
    lat: 21.165091,
    lng: 72.839774,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Icecream+Udhana+Darwaja+Rustampura+Surat+395002"
  },
  {
    id: "8",
    slug: "hodi-bangla-bhagal-surat",
    name: "51 Rainbow Ice Cream",
    area: "Hodi Bangla",
    address: "Hodi Bangla, Char Rasta, beside Lucknowi Nihari, Near A Refai Badi Gadi, Surat, Gujarat 395003",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395003",
    lat: 21.198500,
    lng: 72.831500,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Hodi+Bangla+Char+Rasta+Surat+395003"
  },
  {
    id: "9",
    slug: "athwa-chowparty-surat",
    name: "51Rainbow Ice Cream & FastFood",
    area: "Athwa",
    address: "Jawaharlal Nehru Garden, Chowparty, Surat., Police Line, Athwa, Surat, Gujarat 395001",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395001",
    lat: 21.177939,
    lng: 72.803652,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Jawaharlal+Nehru+Garden+Chowparty+Athwa+Surat+395001"
  },
  {
    id: "10",
    slug: "bhari-mata-road-surat",
    name: "51rainbow icecream",
    area: "Bhari Mata Road",
    address: "10/4 Honest Industrial Estate, Bhari Mata Rd, Surat, Gujarat 395004",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395004",
    lat: 21.222675,
    lng: 72.821414,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Icecream+Bhari+Mata+Rd+Surat+395004"
  },
  {
    id: "11",
    slug: "baleshwar-kadodara-palsana",
    name: "51 Rainbow Icecream",
    area: "Baleshwar",
    address: "Shree Khodiyar Kathiyavadi Dhaba, Kadodara, Palsana Highway, Baleshwar, Gujarat 394305",
    city: "Baleshwar",
    state: "Gujarat",
    country: "India",
    pincode: "394305",
    lat: 21.085941,
    lng: 72.978046,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Icecream+Kadodara+Palsana+Highway+Baleshwar+Gujarat+394305"
  },
  {
    id: "12",
    slug: "vesu-aagam-emporio-surat",
    name: "51 Rainbow Ice creamss",
    area: "Vesu",
    address: "SF-210/211, 2nd Floor, Aagam Emporio, near J.H. Ambani School, Vesu, Surat, Gujarat 395007",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "395007",
    lat: 21.137108,
    lng: 72.788677,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Aagam+Emporio+Vesu+Surat+395007"
  },
  {
    id: "13",
    slug: "dumas-chopati-sultanabad",
    name: "51 Rainbow Icecream & Mocktails",
    area: "Dumas",
    address: "Chopati, Sultanabad, Amdavadi, Dumas, Gujarat 394550",
    city: "Dumas",
    state: "Gujarat",
    country: "India",
    pincode: "394550",
    lat: 21.087885,
    lng: 72.712561,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Icecream+Chopati+Sultanabad+Dumas+Gujarat+394550"
  },
  {
    id: "14",
    slug: "bardoli-limda-chowk",
    name: "51 RAINBOW",
    area: "Bardoli",
    address: "Limda Chowk, Talavadi, Bardoli, Gujarat 394601",
    city: "Bardoli",
    state: "Gujarat",
    country: "India",
    pincode: "394601",
    lat: 21.133829,
    lng: 73.105390,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+RAINBOW+Limda+Chowk+Talavadi+Bardoli+Gujarat+394601"
  },
  {
    id: "15",
    slug: "kim-moti-naroli",
    name: "Al-Baik & 51 Rainbow ICECREAM Kim",
    area: "Kim",
    address: "NH No 48, Bharat Petrol Pump, Opp Dairy Don, Moti Naroli, Tal: Mangrol, Dist: Surat, NH No 48, Gujarat 394110",
    city: "Kim",
    state: "Gujarat",
    country: "India",
    pincode: "394110",
    lat: 21.399696,
    lng: 72.926590,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=Al-Baik+51+Rainbow+Ice+Cream+Kim+Moti+Naroli+Gujarat+394110"
  },
  {
    id: "16",
    slug: "mckinney-ranch-texas-usa",
    name: "51 Rainbow Indian Grill & Momo House | Event Hall",
    area: "McKinney Ranch",
    address: "5151 McKinney Ranch Pkwy #110, McKinney, TX 75070, United States",
    city: "McKinney",
    state: "Texas",
    country: "United States",
    pincode: "75070",
    lat: 33.158775,
    lng: -96.682898,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Indian+Grill+%26+Momo+House+5151+McKinney+Ranch+Pkwy+%23110+McKinney+TX+75070"
  },
  {
    id: "17",
    slug: "mvp-colony-visakhapatnam",
    name: "51 Rainbow Ice Cream",
    area: "MVP Colony",
    address: "Opp. Gotisons, 1-62-2, Plot No. 87, Sector 2, MVP Colony, Visakhapatnam, Andhra Pradesh 530017",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    country: "India",
    pincode: "530017",
    lat: 17.744707,
    lng: 83.332320,
    verified: true,
    phone: "+91 92907 38030",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Opp.+Gotisons%2C+1-62-2%2C+Plot+No.+87%2C+Sector+2%2C+MVP+Colony%2C+Visakhapatnam%2C+Andhra+Pradesh+530017"
  },
  {
    id: "18",
    slug: "sayli-road-silvassa",
    name: "51 Rainbow Ice Cream",
    area: "Sayli Road",
    address: "Shop No. 3, Manorath Residency, Sayli Road, opp. Lions School, Silvassa, Dadra and Nagar Haveli and Daman and Diu 396230",
    city: "Silvassa",
    state: "Dadra and Nagar Haveli and Daman and Diu",
    country: "India",
    pincode: "396230",
    lat: 20.268436,
    lng: 73.014749,
    verified: true,
    phone: "+91 90162 34678",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+3%2C+Manorath+Residency%2C+Sayli+Road%2C+opp.+Lions+School%2C+Silvassa%2C+Dadra+and+Nagar+Haveli+and+Daman+and+Diu+396230"
  },
  {
    id: "19",
    slug: "preet-vihar-new-delhi",
    name: "51 Rainbow Ice Cream",
    area: "Preet Vihar",
    address: "G-8, Sahal Foods, behind Bobby Tikki Wala, LSC, New Rajdhani Enclave, Swasthya Vihar, New Delhi, Delhi 110092",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    pincode: "110092",
    lat: 28.642709,
    lng: 77.296306,
    verified: true,
    phone: "+91 93227 80466",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+G-8%2C+Sahal+Foods%2C+behind+Bobby+Tikki+Wala%2C+LSC%2C+New+Rajdhani+Enclave%2C+Swasthya+Vihar%2C+New+Delhi%2C+Delhi+110092"
  },
  {
    id: "20",
    slug: "modasa-gidc",
    name: "51 Rainbow Ice Cream",
    area: "Modasa GIDC",
    address: "SH 5, Modasa - Shamlaji Road, opp. GIDC, Modasa, Gujarat 383315",
    city: "Modasa",
    state: "Gujarat",
    country: "India",
    pincode: "383315",
    lat: 23.476403,
    lng: 73.292616,
    verified: true,
    phone: "+91 94281 32141",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+SH+5%2C+Modasa+-+Shamlaji+Road%2C+opp.+GIDC%2C+Modasa%2C+Gujarat+383315"
  },
  {
    id: "21",
    slug: "kabilpore-hotel-funcity-navsari",
    name: "51 Rainbow Ice Cream",
    area: "Kabilpore (Hotel Funcity)",
    address: "Hotel Funcity, NH 48, Grid Road, Kabilpore, Navsari, Gujarat 396427",
    city: "Navsari",
    state: "Gujarat",
    country: "India",
    pincode: "396427",
    lat: 20.944416,
    lng: 72.963263,
    verified: true,
    phone: "+91 99254 61345",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Hotel+Funcity%2C+NH+48%2C+Grid+Road%2C+Kabilpore%2C+Navsari%2C+Gujarat+396427"
  },
  {
    id: "22",
    slug: "amroli-surat",
    name: "51 Rainbow Ice Cream",
    area: "Amroli",
    address: "H.No. 192, Patel Faliyu, Chhaprabhatha Road, near Bapa Sitaram Chowk, Amroli, Surat, Gujarat 394107",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "394107",
    lat: 21.251335,
    lng: 72.839536,
    verified: true,
    phone: "+91 99099 00850",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+H.No.+192%2C+Patel+Faliyu%2C+Chhaprabhatha+Road%2C+near+Bapa+Sitaram+Chowk%2C+Amroli%2C+Surat%2C+Gujarat+394107"
  },
  {
    id: "23",
    slug: "huda-market-jind",
    name: "51 Rainbow Ice Cream",
    area: "Huda Market",
    address: "Huda Complex, Gohana Road, opp. DRDA, DC Colony, Jind, Haryana 126102",
    city: "Jind",
    state: "Haryana",
    country: "India",
    pincode: "126102",
    lat: 29.312504,
    lng: 76.328359,
    verified: true,
    phone: "+91 72060 10169",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Huda+Complex%2C+Gohana+Road%2C+opp.+DRDA%2C+DC+Colony%2C+Jind%2C+Haryana+126102"
  },
  {
    id: "24",
    slug: "gunjur-bengaluru",
    name: "51 Rainbow Ice Cream",
    area: "Gunjur",
    address: "Shop No. 6, A Block, LG City, Narigae Road, Gunjur Post, Bengaluru, Karnataka 560087",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    pincode: "560087",
    lat: 12.919466,
    lng: 77.747148,
    verified: true,
    phone: "+91 98408 55876",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+6%2C+A+Block%2C+LG+City%2C+Narigae+Road%2C+Gunjur+Post%2C+Bengaluru%2C+Karnataka+560087"
  },
  {
    id: "25",
    slug: "shaniwar-peth-karad",
    name: "51 Rainbow Ice Cream",
    area: "Shaniwar Peth",
    address: "Main Road, opp. Shivraj Dhaba, Shaniwar Peth, Karad, Maharashtra 415110",
    city: "Karad",
    state: "Maharashtra",
    country: "India",
    pincode: "415110",
    lat: 17.283541,
    lng: 74.180292,
    verified: true,
    phone: "+91 95523 13612",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Main+Road%2C+opp.+Shivraj+Dhaba%2C+Shaniwar+Peth%2C+Karad%2C+Maharashtra+415110"
  },
  {
    id: "26",
    slug: "jogeshwari-west-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Jogeshwari West",
    address: "Shop No. 3, Tripathi Chawl, Swami Vivekanand Road, opp. Obaid Medical, Jogeshwari West, Mumbai, Maharashtra 400102",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "400102",
    lat: 19.137331,
    lng: 72.846165,
    verified: true,
    phone: "+91 93232 34308",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+3%2C+Tripathi+Chawl%2C+Swami+Vivekanand+Road%2C+opp.+Obaid+Medical%2C+Jogeshwari+West%2C+Mumbai%2C+Maharashtra+400102"
  },
  {
    id: "27",
    slug: "mira-road-qistaniya-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Mira Road (Qistaniya)",
    address: "Sardar Vallabhbhai Patel Vidyalaya Road, Shivar Garden, Mira Road East, Mira Bhayandar, Maharashtra 401105",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "401105",
    lat: 19.289817,
    lng: 72.866173,
    verified: true,
    phone: "+91 96992 81251",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Sardar+Vallabhbhai+Patel+Vidyalaya+Road%2C+Shivar+Garden%2C+Mira+Road+East%2C+Mira+Bhayandar%2C+Maharashtra+401105"
  },
  {
    id: "28",
    slug: "mira-road-east-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Mira Road East",
    address: "Shop No. 17, Asmita Lords Plaza, opp. Wockhardt Hospital, Bharti Nagar, Mira Road East, Mira Bhayandar, Maharashtra 401107",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "401107",
    lat: 19.284661,
    lng: 72.862563,
    verified: true,
    phone: "+91 98333 76830",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+17%2C+Asmita+Lords+Plaza%2C+opp.+Wockhardt+Hospital%2C+Bharti+Nagar%2C+Mira+Road+East%2C+Mira+Bhayandar%2C+Maharashtra+401107"
  },
  {
    id: "29",
    slug: "yari-road-versova-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Yari Road, Versova",
    address: "Shop No. 6, Palm Beach Apartments, Yagna Nagar, Versova, Andheri West, Mumbai, Maharashtra 400061",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "400061",
    lat: 19.139867,
    lng: 72.808977,
    verified: true,
    phone: "+91 99872 24445",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+6%2C+Palm+Beach+Apartments%2C+Yagna+Nagar%2C+Versova%2C+Andheri+West%2C+Mumbai%2C+Maharashtra+400061"
  },
  {
    id: "30",
    slug: "amrut-nagar-mumbra",
    name: "51 Rainbow Ice Cream",
    area: "Amrut Nagar",
    address: "Shop No. 5, Ali Chamber, near Darul Falah Masjid, Amrut Nagar, Mumbra, Thane, Maharashtra 400612",
    city: "Mumbra",
    state: "Maharashtra",
    country: "India",
    pincode: "400612",
    lat: 19.172868,
    lng: 73.023178,
    verified: true,
    phone: "+91 96648 34456",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+5%2C+Ali+Chamber%2C+near+Darul+Falah+Masjid%2C+Amrut+Nagar%2C+Mumbra%2C+Thane%2C+Maharashtra+400612"
  },
  {
    id: "31",
    slug: "dhangu-road-pathankot",
    name: "51 Rainbow Ice Cream",
    area: "Dhangu Road",
    address: "Indian Bank Building, Dhangu Road, near Peer Baba Chowk, Patel Nagar, Pathankot, Punjab 145001",
    city: "Pathankot",
    state: "Punjab",
    country: "India",
    pincode: "145001",
    lat: 32.269591,
    lng: 75.652059,
    verified: true,
    phone: "+91 98147 06518",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Indian+Bank+Building%2C+Dhangu+Road%2C+near+Peer+Baba+Chowk%2C+Patel+Nagar%2C+Pathankot%2C+Punjab+145001"
  },
  {
    id: "32",
    slug: "barkas-hyderabad",
    name: "51 Rainbow Ice Cream",
    area: "Barkas",
    address: "5-31, Srisailam Hwy, Yerrakunta, Chandrayangutta, Hyderabad, Telangana 500005",
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    pincode: "500005",
    lat: 17.305808,
    lng: 78.474725,
    verified: true,
    phone: "+91 86869 44153",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+5-31%2C+Srisailam+Hwy%2C+Yerrakunta%2C+Chandrayangutta%2C+Hyderabad%2C+Telangana+500005"
  },
  {
    id: "33",
    slug: "sahabganj-ayodhya",
    name: "51 Rainbow Ice Cream",
    area: "Sahabganj",
    address: "In front of Krinosko Hotel, Sahabganj, Faizabad (Ayodhya), Uttar Pradesh 224001",
    city: "Ayodhya",
    state: "Uttar Pradesh",
    country: "India",
    pincode: "224001",
    lat: 26.782545,
    lng: 82.165420,
    verified: true,
    phone: "+91 63942 61141",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+In+front+of+Krinosko+Hotel%2C+Sahabganj%2C+Faizabad+%28Ayodhya%29%2C+Uttar+Pradesh+224001"
  },
  {
    id: "34",
    slug: "soron-gate-kasganj",
    name: "51 Rainbow Ice Cream",
    area: "Soron Gate",
    address: "Soron Gate Main Market Road, Yadav Nagar, Kasganj, Uttar Pradesh 207123",
    city: "Kasganj",
    state: "Uttar Pradesh",
    country: "India",
    pincode: "207123",
    lat: 27.818014,
    lng: 78.655204,
    verified: true,
    phone: "+91 94560 38989",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Soron+Gate+Main+Market+Road%2C+Yadav+Nagar%2C+Kasganj%2C+Uttar+Pradesh+207123"
  },
  {
    id: "35",
    slug: "civil-lines-muzaffarnagar",
    name: "51 Rainbow Ice Cream",
    area: "Civil Lines",
    address: "Circular Road, near Canara Bank, Jat Colony, Civil Lines South, Muzaffarnagar, Uttar Pradesh 251001",
    city: "Muzaffarnagar",
    state: "Uttar Pradesh",
    country: "India",
    pincode: "251001",
    lat: 29.460259,
    lng: 77.705747,
    verified: true,
    phone: "+91 76698 65527",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Circular+Road%2C+near+Canara+Bank%2C+Jat+Colony%2C+Civil+Lines+South%2C+Muzaffarnagar%2C+Uttar+Pradesh+251001"
  },
  {
    id: "36",
    slug: "keruganj-shahjahanpur",
    name: "51 Rainbow Ice Cream",
    area: "Keruganj",
    address: "Shop No. 12, Maghai Tola, Pakad Chowki, opp. St. Kripal Academy, Keruganj, Shahjahanpur, Uttar Pradesh 242001",
    city: "Shahjahanpur",
    state: "Uttar Pradesh",
    country: "India",
    pincode: "242001",
    lat: 27.856597,
    lng: 79.912506,
    verified: true,
    phone: "+91 91408 71598",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+No.+12%2C+Maghai+Tola%2C+Pakad+Chowki%2C+opp.+St.+Kripal+Academy%2C+Keruganj%2C+Shahjahanpur%2C+Uttar+Pradesh+242001"
  },
  {
    id: "37",
    slug: "zadeshwar-bharuch",
    name: "51 Rainbow Ice Cream",
    area: "Zadeshwar",
    address: "100, Zadeshwar Road, Zadeshwar, Bharuch, Gujarat 392012",
    city: "Bharuch",
    state: "Gujarat",
    country: "India",
    pincode: "392012",
    lat: 21.714928,
    lng: 73.018998,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+100%2C+Zadeshwar+Road%2C+Zadeshwar%2C+Bharuch%2C+Gujarat+392012"
  },
  {
    id: "38",
    slug: "nandawala",
    name: "51 Rainbow Ice Cream & Shakes",
    area: "Nandawala",
    address: "GJ SH 6, Nandawala, Gujarat 396035",
    city: "Nandawala",
    state: "Gujarat",
    country: "India",
    pincode: "396035",
    lat: 20.630626,
    lng: 72.961085,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+%26+Shakes+GJ+SH+6%2C+Nandawala%2C+Gujarat+396035"
  },
  {
    id: "39",
    slug: "kotecha-nagar-rajkot",
    name: "51 Rainbow Ice Cream",
    area: "Kotecha Nagar",
    address: "Near Vikas Pharmacy, Gujarat Housing Board, Kotecha Nagar, Rajkot, Gujarat 360001",
    city: "Rajkot",
    state: "Gujarat",
    country: "India",
    pincode: "360001",
    lat: 22.289972,
    lng: 70.785974,
    verified: true,
    phone: "+91 84690 53854",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Near+Vikas+Pharmacy%2C+Gujarat+Housing+Board%2C+Kotecha+Nagar%2C+Rajkot%2C+Gujarat+360001"
  },
  {
    id: "40",
    slug: "race-course-rajkot",
    name: "51 Rainbow Ice Cream",
    area: "Race Course",
    address: "Near Sonali Restaurant, Race Course Main Road, Rajkot, Gujarat 360001",
    city: "Rajkot",
    state: "Gujarat",
    country: "India",
    pincode: "360001",
    lat: 22.298114,
    lng: 70.790017,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Near+Sonali+Restaurant%2C+Race+Course+Main+Road%2C+Rajkot%2C+Gujarat+360001"
  },
  {
    id: "41",
    slug: "mota-varachha-surat",
    name: "51 Rainbow Ice Cream & Fast Food",
    area: "Mota Varachha",
    address: "Krishna Park Township, near Sudama Chowk, Mota Varachha, Surat, Gujarat 394101",
    city: "Surat",
    state: "Gujarat",
    country: "India",
    pincode: "394101",
    lat: 21.237048,
    lng: 72.877681,
    verified: true,
    phone: "+91 81560 85230",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+%26+Fast+Food+Krishna+Park+Township%2C+near+Sudama+Chowk%2C+Mota+Varachha%2C+Surat%2C+Gujarat+394101"
  },
  {
    id: "42",
    slug: "gunjan-vapi",
    name: "51 Rainbow Ice Cream",
    area: "Gunjan",
    address: "Ground Floor, Gunjan Road, opp. Hotel Prime, Phase 2 GIDC, Vapi, Gujarat 396195",
    city: "Vapi",
    state: "Gujarat",
    country: "India",
    pincode: "396195",
    lat: 20.370664,
    lng: 72.923312,
    verified: true,
    phone: "+91 97373 26068",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Ground+Floor%2C+Gunjan+Road%2C+opp.+Hotel+Prime%2C+Phase+2+GIDC%2C+Vapi%2C+Gujarat+396195"
  },
  {
    id: "43",
    slug: "sai-nagar-amravati",
    name: "51 Rainbow Ice Cream",
    area: "Sai Nagar",
    address: "Badnera Road, opp. Gayatri Nursery, Sai Nagar, Amravati, Maharashtra 444607",
    city: "Amravati",
    state: "Maharashtra",
    country: "India",
    pincode: "444607",
    lat: 20.893436,
    lng: 77.747294,
    verified: true,
    phone: "+91 94228 55576",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Badnera+Road%2C+opp.+Gayatri+Nursery%2C+Sai+Nagar%2C+Amravati%2C+Maharashtra+444607"
  },
  {
    id: "44",
    slug: "samarth-nagar-chhatrapati-sambhajinagar",
    name: "51 Rainbow Ice Cream",
    area: "Samarth Nagar",
    address: "Shop 12, Vivekanand College Road, Samarth Nagar, Chhatrapati Sambhajinagar, Maharashtra 431001",
    city: "Chhatrapati Sambhajinagar",
    state: "Maharashtra",
    country: "India",
    pincode: "431001",
    lat: 19.875171,
    lng: 75.322549,
    verified: true,
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+12%2C+Vivekanand+College+Road%2C+Samarth+Nagar%2C+Chhatrapati+Sambhajinagar%2C+Maharashtra+431001"
  },
  {
    id: "45",
    slug: "dahanu-road-station",
    name: "51 Rainbow Ice Cream",
    area: "Dahanu Road Station",
    address: "Shop 14, Building 5, Kety Nagar Road, Dahanu, Maharashtra 401602",
    city: "Dahanu",
    state: "Maharashtra",
    country: "India",
    pincode: "401602",
    lat: 19.988996,
    lng: 72.740010,
    verified: true,
    phone: "+91 97308 36596",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+14%2C+Building+5%2C+Kety+Nagar+Road%2C+Dahanu%2C+Maharashtra+401602"
  },
  {
    id: "46",
    slug: "fountain-hotel-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Fountain Hotel",
    address: "08 Fountain Hotel, Versova, Mira Bhayandar, Maharashtra 401107",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "401107",
    lat: 19.284626,
    lng: 72.904089,
    verified: true,
    phone: "+91 98797 99786",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+08+Fountain+Hotel%2C+Versova%2C+Mira+Bhayandar%2C+Maharashtra+401107"
  },
  {
    id: "47",
    slug: "ashoka-marg-nashik",
    name: "51 Rainbow Ice Cream",
    area: "Ashoka Marg",
    address: "Shop 3, Swapnil Apartment, Ashoka Marg, Nashik, Maharashtra 422011",
    city: "Nashik",
    state: "Maharashtra",
    country: "India",
    pincode: "422011",
    lat: 19.980689,
    lng: 73.800232,
    verified: true,
    phone: "+91 98922 89786",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+3%2C+Swapnil+Apartment%2C+Ashoka+Marg%2C+Nashik%2C+Maharashtra+422011"
  },
  {
    id: "48",
    slug: "chinchwad-pune",
    name: "51 Rainbow Ice Cream",
    area: "Chinchwad",
    address: "Shop J9, off Old Mumbai Road, Empire Estate Phase 1, Chinchwad, Pune, Maharashtra 411019",
    city: "Pune",
    state: "Maharashtra",
    country: "India",
    pincode: "411019",
    lat: 18.633506,
    lng: 73.798282,
    verified: true,
    phone: "+91 95520 69552",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+J9%2C+off+Old+Mumbai+Road%2C+Empire+Estate+Phase+1%2C+Chinchwad%2C+Pune%2C+Maharashtra+411019"
  },
  {
    id: "49",
    slug: "raja-park-jaipur",
    name: "51 Rainbow Ice Cream",
    area: "Raja Park",
    address: "Shop 459, near Reliance Smart Point, Raja Park, Jaipur, Rajasthan 302004",
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    pincode: "302004",
    lat: 26.895080,
    lng: 75.826258,
    verified: true,
    phone: "+91 97306 34706",
    googleMapsQueryUrl: "https://www.google.com/maps/search/?api=1&query=51+Rainbow+Ice+Cream+Shop+459%2C+near+Reliance+Smart+Point%2C+Raja+Park%2C+Jaipur%2C+Rajasthan+302004"
  },
  {
    id: "50",
    slug: "hotel-shreenath-pardi",
    name: "51 Rainbow Ice Cream",
    area: "Hotel Shreenath",
    address: "FWQQ+W3, Khadki, Gujarat 396185",
    city: "Pardi",
    state: "Gujarat",
    country: "India",
    pincode: "396185",
    lat: 20.4898615,
    lng: 72.9376813,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=15088527900792810910"
  },
  {
    id: "51",
    slug: "dlf-colony-rohtak",
    name: "51 Rainbow Ice Cream",
    area: "DLF Colony",
    address: "Delhi Rd, opp. RELIANCE DIGITAL, near MANSAROVAR PARK, DLF Colony, Rohtak, Haryana 124001",
    city: "Rohtak",
    state: "Haryana",
    country: "India",
    pincode: "124001",
    lat: 28.8938445,
    lng: 76.5967026,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=313230429257802419"
  },
  {
    id: "52",
    slug: "maliya-maliya",
    name: "51 Rainbow Ice Cream",
    area: "Maliya",
    address: "Malia, Hanjiyasar, Gujarat 363670",
    city: "Maliya",
    state: "Gujarat",
    country: "India",
    pincode: "363670",
    lat: 23.1057772,
    lng: 70.7773544,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=18305157940056229638"
  },
  {
    id: "53",
    slug: "hotel-sarvottam-halol",
    name: "51 Rainbow Ice Cream",
    area: "Hotel Sarvottam",
    address: "FC7W+V4M Hotel Sarvottam Halol, Halol - Vadodara Rd, Halol, Gujarat 389350",
    city: "Halol",
    state: "Gujarat",
    country: "India",
    pincode: "389350",
    lat: 22.4647017,
    lng: 73.445305,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=117449524987154478"
  },
  {
    id: "54",
    slug: "piplag-nadiad",
    name: "51 Rainbow Ice Cream",
    area: "Piplag",
    address: "GROUND FLOOR, KANT ARCADE, NH 64, CROSSROAD, Piplag, Nadiad, Gujarat 387355",
    city: "Nadiad",
    state: "Gujarat",
    country: "India",
    pincode: "387355",
    lat: 22.6685506,
    lng: 72.8587436,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=2492899373727968977"
  },
  {
    id: "55",
    slug: "nalasopara-west-mumbai",
    name: "51 Rainbow Ice Cream",
    area: "Nalasopara West",
    address: "Shivaji Nagar, Sriprastha, Nalasopara West, Vasai-Virar, Maharashtra 401203",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    pincode: "401203",
    lat: 19.4201248,
    lng: 72.8131313,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=1926628985231145108"
  },
  {
    id: "56",
    slug: "btm-layout-bengaluru",
    name: "51 Rainbow Ice Cream",
    area: "BTM Layout",
    address: "Shop 1, 17th Main, No 1128, 8th Cross Rd, Tavarekere, Aicobo Nagar, 1st Stage, BTM 1st Stage, Bengaluru, Karnataka 560029",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    pincode: "560029",
    lat: 12.9196848,
    lng: 77.6111102,
    verified: true,
    googleMapsQueryUrl: "https://maps.google.com/maps?cid=11296698277959252098"
  }
];

export function getCountries(): string[] {
  return Array.from(new Set(STORES.map(s => s.country))).sort();
}

export function getStates(country?: string): string[] {
  const filtered = country ? STORES.filter(s => s.country.toLowerCase() === country.toLowerCase()) : STORES;
  return Array.from(new Set(filtered.map(s => s.state))).sort();
}

export function getCities(state?: string, country?: string): string[] {
  let filtered = STORES;
  if (country && country !== "all") {
    filtered = filtered.filter(s => s.country.toLowerCase() === country.toLowerCase());
  }
  if (state && state !== "all") {
    filtered = filtered.filter(s => s.state.toLowerCase() === state.toLowerCase());
  }
  return Array.from(new Set(filtered.map(s => s.city))).sort();
}

export interface StoreFilterCriteria {
  country?: string;
  state?: string;
  city?: string;
  search?: string;
}

export function filterStores(stores: Store[], criteria: StoreFilterCriteria): Store[] {
  return stores.filter(store => {
    if (criteria.country && criteria.country !== "all" && store.country.toLowerCase() !== criteria.country.toLowerCase()) {
      return false;
    }
    if (criteria.state && criteria.state !== "all" && store.state.toLowerCase() !== criteria.state.toLowerCase()) {
      return false;
    }
    if (criteria.city && criteria.city !== "all" && store.city.toLowerCase() !== criteria.city.toLowerCase()) {
      return false;
    }
    if (criteria.search && criteria.search.trim() !== "") {
      const q = criteria.search.toLowerCase().trim();
      const compactQ = q.replace(/[\s\-()]/g, "");
      const phoneMatches = Boolean(
        store.phone &&
          (store.phone.toLowerCase().includes(q) ||
            (compactQ !== "" &&
              store.phone.replace(/[\s\-()]/g, "").toLowerCase().includes(compactQ)))
      );
      const match =
        store.name.toLowerCase().includes(q) ||
        store.area.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q) ||
        store.pincode.includes(q) ||
        phoneMatches;
      if (!match) return false;
    }
    return true;
  });
}
