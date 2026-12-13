/* Otomatik üretildi: tools/build_data.py — düzenlemek için generator'ı güncelleyin. */
window.HAZARD_KEYS = ["deprem", "sel", "heyelan", "yangin", "kuraklik", "firtina"];
window.RESILIENCE_KEYS = ["infra", "building", "health", "transport", "environment", "governance", "awareness"];
window.CITY_META = {
 "version": "v1.0",
 "datasetDate": "2026-12",
 "avgScore": 54.3,
 "avgHazard": 46.1,
 "criticalCount": 33,
 "highCount": 80,
 "regionStats": {
  "Akdeniz": {
   "count": 8,
   "score": 54.2,
   "hazard": 54.1,
   "pop": 10906000
  },
  "Güneydoğu Anadolu": {
   "count": 9,
   "score": 50.9,
   "hazard": 45.4,
   "pop": 9379000
  },
  "Ege": {
   "count": 8,
   "score": 58.9,
   "hazard": 48.7,
   "pop": 10915000
  },
  "Doğu Anadolu": {
   "count": 14,
   "score": 48.5,
   "hazard": 42.3,
   "pop": 5965000
  },
  "Karadeniz": {
   "count": 18,
   "score": 52.9,
   "hazard": 47.4,
   "pop": 8007000
  },
  "İç Anadolu": {
   "count": 13,
   "score": 57.8,
   "hazard": 39.4,
   "pop": 13637000
  },
  "Marmara": {
   "count": 11,
   "score": 59.2,
   "hazard": 49.8,
   "pop": 26384000
  }
 },
 "weights": {
  "infra": 0.22,
  "building": 0.2,
  "health": 0.16,
  "transport": 0.14,
  "environment": 0.12,
  "governance": 0.09,
  "awareness": 0.07
 },
 "disclaimer": "Tüm tehlike ve dirençlilik değerleri, kamuya açık bölgesel afet profilleri ve yerleşim özellikleri esas alınarak üretilmiş GÖSTERGE (model tabanlı tahmin) değerlerdir. Resmî kurum skorları değildir; şehirler arasında resmî karşılaştırma amacıyla kullanılamaz."
};
window.CITY_DATA = [
 {
  "id": "adana",
  "name": "Adana",
  "geo": "Adana",
  "plate": 1,
  "region": "Akdeniz",
  "population": 2270000,
  "area": 14016,
  "density": 162,
  "hazards": {
   "deprem": 50,
   "sel": 72,
   "heyelan": 26,
   "yangin": 62,
   "kuraklik": 68,
   "firtina": 38
  },
  "hazardAvg": 52.7,
  "resilience": {
   "infra": 64,
   "building": 52,
   "health": 66,
   "transport": 60,
   "environment": 54,
   "governance": 58,
   "awareness": 54
  },
  "score": 58.9,
  "level": "Orta",
  "indicators": {
   "assembly": 65,
   "utilities": 58,
   "communication": 62,
   "emergencyAccess": 59
  },
  "topRisks": [
   "sel",
   "kuraklik",
   "yangin"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "adiyaman",
  "name": "Adıyaman",
  "geo": "Adıyaman",
  "plate": 2,
  "region": "Güneydoğu Anadolu",
  "population": 590000,
  "area": 7614,
  "density": 77,
  "hazards": {
   "deprem": 78,
   "sel": 40,
   "heyelan": 26,
   "yangin": 58,
   "kuraklik": 66,
   "firtina": 36
  },
  "hazardAvg": 50.7,
  "resilience": {
   "infra": 53,
   "building": 38,
   "health": 54,
   "transport": 52,
   "environment": 51,
   "governance": 50,
   "awareness": 43
  },
  "score": 48.8,
  "level": "Orta",
  "indicators": {
   "assembly": 55,
   "utilities": 51,
   "communication": 54,
   "emergencyAccess": 51
  },
  "topRisks": [
   "deprem",
   "kuraklik",
   "yangin"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "afyonkarahisar",
  "name": "Afyonkarahisar",
  "geo": "Afyon",
  "plate": 3,
  "region": "Ege",
  "population": 745000,
  "area": 14238,
  "density": 52,
  "hazards": {
   "deprem": 52,
   "sel": 34,
   "heyelan": 18,
   "yangin": 44,
   "kuraklik": 64,
   "firtina": 36
  },
  "hazardAvg": 41.3,
  "resilience": {
   "infra": 60,
   "building": 49,
   "health": 63,
   "transport": 63,
   "environment": 52,
   "governance": 58,
   "awareness": 48
  },
  "score": 56.7,
  "level": "Orta",
  "indicators": {
   "assembly": 61,
   "utilities": 58,
   "communication": 59,
   "emergencyAccess": 64
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "yangin"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "agri",
  "name": "Ağrı",
  "geo": "Ağrı",
  "plate": 4,
  "region": "Doğu Anadolu",
  "population": 510000,
  "area": 11376,
  "density": 45,
  "hazards": {
   "deprem": 70,
   "sel": 38,
   "heyelan": 46,
   "yangin": 16,
   "kuraklik": 44,
   "firtina": 32
  },
  "hazardAvg": 41.0,
  "resilience": {
   "infra": 54,
   "building": 43,
   "health": 53,
   "transport": 48,
   "environment": 51,
   "governance": 49,
   "awareness": 44
  },
  "score": 49.3,
  "level": "Orta",
  "indicators": {
   "assembly": 51,
   "utilities": 50,
   "communication": 50,
   "emergencyAccess": 50
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "kuraklik"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "amasya",
  "name": "Amasya",
  "geo": "Amasya",
  "plate": 5,
  "region": "Karadeniz",
  "population": 339000,
  "area": 5621,
  "density": 60,
  "hazards": {
   "deprem": 42,
   "sel": 60,
   "heyelan": 40,
   "yangin": 32,
   "kuraklik": 38,
   "firtina": 44
  },
  "hazardAvg": 42.7,
  "resilience": {
   "infra": 60,
   "building": 50,
   "health": 60,
   "transport": 56,
   "environment": 56,
   "governance": 56,
   "awareness": 50
  },
  "score": 55.9,
  "level": "Orta",
  "indicators": {
   "assembly": 62,
   "utilities": 60,
   "communication": 58,
   "emergencyAccess": 59
  },
  "topRisks": [
   "sel",
   "firtina",
   "deprem"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "ankara",
  "name": "Ankara",
  "geo": "Ankara",
  "plate": 6,
  "region": "İç Anadolu",
  "population": 5782000,
  "area": 25632,
  "density": 226,
  "hazards": {
   "deprem": 42,
   "sel": 34,
   "heyelan": 16,
   "yangin": 38,
   "kuraklik": 72,
   "firtina": 46
  },
  "hazardAvg": 41.3,
  "resilience": {
   "infra": 80,
   "building": 66,
   "health": 84,
   "transport": 80,
   "environment": 64,
   "governance": 78,
   "awareness": 72
  },
  "score": 75.2,
  "level": "Güçlü",
  "indicators": {
   "assembly": 81,
   "utilities": 76,
   "communication": 78,
   "emergencyAccess": 79
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "deprem"
  ],
  "geoNote": "İç Anadolu'nun kuzeybatısında, kuru step iklimine sahip; geniş yüzölçümü ve hızla büyüyen çevre ilçeleriyle bir başkent."
 },
 {
  "id": "antalya",
  "name": "Antalya",
  "geo": "Antalya",
  "plate": 7,
  "region": "Akdeniz",
  "population": 2696000,
  "area": 20723,
  "density": 130,
  "hazards": {
   "deprem": 48,
   "sel": 66,
   "heyelan": 44,
   "yangin": 88,
   "kuraklik": 74,
   "firtina": 44
  },
  "hazardAvg": 60.7,
  "resilience": {
   "infra": 72,
   "building": 58,
   "health": 72,
   "transport": 68,
   "environment": 60,
   "governance": 66,
   "awareness": 62
  },
  "score": 66.0,
  "level": "İyi",
  "indicators": {
   "assembly": 72,
   "utilities": 66,
   "communication": 71,
   "emergencyAccess": 67
  },
  "topRisks": [
   "yangin",
   "kuraklik",
   "sel"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "artvin",
  "name": "Artvin",
  "geo": "Artvin",
  "plate": 8,
  "region": "Karadeniz",
  "population": 170000,
  "area": 7367,
  "density": 23,
  "hazards": {
   "deprem": 40,
   "sel": 76,
   "heyelan": 84,
   "yangin": 20,
   "kuraklik": 24,
   "firtina": 50
  },
  "hazardAvg": 49.0,
  "resilience": {
   "infra": 56,
   "building": 48,
   "health": 56,
   "transport": 50,
   "environment": 58,
   "governance": 52,
   "awareness": 46
  },
  "score": 52.7,
  "level": "Orta",
  "indicators": {
   "assembly": 56,
   "utilities": 57,
   "communication": 53,
   "emergencyAccess": 55
  },
  "topRisks": [
   "heyelan",
   "sel",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "aydin",
  "name": "Aydın",
  "geo": "Aydın",
  "plate": 9,
  "region": "Ege",
  "population": 1150000,
  "area": 8007,
  "density": 144,
  "hazards": {
   "deprem": 66,
   "sel": 42,
   "heyelan": 22,
   "yangin": 72,
   "kuraklik": 68,
   "firtina": 36
  },
  "hazardAvg": 51.0,
  "resilience": {
   "infra": 60,
   "building": 50,
   "health": 62,
   "transport": 58,
   "environment": 54,
   "governance": 56,
   "awareness": 52
  },
  "score": 56.4,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 58,
   "communication": 60,
   "emergencyAccess": 61
  },
  "topRisks": [
   "yangin",
   "kuraklik",
   "deprem"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "balikesir",
  "name": "Balıkesir",
  "geo": "Balıkesir",
  "plate": 10,
  "region": "Marmara",
  "population": 1265000,
  "area": 14583,
  "density": 87,
  "hazards": {
   "deprem": 62,
   "sel": 45,
   "heyelan": 24,
   "yangin": 66,
   "kuraklik": 56,
   "firtina": 52
  },
  "hazardAvg": 50.8,
  "resilience": {
   "infra": 60,
   "building": 50,
   "health": 62,
   "transport": 56,
   "environment": 54,
   "governance": 56,
   "awareness": 50
  },
  "score": 56.0,
  "level": "Orta",
  "indicators": {
   "assembly": 59,
   "utilities": 60,
   "communication": 60,
   "emergencyAccess": 57
  },
  "topRisks": [
   "yangin",
   "deprem",
   "kuraklik"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "bilecik",
  "name": "Bilecik",
  "geo": "Bilecik",
  "plate": 11,
  "region": "Marmara",
  "population": 228000,
  "area": 4307,
  "density": 53,
  "hazards": {
   "deprem": 68,
   "sel": 42,
   "heyelan": 28,
   "yangin": 42,
   "kuraklik": 48,
   "firtina": 42
  },
  "hazardAvg": 45.0,
  "resilience": {
   "infra": 61,
   "building": 51,
   "health": 64,
   "transport": 60,
   "environment": 55,
   "governance": 56,
   "awareness": 45
  },
  "score": 57.0,
  "level": "Orta",
  "indicators": {
   "assembly": 63,
   "utilities": 56,
   "communication": 60,
   "emergencyAccess": 63
  },
  "topRisks": [
   "deprem",
   "kuraklik",
   "sel"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "bingol",
  "name": "Bingöl",
  "geo": "Bingöl",
  "plate": 12,
  "region": "Doğu Anadolu",
  "population": 285000,
  "area": 8125,
  "density": 35,
  "hazards": {
   "deprem": 82,
   "sel": 46,
   "heyelan": 58,
   "yangin": 18,
   "kuraklik": 38,
   "firtina": 34
  },
  "hazardAvg": 46.0,
  "resilience": {
   "infra": 51,
   "building": 34,
   "health": 54,
   "transport": 47,
   "environment": 48,
   "governance": 48,
   "awareness": 44
  },
  "score": 46.4,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 52,
   "communication": 51,
   "emergencyAccess": 50
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "bitlis",
  "name": "Bitlis",
  "geo": "Bitlis",
  "plate": 13,
  "region": "Doğu Anadolu",
  "population": 353000,
  "area": 8294,
  "density": 43,
  "hazards": {
   "deprem": 68,
   "sel": 36,
   "heyelan": 54,
   "yangin": 16,
   "kuraklik": 38,
   "firtina": 30
  },
  "hazardAvg": 40.3,
  "resilience": {
   "infra": 48,
   "building": 42,
   "health": 51,
   "transport": 50,
   "environment": 49,
   "governance": 52,
   "awareness": 42
  },
  "score": 47.6,
  "level": "Orta",
  "indicators": {
   "assembly": 52,
   "utilities": 49,
   "communication": 51,
   "emergencyAccess": 53
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "kuraklik"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "bolu",
  "name": "Bolu",
  "geo": "Bolu",
  "plate": 14,
  "region": "Karadeniz",
  "population": 322000,
  "area": 8388,
  "density": 38,
  "hazards": {
   "deprem": 78,
   "sel": 62,
   "heyelan": 54,
   "yangin": 38,
   "kuraklik": 46,
   "firtina": 48
  },
  "hazardAvg": 54.3,
  "resilience": {
   "infra": 62,
   "building": 52,
   "health": 62,
   "transport": 58,
   "environment": 56,
   "governance": 58,
   "awareness": 52
  },
  "score": 57.7,
  "level": "Orta",
  "indicators": {
   "assembly": 61,
   "utilities": 58,
   "communication": 59,
   "emergencyAccess": 61
  },
  "topRisks": [
   "deprem",
   "sel",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "burdur",
  "name": "Burdur",
  "geo": "Burdur",
  "plate": 15,
  "region": "Akdeniz",
  "population": 273000,
  "area": 7175,
  "density": 38,
  "hazards": {
   "deprem": 42,
   "sel": 40,
   "heyelan": 28,
   "yangin": 64,
   "kuraklik": 70,
   "firtina": 38
  },
  "hazardAvg": 47.0,
  "resilience": {
   "infra": 57,
   "building": 45,
   "health": 56,
   "transport": 49,
   "environment": 52,
   "governance": 52,
   "awareness": 45
  },
  "score": 51.4,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 55,
   "communication": 55,
   "emergencyAccess": 52
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "bursa",
  "name": "Bursa",
  "geo": "Bursa",
  "plate": 16,
  "region": "Marmara",
  "population": 3214000,
  "area": 10813,
  "density": 297,
  "hazards": {
   "deprem": 76,
   "sel": 48,
   "heyelan": 30,
   "yangin": 52,
   "kuraklik": 52,
   "firtina": 46
  },
  "hazardAvg": 50.7,
  "resilience": {
   "infra": 72,
   "building": 58,
   "health": 70,
   "transport": 66,
   "environment": 56,
   "governance": 64,
   "awareness": 58
  },
  "score": 64.4,
  "level": "İyi",
  "indicators": {
   "assembly": 67,
   "utilities": 64,
   "communication": 67,
   "emergencyAccess": 67
  },
  "topRisks": [
   "deprem",
   "yangin",
   "kuraklik"
  ],
  "geoNote": "Marmara'nın güneyinde, Uludağ'ın eteğinde; fay hattına yakın ova yerleşimleri ve yoğun sanayi."
 },
 {
  "id": "canakkale",
  "name": "Çanakkale",
  "geo": "Çanakkale",
  "plate": 17,
  "region": "Marmara",
  "population": 568000,
  "area": 9817,
  "density": 58,
  "hazards": {
   "deprem": 58,
   "sel": 40,
   "heyelan": 24,
   "yangin": 72,
   "kuraklik": 56,
   "firtina": 55
  },
  "hazardAvg": 50.8,
  "resilience": {
   "infra": 62,
   "building": 52,
   "health": 64,
   "transport": 58,
   "environment": 56,
   "governance": 58,
   "awareness": 54
  },
  "score": 58.1,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 57,
   "communication": 59,
   "emergencyAccess": 63
  },
  "topRisks": [
   "yangin",
   "deprem",
   "kuraklik"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "cankiri",
  "name": "Çankırı",
  "geo": "Çankırı",
  "plate": 18,
  "region": "İç Anadolu",
  "population": 203000,
  "area": 7388,
  "density": 27,
  "hazards": {
   "deprem": 48,
   "sel": 42,
   "heyelan": 24,
   "yangin": 40,
   "kuraklik": 64,
   "firtina": 44
  },
  "hazardAvg": 43.7,
  "resilience": {
   "infra": 55,
   "building": 47,
   "health": 60,
   "transport": 55,
   "environment": 49,
   "governance": 54,
   "awareness": 46
  },
  "score": 52.8,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 55,
   "communication": 56,
   "emergencyAccess": 57
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "firtina"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "corum",
  "name": "Çorum",
  "geo": "Çorum",
  "plate": 19,
  "region": "Karadeniz",
  "population": 524000,
  "area": 12328,
  "density": 43,
  "hazards": {
   "deprem": 38,
   "sel": 52,
   "heyelan": 30,
   "yangin": 36,
   "kuraklik": 48,
   "firtina": 44
  },
  "hazardAvg": 41.3,
  "resilience": {
   "infra": 54,
   "building": 47,
   "health": 56,
   "transport": 51,
   "environment": 52,
   "governance": 54,
   "awareness": 43
  },
  "score": 51.5,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 53,
   "communication": 54,
   "emergencyAccess": 56
  },
  "topRisks": [
   "sel",
   "kuraklik",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "denizli",
  "name": "Denizli",
  "geo": "Denizli",
  "plate": 20,
  "region": "Ege",
  "population": 1059000,
  "area": 11868,
  "density": 89,
  "hazards": {
   "deprem": 66,
   "sel": 44,
   "heyelan": 28,
   "yangin": 62,
   "kuraklik": 64,
   "firtina": 36
  },
  "hazardAvg": 50.0,
  "resilience": {
   "infra": 64,
   "building": 54,
   "health": 66,
   "transport": 62,
   "environment": 56,
   "governance": 62,
   "awareness": 56
  },
  "score": 60.3,
  "level": "İyi",
  "indicators": {
   "assembly": 65,
   "utilities": 63,
   "communication": 62,
   "emergencyAccess": 64
  },
  "topRisks": [
   "deprem",
   "kuraklik",
   "yangin"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "diyarbakir",
  "name": "Diyarbakır",
  "geo": "Diyarbakır",
  "plate": 21,
  "region": "Güneydoğu Anadolu",
  "population": 1818000,
  "area": 15168,
  "density": 120,
  "hazards": {
   "deprem": 48,
   "sel": 32,
   "heyelan": 14,
   "yangin": 60,
   "kuraklik": 78,
   "firtina": 34
  },
  "hazardAvg": 44.3,
  "resilience": {
   "infra": 58,
   "building": 48,
   "health": 60,
   "transport": 54,
   "environment": 46,
   "governance": 52,
   "awareness": 46
  },
  "score": 52.9,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 54,
   "communication": 53,
   "emergencyAccess": 58
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "edirne",
  "name": "Edirne",
  "geo": "Edirne",
  "plate": 22,
  "region": "Marmara",
  "population": 414000,
  "area": 6145,
  "density": 67,
  "hazards": {
   "deprem": 55,
   "sel": 48,
   "heyelan": 16,
   "yangin": 44,
   "kuraklik": 56,
   "firtina": 48
  },
  "hazardAvg": 44.5,
  "resilience": {
   "infra": 63,
   "building": 49,
   "health": 61,
   "transport": 59,
   "environment": 55,
   "governance": 62,
   "awareness": 48
  },
  "score": 57.2,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 63,
   "communication": 63,
   "emergencyAccess": 61
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "sel"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "elazig",
  "name": "Elazığ",
  "geo": "Elazığ",
  "plate": 23,
  "region": "Doğu Anadolu",
  "population": 604000,
  "area": 9153,
  "density": 66,
  "hazards": {
   "deprem": 80,
   "sel": 44,
   "heyelan": 50,
   "yangin": 24,
   "kuraklik": 44,
   "firtina": 36
  },
  "hazardAvg": 46.3,
  "resilience": {
   "infra": 55,
   "building": 36,
   "health": 59,
   "transport": 48,
   "environment": 52,
   "governance": 51,
   "awareness": 45
  },
  "score": 49.4,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 52,
   "communication": 54,
   "emergencyAccess": 52
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "erzincan",
  "name": "Erzincan",
  "geo": "Erzincan",
  "plate": 24,
  "region": "Doğu Anadolu",
  "population": 243000,
  "area": 11727,
  "density": 21,
  "hazards": {
   "deprem": 86,
   "sel": 44,
   "heyelan": 52,
   "yangin": 18,
   "kuraklik": 36,
   "firtina": 34
  },
  "hazardAvg": 45.0,
  "resilience": {
   "infra": 51,
   "building": 38,
   "health": 54,
   "transport": 46,
   "environment": 51,
   "governance": 50,
   "awareness": 43
  },
  "score": 47.5,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 49,
   "communication": 51,
   "emergencyAccess": 49
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "erzurum",
  "name": "Erzurum",
  "geo": "Erzurum",
  "plate": 25,
  "region": "Doğu Anadolu",
  "population": 749000,
  "area": 25066,
  "density": 30,
  "hazards": {
   "deprem": 64,
   "sel": 44,
   "heyelan": 40,
   "yangin": 20,
   "kuraklik": 42,
   "firtina": 36
  },
  "hazardAvg": 41.0,
  "resilience": {
   "infra": 58,
   "building": 48,
   "health": 60,
   "transport": 54,
   "environment": 48,
   "governance": 54,
   "awareness": 48
  },
  "score": 53.5,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 56,
   "communication": 54,
   "emergencyAccess": 57
  },
  "topRisks": [
   "deprem",
   "sel",
   "kuraklik"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "eskisehir",
  "name": "Eskişehir",
  "geo": "Eskişehir",
  "plate": 26,
  "region": "İç Anadolu",
  "population": 915000,
  "area": 13960,
  "density": 66,
  "hazards": {
   "deprem": 44,
   "sel": 34,
   "heyelan": 14,
   "yangin": 40,
   "kuraklik": 62,
   "firtina": 44
  },
  "hazardAvg": 39.7,
  "resilience": {
   "infra": 70,
   "building": 60,
   "health": 72,
   "transport": 68,
   "environment": 60,
   "governance": 68,
   "awareness": 64
  },
  "score": 66.2,
  "level": "İyi",
  "indicators": {
   "assembly": 71,
   "utilities": 67,
   "communication": 69,
   "emergencyAccess": 70
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "firtina"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "gaziantep",
  "name": "Gaziantep",
  "geo": "Gaziantep",
  "plate": 27,
  "region": "Güneydoğu Anadolu",
  "population": 2164000,
  "area": 6822,
  "density": 317,
  "hazards": {
   "deprem": 68,
   "sel": 40,
   "heyelan": 18,
   "yangin": 62,
   "kuraklik": 70,
   "firtina": 34
  },
  "hazardAvg": 48.7,
  "resilience": {
   "infra": 68,
   "building": 52,
   "health": 70,
   "transport": 62,
   "environment": 50,
   "governance": 60,
   "awareness": 52
  },
  "score": 60.3,
  "level": "İyi",
  "indicators": {
   "assembly": 69,
   "utilities": 59,
   "communication": 63,
   "emergencyAccess": 64
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "yangin"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "giresun",
  "name": "Giresun",
  "geo": "Giresun",
  "plate": 28,
  "region": "Karadeniz",
  "population": 458000,
  "area": 6832,
  "density": 67,
  "hazards": {
   "deprem": 36,
   "sel": 86,
   "heyelan": 80,
   "yangin": 22,
   "kuraklik": 26,
   "firtina": 56
  },
  "hazardAvg": 51.0,
  "resilience": {
   "infra": 58,
   "building": 45,
   "health": 59,
   "transport": 51,
   "environment": 54,
   "governance": 52,
   "awareness": 44
  },
  "score": 52.6,
  "level": "Orta",
  "indicators": {
   "assembly": 58,
   "utilities": 58,
   "communication": 57,
   "emergencyAccess": 56
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "gumushane",
  "name": "Gümüşhane",
  "geo": "Gümüşhane",
  "plate": 29,
  "region": "Karadeniz",
  "population": 144000,
  "area": 6668,
  "density": 22,
  "hazards": {
   "deprem": 44,
   "sel": 52,
   "heyelan": 52,
   "yangin": 20,
   "kuraklik": 34,
   "firtina": 38
  },
  "hazardAvg": 40.0,
  "resilience": {
   "infra": 52,
   "building": 44,
   "health": 56,
   "transport": 50,
   "environment": 50,
   "governance": 49,
   "awareness": 46
  },
  "score": 49.8,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 50,
   "communication": 53,
   "emergencyAccess": 51
  },
  "topRisks": [
   "sel",
   "heyelan",
   "deprem"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "hakkari",
  "name": "Hakkâri",
  "geo": "Hakkari",
  "plate": 30,
  "region": "Doğu Anadolu",
  "population": 284000,
  "area": 7095,
  "density": 40,
  "hazards": {
   "deprem": 58,
   "sel": 38,
   "heyelan": 44,
   "yangin": 16,
   "kuraklik": 36,
   "firtina": 30
  },
  "hazardAvg": 37.0,
  "resilience": {
   "infra": 50,
   "building": 45,
   "health": 54,
   "transport": 49,
   "environment": 48,
   "governance": 47,
   "awareness": 40
  },
  "score": 48.3,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 48,
   "communication": 49,
   "emergencyAccess": 50
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "hatay",
  "name": "Hatay",
  "geo": "Hatay",
  "plate": 31,
  "region": "Akdeniz",
  "population": 1544000,
  "area": 5524,
  "density": 280,
  "hazards": {
   "deprem": 88,
   "sel": 58,
   "heyelan": 42,
   "yangin": 66,
   "kuraklik": 62,
   "firtina": 44
  },
  "hazardAvg": 60.0,
  "resilience": {
   "infra": 46,
   "building": 34,
   "health": 52,
   "transport": 42,
   "environment": 42,
   "governance": 40,
   "awareness": 36
  },
  "score": 42.3,
  "level": "Geliştirilmeli",
  "indicators": {
   "assembly": 47,
   "utilities": 46,
   "communication": 45,
   "emergencyAccess": 45
  },
  "topRisks": [
   "deprem",
   "yangin",
   "kuraklik"
  ],
  "geoNote": "Akdeniz'in doğusunda, Amanos Dağları ile Asi Nehri ovası arasında; sınır fayları ve kıyı taşkınları etkisinde."
 },
 {
  "id": "isparta",
  "name": "Isparta",
  "geo": "Isparta",
  "plate": 32,
  "region": "Akdeniz",
  "population": 445000,
  "area": 8946,
  "density": 50,
  "hazards": {
   "deprem": 46,
   "sel": 44,
   "heyelan": 34,
   "yangin": 60,
   "kuraklik": 68,
   "firtina": 36
  },
  "hazardAvg": 48.0,
  "resilience": {
   "infra": 55,
   "building": 47,
   "health": 58,
   "transport": 53,
   "environment": 51,
   "governance": 54,
   "awareness": 45
  },
  "score": 52.3,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 54,
   "communication": 54,
   "emergencyAccess": 56
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "mersin",
  "name": "Mersin",
  "geo": "Mersin",
  "plate": 33,
  "region": "Akdeniz",
  "population": 2011000,
  "area": 15742,
  "density": 128,
  "hazards": {
   "deprem": 46,
   "sel": 64,
   "heyelan": 36,
   "yangin": 76,
   "kuraklik": 70,
   "firtina": 40
  },
  "hazardAvg": 55.3,
  "resilience": {
   "infra": 61,
   "building": 50,
   "health": 63,
   "transport": 59,
   "environment": 51,
   "governance": 58,
   "awareness": 51
  },
  "score": 56.7,
  "level": "Orta",
  "indicators": {
   "assembly": 63,
   "utilities": 59,
   "communication": 59,
   "emergencyAccess": 60
  },
  "topRisks": [
   "yangin",
   "kuraklik",
   "sel"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "istanbul",
  "name": "İstanbul",
  "geo": "İstanbul",
  "plate": 34,
  "region": "Marmara",
  "population": 15655000,
  "area": 5461,
  "density": 2867,
  "hazards": {
   "deprem": 92,
   "sel": 52,
   "heyelan": 26,
   "yangin": 48,
   "kuraklik": 58,
   "firtina": 62
  },
  "hazardAvg": 56.3,
  "resilience": {
   "infra": 76,
   "building": 52,
   "health": 80,
   "transport": 74,
   "environment": 56,
   "governance": 70,
   "awareness": 62
  },
  "score": 67.6,
  "level": "İyi",
  "indicators": {
   "assembly": 75,
   "utilities": 68,
   "communication": 74,
   "emergencyAccess": 73
  },
  "topRisks": [
   "deprem",
   "firtina",
   "kuraklik"
  ],
  "geoNote": "İki kıta arasında, Marmara Denizi ile Karadeniz arasında uzanan; boğaz, kıyı ve dolgu alanlarıyla yoğun yapılaşmış bir metropol."
 },
 {
  "id": "izmir",
  "name": "İzmir",
  "geo": "İzmir",
  "plate": 35,
  "region": "Ege",
  "population": 4479000,
  "area": 11891,
  "density": 377,
  "hazards": {
   "deprem": 74,
   "sel": 46,
   "heyelan": 26,
   "yangin": 70,
   "kuraklik": 68,
   "firtina": 42
  },
  "hazardAvg": 54.3,
  "resilience": {
   "infra": 78,
   "building": 60,
   "health": 80,
   "transport": 74,
   "environment": 60,
   "governance": 72,
   "awareness": 66
  },
  "score": 70.6,
  "level": "İyi",
  "indicators": {
   "assembly": 79,
   "utilities": 72,
   "communication": 77,
   "emergencyAccess": 75
  },
  "topRisks": [
   "deprem",
   "yangin",
   "kuraklik"
  ],
  "geoNote": "Ege kıyısında, aktif grabenlerle çevrili bir körfez kenti; kıyı düzlükleri ve dağ yamaçlarında yoğun yerleşim."
 },
 {
  "id": "kars",
  "name": "Kars",
  "geo": "Kars",
  "plate": 36,
  "region": "Doğu Anadolu",
  "population": 283000,
  "area": 10193,
  "density": 28,
  "hazards": {
   "deprem": 62,
   "sel": 44,
   "heyelan": 34,
   "yangin": 18,
   "kuraklik": 42,
   "firtina": 34
  },
  "hazardAvg": 39.0,
  "resilience": {
   "infra": 48,
   "building": 40,
   "health": 52,
   "transport": 44,
   "environment": 52,
   "governance": 52,
   "awareness": 41
  },
  "score": 46.8,
  "level": "Orta",
  "indicators": {
   "assembly": 49,
   "utilities": 49,
   "communication": 52,
   "emergencyAccess": 49
  },
  "topRisks": [
   "deprem",
   "sel",
   "kuraklik"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "kastamonu",
  "name": "Kastamonu",
  "geo": "Kastamonu",
  "plate": 37,
  "region": "Karadeniz",
  "population": 388000,
  "area": 13064,
  "density": 30,
  "hazards": {
   "deprem": 40,
   "sel": 76,
   "heyelan": 58,
   "yangin": 32,
   "kuraklik": 28,
   "firtina": 52
  },
  "hazardAvg": 47.7,
  "resilience": {
   "infra": 55,
   "building": 43,
   "health": 58,
   "transport": 50,
   "environment": 51,
   "governance": 55,
   "awareness": 41
  },
  "score": 50.9,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 54,
   "communication": 56,
   "emergencyAccess": 56
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "kayseri",
  "name": "Kayseri",
  "geo": "Kayseri",
  "plate": 38,
  "region": "İç Anadolu",
  "population": 1447000,
  "area": 16970,
  "density": 85,
  "hazards": {
   "deprem": 48,
   "sel": 38,
   "heyelan": 20,
   "yangin": 46,
   "kuraklik": 66,
   "firtina": 44
  },
  "hazardAvg": 43.7,
  "resilience": {
   "infra": 68,
   "building": 56,
   "health": 70,
   "transport": 66,
   "environment": 56,
   "governance": 64,
   "awareness": 58
  },
  "score": 63.1,
  "level": "İyi",
  "indicators": {
   "assembly": 70,
   "utilities": 63,
   "communication": 67,
   "emergencyAccess": 67
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "yangin"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "kirklareli",
  "name": "Kırklareli",
  "geo": "Kırklareli",
  "plate": 39,
  "region": "Marmara",
  "population": 373000,
  "area": 6453,
  "density": 58,
  "hazards": {
   "deprem": 48,
   "sel": 42,
   "heyelan": 20,
   "yangin": 46,
   "kuraklik": 52,
   "firtina": 46
  },
  "hazardAvg": 42.3,
  "resilience": {
   "infra": 59,
   "building": 50,
   "health": 65,
   "transport": 58,
   "environment": 53,
   "governance": 58,
   "awareness": 48
  },
  "score": 56.4,
  "level": "Orta",
  "indicators": {
   "assembly": 65,
   "utilities": 57,
   "communication": 61,
   "emergencyAccess": 59
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "yangin"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "kirsehir",
  "name": "Kırşehir",
  "geo": "Kırşehir",
  "plate": 40,
  "region": "İç Anadolu",
  "population": 244000,
  "area": 6530,
  "density": 37,
  "hazards": {
   "deprem": 30,
   "sel": 30,
   "heyelan": 12,
   "yangin": 32,
   "kuraklik": 78,
   "firtina": 42
  },
  "hazardAvg": 37.3,
  "resilience": {
   "infra": 57,
   "building": 50,
   "health": 58,
   "transport": 55,
   "environment": 48,
   "governance": 54,
   "awareness": 45
  },
  "score": 53.3,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 55,
   "communication": 55,
   "emergencyAccess": 55
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "yangin"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "kocaeli",
  "name": "Kocaeli",
  "geo": "Kocaeli",
  "plate": 41,
  "region": "Marmara",
  "population": 2098000,
  "area": 3397,
  "density": 618,
  "hazards": {
   "deprem": 90,
   "sel": 48,
   "heyelan": 26,
   "yangin": 44,
   "kuraklik": 54,
   "firtina": 56
  },
  "hazardAvg": 53.0,
  "resilience": {
   "infra": 68,
   "building": 54,
   "health": 68,
   "transport": 64,
   "environment": 56,
   "governance": 62,
   "awareness": 56
  },
  "score": 61.8,
  "level": "İyi",
  "indicators": {
   "assembly": 66,
   "utilities": 62,
   "communication": 66,
   "emergencyAccess": 66
  },
  "topRisks": [
   "deprem",
   "firtina",
   "kuraklik"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "konya",
  "name": "Konya",
  "geo": "Konya",
  "plate": 42,
  "region": "İç Anadolu",
  "population": 2320000,
  "area": 40838,
  "density": 57,
  "hazards": {
   "deprem": 28,
   "sel": 26,
   "heyelan": 12,
   "yangin": 30,
   "kuraklik": 88,
   "firtina": 42
  },
  "hazardAvg": 37.7,
  "resilience": {
   "infra": 68,
   "building": 60,
   "health": 66,
   "transport": 64,
   "environment": 58,
   "governance": 64,
   "awareness": 56
  },
  "score": 63.1,
  "level": "İyi",
  "indicators": {
   "assembly": 66,
   "utilities": 65,
   "communication": 63,
   "emergencyAccess": 63
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "yangin"
  ],
  "geoNote": "İç Anadolu'nun güneyinde, Türkiye'nin en geniş yüzölçümlü ili; kapalı havza ve kuraklık baskısı."
 },
 {
  "id": "kutahya",
  "name": "Kütahya",
  "geo": "Kütahya",
  "plate": 43,
  "region": "Ege",
  "population": 579000,
  "area": 11875,
  "density": 49,
  "hazards": {
   "deprem": 56,
   "sel": 36,
   "heyelan": 22,
   "yangin": 48,
   "kuraklik": 60,
   "firtina": 36
  },
  "hazardAvg": 43.0,
  "resilience": {
   "infra": 58,
   "building": 50,
   "health": 60,
   "transport": 56,
   "environment": 54,
   "governance": 56,
   "awareness": 50
  },
  "score": 55.2,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 57,
   "communication": 55,
   "emergencyAccess": 58
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "yangin"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "malatya",
  "name": "Malatya",
  "geo": "Malatya",
  "plate": 44,
  "region": "Doğu Anadolu",
  "population": 744000,
  "area": 12259,
  "density": 61,
  "hazards": {
   "deprem": 82,
   "sel": 40,
   "heyelan": 44,
   "yangin": 30,
   "kuraklik": 48,
   "firtina": 36
  },
  "hazardAvg": 46.7,
  "resilience": {
   "infra": 55,
   "building": 42,
   "health": 58,
   "transport": 50,
   "environment": 48,
   "governance": 52,
   "awareness": 46
  },
  "score": 50.4,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 50,
   "communication": 54,
   "emergencyAccess": 54
  },
  "topRisks": [
   "deprem",
   "kuraklik",
   "heyelan"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "manisa",
  "name": "Manisa",
  "geo": "Manisa",
  "plate": 45,
  "region": "Ege",
  "population": 1468000,
  "area": 13339,
  "density": 110,
  "hazards": {
   "deprem": 62,
   "sel": 38,
   "heyelan": 20,
   "yangin": 64,
   "kuraklik": 66,
   "firtina": 38
  },
  "hazardAvg": 48.0,
  "resilience": {
   "infra": 60,
   "building": 50,
   "health": 62,
   "transport": 56,
   "environment": 52,
   "governance": 56,
   "awareness": 50
  },
  "score": 55.7,
  "level": "Orta",
  "indicators": {
   "assembly": 61,
   "utilities": 55,
   "communication": 58,
   "emergencyAccess": 58
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "kahramanmaras",
  "name": "Kahramanmaraş",
  "geo": "Kahramanmaraş",
  "plate": 46,
  "region": "Akdeniz",
  "population": 1108000,
  "area": 14520,
  "density": 76,
  "hazards": {
   "deprem": 86,
   "sel": 48,
   "heyelan": 42,
   "yangin": 58,
   "kuraklik": 56,
   "firtina": 42
  },
  "hazardAvg": 55.3,
  "resilience": {
   "infra": 59,
   "building": 40,
   "health": 65,
   "transport": 58,
   "environment": 52,
   "governance": 55,
   "awareness": 48
  },
  "score": 54.1,
  "level": "Orta",
  "indicators": {
   "assembly": 59,
   "utilities": 57,
   "communication": 57,
   "emergencyAccess": 62
  },
  "topRisks": [
   "deprem",
   "yangin",
   "kuraklik"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "mardin",
  "name": "Mardin",
  "geo": "Mardin",
  "plate": 47,
  "region": "Güneydoğu Anadolu",
  "population": 888000,
  "area": 8866,
  "density": 100,
  "hazards": {
   "deprem": 44,
   "sel": 30,
   "heyelan": 14,
   "yangin": 62,
   "kuraklik": 80,
   "firtina": 32
  },
  "hazardAvg": 43.7,
  "resilience": {
   "infra": 57,
   "building": 44,
   "health": 55,
   "transport": 55,
   "environment": 50,
   "governance": 50,
   "awareness": 47
  },
  "score": 51.6,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 52,
   "communication": 55,
   "emergencyAccess": 55
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "mugla",
  "name": "Muğla",
  "geo": "Muğla",
  "plate": 48,
  "region": "Ege",
  "population": 1058000,
  "area": 12654,
  "density": 84,
  "hazards": {
   "deprem": 70,
   "sel": 54,
   "heyelan": 38,
   "yangin": 86,
   "kuraklik": 66,
   "firtina": 44
  },
  "hazardAvg": 59.7,
  "resilience": {
   "infra": 64,
   "building": 58,
   "health": 64,
   "transport": 60,
   "environment": 58,
   "governance": 60,
   "awareness": 58
  },
  "score": 60.7,
  "level": "İyi",
  "indicators": {
   "assembly": 65,
   "utilities": 61,
   "communication": 62,
   "emergencyAccess": 62
  },
  "topRisks": [
   "yangin",
   "deprem",
   "kuraklik"
  ],
  "geoNote": "Ege'nin güneyinde, dağlık ve ormanlık kıyılar; turizm yerleşimleri ile yangın riski iç içe."
 },
 {
  "id": "mus",
  "name": "Muş",
  "geo": "Muş",
  "plate": 49,
  "region": "Doğu Anadolu",
  "population": 399000,
  "area": 8196,
  "density": 49,
  "hazards": {
   "deprem": 74,
   "sel": 42,
   "heyelan": 52,
   "yangin": 16,
   "kuraklik": 40,
   "firtina": 32
  },
  "hazardAvg": 42.7,
  "resilience": {
   "infra": 48,
   "building": 37,
   "health": 57,
   "transport": 45,
   "environment": 49,
   "governance": 53,
   "awareness": 38
  },
  "score": 46.7,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 52,
   "communication": 51,
   "emergencyAccess": 51
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "nevsehir",
  "name": "Nevşehir",
  "geo": "Nevşehir",
  "plate": 50,
  "region": "İç Anadolu",
  "population": 315000,
  "area": 5467,
  "density": 58,
  "hazards": {
   "deprem": 32,
   "sel": 30,
   "heyelan": 16,
   "yangin": 30,
   "kuraklik": 68,
   "firtina": 42
  },
  "hazardAvg": 36.3,
  "resilience": {
   "infra": 55,
   "building": 51,
   "health": 58,
   "transport": 54,
   "environment": 48,
   "governance": 58,
   "awareness": 47
  },
  "score": 53.4,
  "level": "Orta",
  "indicators": {
   "assembly": 59,
   "utilities": 52,
   "communication": 55,
   "emergencyAccess": 57
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "deprem"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "nigde",
  "name": "Niğde",
  "geo": "Niğde",
  "plate": 51,
  "region": "İç Anadolu",
  "population": 372000,
  "area": 7312,
  "density": 51,
  "hazards": {
   "deprem": 34,
   "sel": 30,
   "heyelan": 18,
   "yangin": 34,
   "kuraklik": 76,
   "firtina": 40
  },
  "hazardAvg": 38.7,
  "resilience": {
   "infra": 55,
   "building": 53,
   "health": 57,
   "transport": 51,
   "environment": 50,
   "governance": 54,
   "awareness": 45
  },
  "score": 53.0,
  "level": "Orta",
  "indicators": {
   "assembly": 58,
   "utilities": 54,
   "communication": 54,
   "emergencyAccess": 56
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "deprem"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "ordu",
  "name": "Ordu",
  "geo": "Ordu",
  "plate": 52,
  "region": "Karadeniz",
  "population": 763000,
  "area": 5952,
  "density": 128,
  "hazards": {
   "deprem": 34,
   "sel": 78,
   "heyelan": 70,
   "yangin": 24,
   "kuraklik": 28,
   "firtina": 56
  },
  "hazardAvg": 48.3,
  "resilience": {
   "infra": 58,
   "building": 48,
   "health": 58,
   "transport": 50,
   "environment": 56,
   "governance": 52,
   "awareness": 48
  },
  "score": 53.4,
  "level": "Orta",
  "indicators": {
   "assembly": 58,
   "utilities": 54,
   "communication": 55,
   "emergencyAccess": 52
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "rize",
  "name": "Rize",
  "geo": "Rize",
  "plate": 53,
  "region": "Karadeniz",
  "population": 348000,
  "area": 3922,
  "density": 89,
  "hazards": {
   "deprem": 40,
   "sel": 92,
   "heyelan": 90,
   "yangin": 22,
   "kuraklik": 22,
   "firtina": 62
  },
  "hazardAvg": 54.7,
  "resilience": {
   "infra": 56,
   "building": 48,
   "health": 58,
   "transport": 50,
   "environment": 58,
   "governance": 52,
   "awareness": 50
  },
  "score": 53.3,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 57,
   "communication": 54,
   "emergencyAccess": 55
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Doğu Karadeniz'de, çok eğimli yamaçlar ve yüksek yağış; dere yatakları boyunca dizilmiş yerleşimler."
 },
 {
  "id": "sakarya",
  "name": "Sakarya",
  "geo": "Sakarya",
  "plate": 54,
  "region": "Marmara",
  "population": 1098000,
  "area": 4824,
  "density": 228,
  "hazards": {
   "deprem": 88,
   "sel": 52,
   "heyelan": 34,
   "yangin": 42,
   "kuraklik": 50,
   "firtina": 52
  },
  "hazardAvg": 53.0,
  "resilience": {
   "infra": 62,
   "building": 52,
   "health": 62,
   "transport": 58,
   "environment": 54,
   "governance": 58,
   "awareness": 52
  },
  "score": 57.4,
  "level": "Orta",
  "indicators": {
   "assembly": 62,
   "utilities": 61,
   "communication": 59,
   "emergencyAccess": 61
  },
  "topRisks": [
   "deprem",
   "sel",
   "firtina"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "samsun",
  "name": "Samsun",
  "geo": "Samsun",
  "plate": 55,
  "region": "Karadeniz",
  "population": 1380000,
  "area": 9725,
  "density": 142,
  "hazards": {
   "deprem": 34,
   "sel": 70,
   "heyelan": 48,
   "yangin": 28,
   "kuraklik": 32,
   "firtina": 56
  },
  "hazardAvg": 44.7,
  "resilience": {
   "infra": 66,
   "building": 56,
   "health": 68,
   "transport": 62,
   "environment": 58,
   "governance": 60,
   "awareness": 56
  },
  "score": 61.6,
  "level": "İyi",
  "indicators": {
   "assembly": 66,
   "utilities": 64,
   "communication": 63,
   "emergencyAccess": 64
  },
  "topRisks": [
   "sel",
   "firtina",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "siirt",
  "name": "Siirt",
  "geo": "Siirt",
  "plate": 56,
  "region": "Güneydoğu Anadolu",
  "population": 334000,
  "area": 5704,
  "density": 59,
  "hazards": {
   "deprem": 50,
   "sel": 34,
   "heyelan": 26,
   "yangin": 54,
   "kuraklik": 68,
   "firtina": 30
  },
  "hazardAvg": 43.7,
  "resilience": {
   "infra": 53,
   "building": 42,
   "health": 52,
   "transport": 46,
   "environment": 46,
   "governance": 50,
   "awareness": 43
  },
  "score": 47.9,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 50,
   "communication": 53,
   "emergencyAccess": 49
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "sinop",
  "name": "Sinop",
  "geo": "Sinop",
  "plate": 57,
  "region": "Karadeniz",
  "population": 219000,
  "area": 5731,
  "density": 38,
  "hazards": {
   "deprem": 36,
   "sel": 68,
   "heyelan": 44,
   "yangin": 30,
   "kuraklik": 32,
   "firtina": 58
  },
  "hazardAvg": 44.7,
  "resilience": {
   "infra": 53,
   "building": 44,
   "health": 56,
   "transport": 50,
   "environment": 52,
   "governance": 50,
   "awareness": 41
  },
  "score": 50.0,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 53,
   "communication": 51,
   "emergencyAccess": 53
  },
  "topRisks": [
   "sel",
   "firtina",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "sivas",
  "name": "Sivas",
  "geo": "Sivas",
  "plate": 58,
  "region": "İç Anadolu",
  "population": 650000,
  "area": 28488,
  "density": 23,
  "hazards": {
   "deprem": 50,
   "sel": 38,
   "heyelan": 22,
   "yangin": 32,
   "kuraklik": 60,
   "firtina": 44
  },
  "hazardAvg": 41.0,
  "resilience": {
   "infra": 58,
   "building": 52,
   "health": 60,
   "transport": 56,
   "environment": 52,
   "governance": 56,
   "awareness": 50
  },
  "score": 55.4,
  "level": "Orta",
  "indicators": {
   "assembly": 56,
   "utilities": 53,
   "communication": 57,
   "emergencyAccess": 58
  },
  "topRisks": [
   "kuraklik",
   "deprem",
   "firtina"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "tekirdag",
  "name": "Tekirdağ",
  "geo": "Tekirdağ",
  "plate": 59,
  "region": "Marmara",
  "population": 1167000,
  "area": 6313,
  "density": 185,
  "hazards": {
   "deprem": 70,
   "sel": 44,
   "heyelan": 22,
   "yangin": 50,
   "kuraklik": 54,
   "firtina": 56
  },
  "hazardAvg": 49.3,
  "resilience": {
   "infra": 64,
   "building": 52,
   "health": 64,
   "transport": 60,
   "environment": 54,
   "governance": 58,
   "awareness": 52
  },
  "score": 58.5,
  "level": "Orta",
  "indicators": {
   "assembly": 63,
   "utilities": 62,
   "communication": 62,
   "emergencyAccess": 60
  },
  "topRisks": [
   "deprem",
   "firtina",
   "kuraklik"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "tokat",
  "name": "Tokat",
  "geo": "Tokat",
  "plate": 60,
  "region": "Karadeniz",
  "population": 599000,
  "area": 9958,
  "density": 60,
  "hazards": {
   "deprem": 44,
   "sel": 66,
   "heyelan": 52,
   "yangin": 30,
   "kuraklik": 36,
   "firtina": 46
  },
  "hazardAvg": 45.7,
  "resilience": {
   "infra": 54,
   "building": 42,
   "health": 59,
   "transport": 52,
   "environment": 52,
   "governance": 55,
   "awareness": 43
  },
  "score": 51.2,
  "level": "Orta",
  "indicators": {
   "assembly": 56,
   "utilities": 55,
   "communication": 57,
   "emergencyAccess": 53
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "trabzon",
  "name": "Trabzon",
  "geo": "Trabzon",
  "plate": 61,
  "region": "Karadeniz",
  "population": 818000,
  "area": 4664,
  "density": 175,
  "hazards": {
   "deprem": 38,
   "sel": 82,
   "heyelan": 78,
   "yangin": 20,
   "kuraklik": 24,
   "firtina": 58
  },
  "hazardAvg": 50.0,
  "resilience": {
   "infra": 62,
   "building": 52,
   "health": 64,
   "transport": 56,
   "environment": 58,
   "governance": 56,
   "awareness": 52
  },
  "score": 57.8,
  "level": "Orta",
  "indicators": {
   "assembly": 61,
   "utilities": 57,
   "communication": 57,
   "emergencyAccess": 60
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "tunceli",
  "name": "Tunceli",
  "geo": "Tunceli",
  "plate": 62,
  "region": "Doğu Anadolu",
  "population": 89000,
  "area": 7582,
  "density": 12,
  "hazards": {
   "deprem": 72,
   "sel": 46,
   "heyelan": 60,
   "yangin": 16,
   "kuraklik": 38,
   "firtina": 32
  },
  "hazardAvg": 44.0,
  "resilience": {
   "infra": 49,
   "building": 36,
   "health": 52,
   "transport": 49,
   "environment": 52,
   "governance": 51,
   "awareness": 41
  },
  "score": 46.9,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 50,
   "communication": 50,
   "emergencyAccess": 51
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "sanliurfa",
  "name": "Şanlıurfa",
  "geo": "Şanlıurfa",
  "plate": 63,
  "region": "Güneydoğu Anadolu",
  "population": 2213000,
  "area": 19242,
  "density": 115,
  "hazards": {
   "deprem": 38,
   "sel": 32,
   "heyelan": 10,
   "yangin": 64,
   "kuraklik": 84,
   "firtina": 32
  },
  "hazardAvg": 43.3,
  "resilience": {
   "infra": 55,
   "building": 48,
   "health": 58,
   "transport": 52,
   "environment": 44,
   "governance": 52,
   "awareness": 44
  },
  "score": 51.3,
  "level": "Orta",
  "indicators": {
   "assembly": 58,
   "utilities": 51,
   "communication": 54,
   "emergencyAccess": 54
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "usak",
  "name": "Uşak",
  "geo": "Uşak",
  "plate": 64,
  "region": "Ege",
  "population": 377000,
  "area": 5341,
  "density": 71,
  "hazards": {
   "deprem": 48,
   "sel": 34,
   "heyelan": 22,
   "yangin": 52,
   "kuraklik": 62,
   "firtina": 34
  },
  "hazardAvg": 42.0,
  "resilience": {
   "infra": 61,
   "building": 48,
   "health": 61,
   "transport": 57,
   "environment": 51,
   "governance": 59,
   "awareness": 48
  },
  "score": 55.6,
  "level": "Orta",
  "indicators": {
   "assembly": 58,
   "utilities": 57,
   "communication": 58,
   "emergencyAccess": 60
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Dağların denize dik uzanması, aktif grabenler, kıyı yerleşimleri ve Akdeniz iklimi; deprem, yangın ve kuraklık iç içe."
 },
 {
  "id": "van",
  "name": "Van",
  "geo": "Van",
  "plate": 65,
  "region": "Doğu Anadolu",
  "population": 1127000,
  "area": 20921,
  "density": 54,
  "hazards": {
   "deprem": 78,
   "sel": 38,
   "heyelan": 52,
   "yangin": 18,
   "kuraklik": 42,
   "firtina": 32
  },
  "hazardAvg": 43.3,
  "resilience": {
   "infra": 52,
   "building": 46,
   "health": 56,
   "transport": 48,
   "environment": 46,
   "governance": 48,
   "awareness": 42
  },
  "score": 49.1,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 50,
   "communication": 49,
   "emergencyAccess": 53
  },
  "topRisks": [
   "deprem",
   "heyelan",
   "kuraklik"
  ],
  "geoNote": "Doğu Anadolu'da, Van Gölü havzasında; yüksek rakım, aktif faylar ve sert kış koşulları."
 },
 {
  "id": "yozgat",
  "name": "Yozgat",
  "geo": "Yozgat",
  "plate": 66,
  "region": "İç Anadolu",
  "population": 419000,
  "area": 13690,
  "density": 31,
  "hazards": {
   "deprem": 32,
   "sel": 34,
   "heyelan": 16,
   "yangin": 34,
   "kuraklik": 74,
   "firtina": 42
  },
  "hazardAvg": 38.7,
  "resilience": {
   "infra": 62,
   "building": 49,
   "health": 60,
   "transport": 57,
   "environment": 51,
   "governance": 53,
   "awareness": 47
  },
  "score": 55.2,
  "level": "Orta",
  "indicators": {
   "assembly": 60,
   "utilities": 59,
   "communication": 56,
   "emergencyAccess": 56
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "sel"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "zonguldak",
  "name": "Zonguldak",
  "geo": "Zonguldak",
  "plate": 67,
  "region": "Karadeniz",
  "population": 588000,
  "area": 3312,
  "density": 178,
  "hazards": {
   "deprem": 46,
   "sel": 72,
   "heyelan": 50,
   "yangin": 32,
   "kuraklik": 30,
   "firtina": 52
  },
  "hazardAvg": 47.0,
  "resilience": {
   "infra": 53,
   "building": 45,
   "health": 57,
   "transport": 51,
   "environment": 51,
   "governance": 54,
   "awareness": 45
  },
  "score": 51.0,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 54,
   "communication": 55,
   "emergencyAccess": 55
  },
  "topRisks": [
   "sel",
   "firtina",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "aksaray",
  "name": "Aksaray",
  "geo": "Aksaray",
  "plate": 68,
  "region": "İç Anadolu",
  "population": 434000,
  "area": 7659,
  "density": 57,
  "hazards": {
   "deprem": 30,
   "sel": 32,
   "heyelan": 12,
   "yangin": 32,
   "kuraklik": 74,
   "firtina": 42
  },
  "hazardAvg": 37.0,
  "resilience": {
   "infra": 59,
   "building": 49,
   "health": 61,
   "transport": 57,
   "environment": 47,
   "governance": 56,
   "awareness": 46
  },
  "score": 54.4,
  "level": "Orta",
  "indicators": {
   "assembly": 59,
   "utilities": 52,
   "communication": 58,
   "emergencyAccess": 56
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "sel"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "bayburt",
  "name": "Bayburt",
  "geo": "Bayburt",
  "plate": 69,
  "region": "Karadeniz",
  "population": 86000,
  "area": 3679,
  "density": 23,
  "hazards": {
   "deprem": 46,
   "sel": 48,
   "heyelan": 46,
   "yangin": 22,
   "kuraklik": 38,
   "firtina": 38
  },
  "hazardAvg": 39.7,
  "resilience": {
   "infra": 55,
   "building": 42,
   "health": 55,
   "transport": 46,
   "environment": 52,
   "governance": 52,
   "awareness": 42
  },
  "score": 49.6,
  "level": "Orta",
  "indicators": {
   "assembly": 56,
   "utilities": 54,
   "communication": 52,
   "emergencyAccess": 51
  },
  "topRisks": [
   "sel",
   "deprem",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "karaman",
  "name": "Karaman",
  "geo": "Karaman",
  "plate": 70,
  "region": "İç Anadolu",
  "population": 259000,
  "area": 8851,
  "density": 29,
  "hazards": {
   "deprem": 26,
   "sel": 28,
   "heyelan": 14,
   "yangin": 36,
   "kuraklik": 86,
   "firtina": 42
  },
  "hazardAvg": 38.7,
  "resilience": {
   "infra": 57,
   "building": 50,
   "health": 57,
   "transport": 51,
   "environment": 49,
   "governance": 54,
   "awareness": 48
  },
  "score": 52.9,
  "level": "Orta",
  "indicators": {
   "assembly": 55,
   "utilities": 53,
   "communication": 55,
   "emergencyAccess": 53
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "yangin"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "kirikkale",
  "name": "Kırıkkale",
  "geo": "Kırıkkale",
  "plate": 71,
  "region": "İç Anadolu",
  "population": 277000,
  "area": 4589,
  "density": 60,
  "hazards": {
   "deprem": 36,
   "sel": 32,
   "heyelan": 14,
   "yangin": 36,
   "kuraklik": 70,
   "firtina": 44
  },
  "hazardAvg": 38.7,
  "resilience": {
   "infra": 57,
   "building": 52,
   "health": 59,
   "transport": 51,
   "environment": 47,
   "governance": 53,
   "awareness": 44
  },
  "score": 53.0,
  "level": "Orta",
  "indicators": {
   "assembly": 56,
   "utilities": 56,
   "communication": 58,
   "emergencyAccess": 53
  },
  "topRisks": [
   "kuraklik",
   "firtina",
   "deprem"
  ],
  "geoNote": "Kapalı havzalar, step iklimi ve düşük yağış; kuraklık ile su kaynakları baskısı öne çıkar."
 },
 {
  "id": "batman",
  "name": "Batman",
  "geo": "Batman",
  "plate": 72,
  "region": "Güneydoğu Anadolu",
  "population": 647000,
  "area": 4477,
  "density": 145,
  "hazards": {
   "deprem": 46,
   "sel": 34,
   "heyelan": 18,
   "yangin": 58,
   "kuraklik": 72,
   "firtina": 32
  },
  "hazardAvg": 43.3,
  "resilience": {
   "infra": 55,
   "building": 43,
   "health": 57,
   "transport": 53,
   "environment": 49,
   "governance": 49,
   "awareness": 43
  },
  "score": 50.5,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 54,
   "communication": 53,
   "emergencyAccess": 54
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "sirnak",
  "name": "Şırnak",
  "geo": "Şırnak",
  "plate": 73,
  "region": "Güneydoğu Anadolu",
  "population": 570000,
  "area": 7095,
  "density": 80,
  "hazards": {
   "deprem": 46,
   "sel": 34,
   "heyelan": 30,
   "yangin": 58,
   "kuraklik": 64,
   "firtina": 32
  },
  "hazardAvg": 44.0,
  "resilience": {
   "infra": 53,
   "building": 40,
   "health": 52,
   "transport": 53,
   "environment": 48,
   "governance": 50,
   "awareness": 43
  },
  "score": 48.7,
  "level": "Orta",
  "indicators": {
   "assembly": 51,
   "utilities": 52,
   "communication": 51,
   "emergencyAccess": 54
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "bartin",
  "name": "Bartın",
  "geo": "Bartın",
  "plate": 74,
  "region": "Karadeniz",
  "population": 204000,
  "area": 2080,
  "density": 98,
  "hazards": {
   "deprem": 42,
   "sel": 80,
   "heyelan": 54,
   "yangin": 34,
   "kuraklik": 30,
   "firtina": 52
  },
  "hazardAvg": 48.7,
  "resilience": {
   "infra": 54,
   "building": 43,
   "health": 53,
   "transport": 46,
   "environment": 52,
   "governance": 53,
   "awareness": 41
  },
  "score": 49.3,
  "level": "Orta",
  "indicators": {
   "assembly": 55,
   "utilities": 54,
   "communication": 52,
   "emergencyAccess": 49
  },
  "topRisks": [
   "sel",
   "heyelan",
   "firtina"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "ardahan",
  "name": "Ardahan",
  "geo": "Ardahan",
  "plate": 75,
  "region": "Doğu Anadolu",
  "population": 92000,
  "area": 4939,
  "density": 19,
  "hazards": {
   "deprem": 52,
   "sel": 46,
   "heyelan": 36,
   "yangin": 18,
   "kuraklik": 44,
   "firtina": 32
  },
  "hazardAvg": 38.0,
  "resilience": {
   "infra": 52,
   "building": 41,
   "health": 56,
   "transport": 48,
   "environment": 49,
   "governance": 51,
   "awareness": 41
  },
  "score": 48.7,
  "level": "Orta",
  "indicators": {
   "assembly": 53,
   "utilities": 52,
   "communication": 53,
   "emergencyAccess": 50
  },
  "topRisks": [
   "deprem",
   "sel",
   "kuraklik"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "igdir",
  "name": "Iğdır",
  "geo": "Iğdır",
  "plate": 76,
  "region": "Doğu Anadolu",
  "population": 203000,
  "area": 3539,
  "density": 57,
  "hazards": {
   "deprem": 66,
   "sel": 42,
   "heyelan": 30,
   "yangin": 20,
   "kuraklik": 58,
   "firtina": 34
  },
  "hazardAvg": 41.7,
  "resilience": {
   "infra": 50,
   "building": 45,
   "health": 51,
   "transport": 48,
   "environment": 52,
   "governance": 52,
   "awareness": 42
  },
  "score": 48.7,
  "level": "Orta",
  "indicators": {
   "assembly": 50,
   "utilities": 49,
   "communication": 54,
   "emergencyAccess": 50
  },
  "topRisks": [
   "deprem",
   "kuraklik",
   "sel"
  ],
  "geoNote": "Yüksek platolar, aktif faylar ve sert kışlar; deprem, heyelan ve çığ ile iç içe bir tehlike profili."
 },
 {
  "id": "yalova",
  "name": "Yalova",
  "geo": "Yalova",
  "plate": 77,
  "region": "Marmara",
  "population": 304000,
  "area": 839,
  "density": 362,
  "hazards": {
   "deprem": 84,
   "sel": 50,
   "heyelan": 30,
   "yangin": 44,
   "kuraklik": 52,
   "firtina": 54
  },
  "hazardAvg": 52.3,
  "resilience": {
   "infra": 63,
   "building": 48,
   "health": 62,
   "transport": 56,
   "environment": 55,
   "governance": 57,
   "awareness": 49
  },
  "score": 56.4,
  "level": "Orta",
  "indicators": {
   "assembly": 62,
   "utilities": 61,
   "communication": 61,
   "emergencyAccess": 56
  },
  "topRisks": [
   "deprem",
   "firtina",
   "kuraklik"
  ],
  "geoNote": "Yoğun sanayi ve nüfus; Kuzey Anadolu Fayı'nın batı kesimi, geniş alüvyal ovalar ve kıyı taşkınları belirleyici."
 },
 {
  "id": "karabuk",
  "name": "Karabük",
  "geo": "Karabük",
  "plate": 78,
  "region": "Karadeniz",
  "population": 248000,
  "area": 4145,
  "density": 60,
  "hazards": {
   "deprem": 48,
   "sel": 64,
   "heyelan": 56,
   "yangin": 34,
   "kuraklik": 34,
   "firtina": 48
  },
  "hazardAvg": 47.3,
  "resilience": {
   "infra": 54,
   "building": 47,
   "health": 56,
   "transport": 49,
   "environment": 50,
   "governance": 50,
   "awareness": 41
  },
  "score": 50.5,
  "level": "Orta",
  "indicators": {
   "assembly": 54,
   "utilities": 51,
   "communication": 53,
   "emergencyAccess": 50
  },
  "topRisks": [
   "sel",
   "heyelan",
   "deprem"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 },
 {
  "id": "kilis",
  "name": "Kilis",
  "geo": "Kilis",
  "plate": 79,
  "region": "Güneydoğu Anadolu",
  "population": 155000,
  "area": 1521,
  "density": 102,
  "hazards": {
   "deprem": 62,
   "sel": 34,
   "heyelan": 16,
   "yangin": 64,
   "kuraklik": 72,
   "firtina": 32
  },
  "hazardAvg": 46.7,
  "resilience": {
   "infra": 50,
   "building": 39,
   "health": 52,
   "transport": 46,
   "environment": 46,
   "governance": 50,
   "awareness": 40
  },
  "score": 46.4,
  "level": "Orta",
  "indicators": {
   "assembly": 51,
   "utilities": 50,
   "communication": 52,
   "emergencyAccess": 47
  },
  "topRisks": [
   "kuraklik",
   "yangin",
   "deprem"
  ],
  "geoNote": "Sıcak-kurak iklim, platolar ve sınır fayları; kuraklık, sıcak hava dalgaları ve deprem öne çıkar."
 },
 {
  "id": "osmaniye",
  "name": "Osmaniye",
  "geo": "Osmaniye",
  "plate": 80,
  "region": "Akdeniz",
  "population": 559000,
  "area": 3209,
  "density": 174,
  "hazards": {
   "deprem": 76,
   "sel": 52,
   "heyelan": 36,
   "yangin": 62,
   "kuraklik": 58,
   "firtina": 40
  },
  "hazardAvg": 54.0,
  "resilience": {
   "infra": 56,
   "building": 40,
   "health": 57,
   "transport": 54,
   "environment": 54,
   "governance": 56,
   "awareness": 48
  },
  "score": 51.9,
  "level": "Orta",
  "indicators": {
   "assembly": 55,
   "utilities": 53,
   "communication": 55,
   "emergencyAccess": 54
  },
  "topRisks": [
   "deprem",
   "yangin",
   "kuraklik"
  ],
  "geoNote": "Toroslar, geniş kıyı ovaları ve kurak yazlar; sel, orman yangını ve kuraklık aynı coğrafyada birleşir."
 },
 {
  "id": "duzce",
  "name": "Düzce",
  "geo": "Düzce",
  "plate": 81,
  "region": "Karadeniz",
  "population": 409000,
  "area": 2593,
  "density": 158,
  "hazards": {
   "deprem": 86,
   "sel": 64,
   "heyelan": 56,
   "yangin": 36,
   "kuraklik": 46,
   "firtina": 48
  },
  "hazardAvg": 56.0,
  "resilience": {
   "infra": 58,
   "building": 46,
   "health": 58,
   "transport": 54,
   "environment": 52,
   "governance": 54,
   "awareness": 48
  },
  "score": 53.3,
  "level": "Orta",
  "indicators": {
   "assembly": 57,
   "utilities": 56,
   "communication": 54,
   "emergencyAccess": 57
  },
  "topRisks": [
   "deprem",
   "sel",
   "heyelan"
  ],
  "geoNote": "Dik yamaçlar, yoğun yağış ve dere yataklarına kurulu yerleşimler; sel, taşkın ve heyelan riski yüksek."
 }
];
