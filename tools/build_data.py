# -*- coding: utf-8 -*-
"""Şehir veri setini üretir -> js/data-cities.js
Tehlike (hazard) ve dirençlilik (capacity) ayrı modellenir.
Tüm risk ve dirençlilik değerleri GÖSTERGE niteliğindedir; resmî skor değildir.
Nüfus ve yüzölçümü yaklaşık değerlerdir (TÜİK 2023 / resmî yüzölçümü).
"""
import json, math, os

# ad, geo adı, plaka, bölge, nüfus (bin, 2023 yaklaşık), yüzölçümü km2
ROWS = [
 ("Adana","Adana",1,"Akdeniz",2270,14016),
 ("Adıyaman","Adıyaman",2,"Güneydoğu Anadolu",590,7614),
 ("Afyonkarahisar","Afyon",3,"Ege",745,14238),
 ("Ağrı","Ağrı",4,"Doğu Anadolu",510,11376),
 ("Amasya","Amasya",5,"Karadeniz",339,5621),
 ("Ankara","Ankara",6,"İç Anadolu",5782,25632),
 ("Antalya","Antalya",7,"Akdeniz",2696,20723),
 ("Artvin","Artvin",8,"Karadeniz",170,7367),
 ("Aydın","Aydın",9,"Ege",1150,8007),
 ("Balıkesir","Balıkesir",10,"Marmara",1265,14583),
 ("Bilecik","Bilecik",11,"Marmara",228,4307),
 ("Bingöl","Bingöl",12,"Doğu Anadolu",285,8125),
 ("Bitlis","Bitlis",13,"Doğu Anadolu",353,8294),
 ("Bolu","Bolu",14,"Karadeniz",322,8388),
 ("Burdur","Burdur",15,"Akdeniz",273,7175),
 ("Bursa","Bursa",16,"Marmara",3214,10813),
 ("Çanakkale","Çanakkale",17,"Marmara",568,9817),
 ("Çankırı","Çankırı",18,"İç Anadolu",203,7388),
 ("Çorum","Çorum",19,"Karadeniz",524,12328),
 ("Denizli","Denizli",20,"Ege",1059,11868),
 ("Diyarbakır","Diyarbakır",21,"Güneydoğu Anadolu",1818,15168),
 ("Edirne","Edirne",22,"Marmara",414,6145),
 ("Elazığ","Elazığ",23,"Doğu Anadolu",604,9153),
 ("Erzincan","Erzincan",24,"Doğu Anadolu",243,11727),
 ("Erzurum","Erzurum",25,"Doğu Anadolu",749,25066),
 ("Eskişehir","Eskişehir",26,"İç Anadolu",915,13960),
 ("Gaziantep","Gaziantep",27,"Güneydoğu Anadolu",2164,6822),
 ("Giresun","Giresun",28,"Karadeniz",458,6832),
 ("Gümüşhane","Gümüşhane",29,"Karadeniz",144,6668),
 ("Hakkâri","Hakkari",30,"Doğu Anadolu",284,7095),
 ("Hatay","Hatay",31,"Akdeniz",1544,5524),
 ("Isparta","Isparta",32,"Akdeniz",445,8946),
 ("Mersin","Mersin",33,"Akdeniz",2011,15742),
 ("İstanbul","İstanbul",34,"Marmara",15655,5461),
 ("İzmir","İzmir",35,"Ege",4479,11891),
 ("Kars","Kars",36,"Doğu Anadolu",283,10193),
 ("Kastamonu","Kastamonu",37,"Karadeniz",388,13064),
 ("Kayseri","Kayseri",38,"İç Anadolu",1447,16970),
 ("Kırklareli","Kırklareli",39,"Marmara",373,6453),
 ("Kırşehir","Kırşehir",40,"İç Anadolu",244,6530),
 ("Kocaeli","Kocaeli",41,"Marmara",2098,3397),
 ("Konya","Konya",42,"İç Anadolu",2320,40838),
 ("Kütahya","Kütahya",43,"Ege",579,11875),
 ("Malatya","Malatya",44,"Doğu Anadolu",744,12259),
 ("Manisa","Manisa",45,"Ege",1468,13339),
 ("Kahramanmaraş","Kahramanmaraş",46,"Akdeniz",1108,14520),
 ("Mardin","Mardin",47,"Güneydoğu Anadolu",888,8866),
 ("Muğla","Muğla",48,"Ege",1058,12654),
 ("Muş","Muş",49,"Doğu Anadolu",399,8196),
 ("Nevşehir","Nevşehir",50,"İç Anadolu",315,5467),
 ("Niğde","Niğde",51,"İç Anadolu",372,7312),
 ("Ordu","Ordu",52,"Karadeniz",763,5952),
 ("Rize","Rize",53,"Karadeniz",348,3922),
 ("Sakarya","Sakarya",54,"Marmara",1098,4824),
 ("Samsun","Samsun",55,"Karadeniz",1380,9725),
 ("Siirt","Siirt",56,"Güneydoğu Anadolu",334,5704),
 ("Sinop","Sinop",57,"Karadeniz",219,5731),
 ("Sivas","Sivas",58,"İç Anadolu",650,28488),
 ("Tekirdağ","Tekirdağ",59,"Marmara",1167,6313),
 ("Tokat","Tokat",60,"Karadeniz",599,9958),
 ("Trabzon","Trabzon",61,"Karadeniz",818,4664),
 ("Tunceli","Tunceli",62,"Doğu Anadolu",89,7582),
 ("Şanlıurfa","Şanlıurfa",63,"Güneydoğu Anadolu",2213,19242),
 ("Uşak","Uşak",64,"Ege",377,5341),
 ("Van","Van",65,"Doğu Anadolu",1127,20921),
 ("Yozgat","Yozgat",66,"İç Anadolu",419,13690),
 ("Zonguldak","Zonguldak",67,"Karadeniz",588,3312),
 ("Aksaray","Aksaray",68,"İç Anadolu",434,7659),
 ("Bayburt","Bayburt",69,"Karadeniz",86,3679),
 ("Karaman","Karaman",70,"İç Anadolu",259,8851),
 ("Kırıkkale","Kırıkkale",71,"İç Anadolu",277,4589),
 ("Batman","Batman",72,"Güneydoğu Anadolu",647,4477),
 ("Şırnak","Şırnak",73,"Güneydoğu Anadolu",570,7095),
 ("Bartın","Bartın",74,"Karadeniz",204,2080),
 ("Ardahan","Ardahan",75,"Doğu Anadolu",92,4939),
 ("Iğdır","Iğdır",76,"Doğu Anadolu",203,3539),
 ("Yalova","Yalova",77,"Marmara",304,839),
 ("Karabük","Karabük",78,"Karadeniz",248,4145),
 ("Kilis","Kilis",79,"Güneydoğu Anadolu",155,1521),
 ("Osmaniye","Osmaniye",80,"Akdeniz",559,3209),
 ("Düzce","Düzce",81,"Karadeniz",409,2593),
]

REGION_HAZARD = {
 "Marmara":          [78,45,28,42,52,55],
 "Ege":              [62,38,24,66,62,38],
 "Akdeniz":          [45,62,38,72,62,40],
 "İç Anadolu":       [30,30,18,32,78,42],
 "Karadeniz":        [32,82,78,24,24,58],
 "Doğu Anadolu":     [72,42,55,22,40,38],
 "Güneydoğu Anadolu":[55,34,20,62,78,34],
}
REGION_RES = {
 "Marmara":          [8,4,7,8,2,6,4],
 "Ege":              [5,3,4,5,2,4,3],
 "Akdeniz":          [2,0,2,1,0,1,0],
 "İç Anadolu":       [3,2,3,4,-2,3,1],
 "Karadeniz":        [0,-2,1,-2,2,0,-1],
 "Doğu Anadolu":     [-4,-4,-1,-3,0,-2,-3],
 "Güneydoğu Anadolu":[-2,-5,-2,-2,-3,-3,-3],
}

HKEYS = ["deprem","sel","heyelan","yangin","kuraklik","firtina"]
RKEYS = ["infra","building","health","transport","environment","governance","awareness"]

# --- Tehlike ince ayarları (mutlak değerler) ---
H_OVERRIDE = {
 "İstanbul":[92,52,26,48,58,62], "Kocaeli":[90,48,26,44,54,56], "Sakarya":[88,52,34,42,50,52],
 "Düzce":[86,64,56,36,46,48], "Yalova":[84,50,30,44,52,54], "Bolu":[78,62,54,38,46,48],
 "Bursa":[76,48,30,52,52,46], "Bilecik":[68,42,28,42,48,42], "Balıkesir":[62,45,24,66,56,52],
 "Çanakkale":[58,40,24,72,56,55], "Tekirdağ":[70,44,22,50,54,56], "Edirne":[55,48,16,44,56,48],
 "Kırklareli":[48,42,20,46,52,46],
 "Hatay":[88,58,42,66,62,44], "Kahramanmaraş":[86,48,42,58,56,42], "Osmaniye":[76,52,36,62,58,40],
 "Adana":[50,72,26,62,68,38], "Mersin":[46,64,36,76,70,40], "Antalya":[48,66,44,88,74,44],
 "Burdur":[42,40,28,64,70,38], "Isparta":[46,44,34,60,68,36],
 "Elazığ":[80,44,50,24,44,36], "Malatya":[82,40,44,30,48,36], "Bingöl":[82,46,58,18,38,34],
 "Erzincan":[86,44,52,18,36,34], "Tunceli":[72,46,60,16,38,32], "Muş":[74,42,52,16,40,32],
 "Van":[78,38,52,18,42,32], "Ağrı":[70,38,46,16,44,32], "Bitlis":[68,36,54,16,38,30],
 "Erzurum":[64,44,40,20,42,36], "Kars":[62,44,34,18,42,34], "Ardahan":[52,46,36,18,44,32],
 "Iğdır":[66,42,30,20,58,34], "Hakkâri":[58,38,44,16,36,30], "Şırnak":[46,34,30,58,64,32],
 "Adıyaman":[78,40,26,58,66,36], "Gaziantep":[68,40,18,62,70,34], "Kilis":[62,34,16,64,72,32],
 "Diyarbakır":[48,32,14,60,78,34], "Batman":[46,34,18,58,72,32], "Siirt":[50,34,26,54,68,30],
 "Mardin":[44,30,14,62,80,32], "Şanlıurfa":[38,32,10,64,84,32],
 "İzmir":[74,46,26,70,68,42], "Manisa":[62,38,20,64,66,38], "Aydın":[66,42,22,72,68,36],
 "Denizli":[66,44,28,62,64,36], "Muğla":[70,54,38,86,66,44], "Uşak":[48,34,22,52,62,34],
 "Afyonkarahisar":[52,34,18,44,64,36], "Kütahya":[56,36,22,48,60,36],
 "Rize":[40,92,90,22,22,62], "Trabzon":[38,82,78,20,24,58], "Giresun":[36,86,80,22,26,56],
 "Ordu":[34,78,70,24,28,56], "Artvin":[40,76,84,20,24,50], "Samsun":[34,70,48,28,32,56],
 "Sinop":[36,68,44,30,32,58], "Kastamonu":[40,76,58,32,28,52], "Bartın":[42,80,54,34,30,52],
 "Zonguldak":[46,72,50,32,30,52], "Karabük":[48,64,56,34,34,48], "Tokat":[44,66,52,30,36,46],
 "Amasya":[42,60,40,32,38,44], "Çorum":[38,52,30,36,48,44], "Bayburt":[46,48,46,22,38,38],
 "Gümüşhane":[44,52,52,20,34,38],
 "Konya":[28,26,12,30,88,42], "Karaman":[26,28,14,36,86,42], "Ankara":[42,34,16,38,72,46],
 "Kırşehir":[30,30,12,32,78,42], "Yozgat":[32,34,16,34,74,42], "Kırıkkale":[36,32,14,36,70,44],
 "Niğde":[34,30,18,34,76,40], "Nevşehir":[32,30,16,30,68,42], "Aksaray":[30,32,12,32,74,42],
 "Eskişehir":[44,34,14,40,62,44], "Sivas":[50,38,22,32,60,44], "Kayseri":[48,38,20,46,66,44],
 "Çankırı":[48,42,24,40,64,44],
}
# --- Dirençlilik ince ayarları (7 kategori) ---
R_OVERRIDE = {
 "İstanbul":[76,52,80,74,56,70,62], "Ankara":[80,66,84,80,64,78,72], "İzmir":[78,60,80,74,60,72,66],
 "Bursa":[72,58,70,66,56,64,58], "Hatay":[46,34,52,42,42,40,36], "Van":[52,46,56,48,46,48,42],
 "Rize":[56,48,58,50,58,52,50], "Muğla":[64,58,64,60,58,60,58], "Konya":[68,60,66,64,58,64,56],
 "Gaziantep":[68,52,70,62,50,60,52], "Şanlıurfa":[55,48,58,52,44,52,44], "Trabzon":[62,52,64,56,58,56,52],
 "Samsun":[66,56,68,62,58,60,56], "Erzurum":[58,48,60,54,48,54,48], "Diyarbakır":[58,48,60,54,46,52,46],
 "Malatya":[55,42,58,50,48,52,46], "Adana":[64,52,66,60,54,58,54], "Antalya":[72,58,72,68,60,66,62],
 "Eskişehir":[70,60,72,68,60,68,64], "Kayseri":[68,56,70,66,56,64,58], "Sakarya":[62,52,62,58,54,58,52],
 "Kocaeli":[68,54,68,64,56,62,56], "Tekirdağ":[64,52,64,60,54,58,52], "Balıkesir":[60,50,62,56,54,56,50],
 "Denizli":[64,54,66,62,56,62,56], "Manisa":[60,50,62,56,52,56,50], "Aydın":[60,50,62,58,54,56,52],
 "Ordu":[58,48,58,50,56,52,48], "Sivas":[58,52,60,56,52,56,50], "Düzce":[58,46,58,54,52,54,48],
 "Bolu":[62,52,62,58,56,58,52], "Kocaeli":[68,54,68,64,56,62,56], "Çanakkale":[62,52,64,58,56,58,54],
 "Kütahya":[58,50,60,56,54,56,50], "Amasya":[60,50,60,56,56,56,50], "Artvin":[56,48,56,50,58,52,46],
}

WEIGHTS = [0.22,0.20,0.16,0.14,0.12,0.09,0.07]

REGION_GEO = {
 "Marmara":"Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici.",
 "Ege":"Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe.",
 "Akdeniz":"Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir.",
 "İç Anadolu":"Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar.",
 "Karadeniz":"Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek.",
 "Doğu Anadolu":"Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili.",
 "Güneydoğu Anadolu":"Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar.",
}
CITY_GEO = {
 "İstanbul":"İki kıta arasında, Marmara Denizi ile Karadeniz arasında uzanan; boğaz, kıyı ve dolgu alanlarıyla yoğun yapılaşmış bir metropol.",
 "Ankara":"İç Anadolu'nun kuzeybatısında, kuru step iklimine sahip; geniş yüzölçümü ve hızla büyüyen çevre ilçeleriyle bir başkent.",
 "İzmir":"Ege kıyısında, aktif grabenlerle çevrili bir körfez kenti; kıyı düzlükleri ve dağ yamaçlarında yoğun yerleşim.",
 "Bursa":"Marmara'nın güneyinde, Uludağ'ın eteğinde; fay hattına yakın ova yerleşimleri ve yoğun sanayi.",
 "Hatay":"Akdeniz'in doğusunda, Amanos Dağları ile Asi Nehri ovası arasında; sınır fayları ve kıyı taşkınları etkisinde.",
 "Van":"Doğu Anadolu'da, Van Gölü havzasında; yüksek rakım, aktif faylar ve sert kış koşulları.",
 "Rize":"Doğu Karadeniz'de, çok eğimli yamaçlar ve yüksek yağış; dere yatakları boyunca dizilmiş yerleşimler.",
 "Muğla":"Ege'nin güneyinde, dağlık ve ormanlık kıyılar; turizm yerleşimleri ile yangın riski iç içe.",
 "Konya":"İç Anadolu'nun güneyinde, Türkiye'nin en geniş yüzölçümlü ili; kapalı havza ve kuraklık baskısı.",
}

def clamp(v): return max(2, min(98, int(round(v))))
def jitter(plate, idx, amp=3):
    h = math.sin(plate * 12.9898 + idx * 78.233) * 43758.5453
    return ((h - math.floor(h)) * 2 - 1) * amp

CITIES = []
for name, geo, plate, region, popk, area in ROWS:
    base = REGION_HAZARD[region][:]
    if name in H_OVERRIDE:
        hz = H_OVERRIDE[name][:]
    else:
        hz = [base[i] + jitter(plate, i + 1, 4) for i in range(6)]
    hz = [clamp(v) for v in hz]
    hazards = {HKEYS[i]: hz[i] for i in range(6)}

    rbase = [54,47,55,50,50,52,44]
    radj = REGION_RES[region]
    if name in R_OVERRIDE:
        rr = R_OVERRIDE[name][:]
    else:
        rr = [rbase[i] + radj[i] + jitter(plate, i + 20, 3) for i in range(7)]
        if popk >= 1500: rr = [rr[0]+7, rr[1]+2, rr[2]+8, rr[3]+8, rr[4]+3, rr[5]+5, rr[6]+5]
        elif popk >= 700: rr = [rr[0]+4, rr[1]+1, rr[2]+5, rr[3]+5, rr[4]+2, rr[5]+3, rr[6]+3]
        elif popk >= 400: rr = [rr[0]+2, rr[1], rr[2]+2, rr[3]+2, rr[4]+1, rr[5]+1, rr[6]+1]
        # yüksek deprem tehlikesi olan illerde eski yapı stoğu göstergesi daha temkinli
        if hz[0] >= 72: rr[1] -= 6
        elif hz[0] <= 35: rr[1] += 2
    rr = [clamp(v) for v in rr]
    resilience = {RKEYS[i]: rr[i] for i in range(7)}
    score = round(sum(rr[i] * WEIGHTS[i] for i in range(7)), 1)

    density = round(popk * 1000 / area)
    j = lambda n: jitter(plate, n, 2.5)
    indicators = {
      "assembly": clamp(0.55*rr[2] + 0.25*rr[0] + 0.20*rr[5] + j(40)),
      "utilities": clamp(0.50*rr[0] + 0.30*rr[4] + 0.20*rr[5] + j(41)),
      "communication": clamp(0.50*rr[5] + 0.30*rr[0] + 0.20*rr[2] + j(42)),
      "emergencyAccess": clamp(0.40*rr[3] + 0.35*rr[2] + 0.25*rr[5] + j(43)),
    }
    havg = round(sum(hz)/6, 1)
    top = sorted(hazards.items(), key=lambda kv: kv[1], reverse=True)[:3]
    CITIES.append({
      "id": None, "name": name, "geo": geo, "plate": plate, "region": region,
      "population": popk * 1000, "area": area, "density": density,
      "hazards": hazards, "hazardAvg": havg,
      "resilience": resilience, "score": score,
      "level": "Güçlü" if score >= 75 else "İyi" if score >= 60 else "Orta" if score >= 45 else "Geliştirilmeli",
      "indicators": indicators,
      "topRisks": [k for k, v in top],
      "geoNote": CITY_GEO.get(name) or REGION_GEO[region],
    })

def slugify(s):
    tr = str.maketrans("çğıöşüÇĞİÖŞÜâîû", "cgiosucgiosuaiu")
    s = s.translate(tr).lower()
    out = "".join(ch if ch.isalnum() else "-" for ch in s)
    return "-".join(x for x in out.split("-") if x)

for c in CITIES:
    c["id"] = slugify(c["name"])

# Türetilmiş özetler
scores = sorted([c["score"] for c in CITIES])
avg = round(sum(scores)/len(scores), 1)
avg_h = round(sum(c["hazardAvg"] for c in CITIES)/len(CITIES), 1)
critical = [c for c in CITIES if max(c["hazards"].values()) >= 75]
high = [c for c in CITIES if max(c["hazards"].values()) >= 50]
region_stats = {}
for c in CITIES:
    r = region_stats.setdefault(c["region"], {"count":0,"score":0,"hazard":0,"pop":0})
    r["count"] += 1; r["score"] += c["score"]; r["hazard"] += c["hazardAvg"]; r["pop"] += c["population"]
for r in region_stats.values():
    r["score"] = round(r["score"]/r["count"], 1)
    r["hazard"] = round(r["hazard"]/r["count"], 1)

meta = {
  "version": "v1.0", "datasetDate": "2026-12",
  "avgScore": avg, "avgHazard": avg_h,
  "criticalCount": len(critical), "highCount": len(high),
  "regionStats": region_stats,
  "weights": dict(zip(RKEYS, WEIGHTS)),
  "disclaimer": ("Tüm tehlike ve dirençlilik değerleri, kamuya açık bölgesel afet profilleri ve yerleşim özellikleri "
                 "esas alınarak üretilmiş GÖSTERGE (model tabanlı tahmin) değerlerdir. Resmî kurum skorları değildir; "
                 "şehirler arasında resmî karşılaştırma amacıyla kullanılamaz."),
}

out = "/* Otomatik üretildi: tools/build_data.py — düzenlemek için generator'ı güncelleyin. */\n"
out += "window.HAZARD_KEYS = " + json.dumps(HKEYS, ensure_ascii=False) + ";\n"
out += "window.RESILIENCE_KEYS = " + json.dumps(RKEYS, ensure_ascii=False) + ";\n"
out += "window.CITY_META = " + json.dumps(meta, ensure_ascii=False, indent=1) + ";\n"
out += "window.CITY_DATA = " + json.dumps(CITIES, ensure_ascii=False, indent=1) + ";\n"
os.makedirs("js", exist_ok=True)
with open("js/data-cities.js", "w", encoding="utf-8") as f:
    f.write(out)

print("cities:", len(CITIES), "avg score:", avg, "avg hazard:", avg_h,
      "critical:", len(critical), "high+:", len(high))
print("score range:", scores[0], scores[-1])
print("min/max:", min(CITIES, key=lambda c:c["score"])["name"], max(CITIES, key=lambda c:c["score"])["name"])
