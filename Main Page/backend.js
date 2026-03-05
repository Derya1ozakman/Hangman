const bitkiler = [
    "ELMA", "ARMUT", "PATATES", "KİRAZ", "DOMATES", "BROKOLİ", "NANE", "MENEKŞE", "KARAHİNDİBA",
    "LAHANA", "LALE", "SOĞAN", "MAYDANOZ", "PIRASA", "GREYFURT", "ÜZÜM", "FESLEĞEN", "MISIR",
    "SARIMSAK", "ŞEFTALİ", "ERİK", "KARPUZ", "CEVİZ", "EBEGÜMECİ", "KEREVİZ", "ZENCEFİL",
    "ZERDEÇAL", "KARANFİL", "AYÇİÇEĞİ", "SÖĞÜT", "FINDIK", "PAPATYA", "SARDUNYA", "ORTANCA",
    "TARÇIN", "BİBERİYE", "AHUDUDU", "BÖĞÜRTLEN", "KARADUT", "KAVUN", "KARNABAHAR", "PORTAKAL",
    "MANDALİNA", "AVOKADO", "ANANAS", "KARABİBER", "BİBER", "SALATALIK", "FASULYE", "HAVUÇ",
    "BEZELYE", "ÇINAR", "ISPANAK", "KESTANE", "NOHUT", "BUĞDAY", "MERCİMEK", "PİRİNÇ", "BULGUR"
];

const hayvanlar = [
    "KÖPEK", "SIRTLAN", "ÇİTA", "BUKALEMUN", "TAVUK", "HOROZ", "ÇEKİRGE", "DEVE", "DENİZATI", "FARE",
    "FLAMİNGO", "GORİL", "HAMSTER", "ISTAKOZ", "İPEKBÖCEĞİ", "KANGURU", "ORNİTORENK", "ORANGUTAN",
    "ÖRÜMCEK", "ÖRDEK", "PUMA", "RAKUN", "ŞEMPANZE", "ZEBRA", "KOYUN", "İGUANA", "JAGUAR",
    "KEDİ", "BOĞA", "KURT", "İNEK", "HİPOPOTAM", "CEYLAN", "GEYİK", "SAKSAĞAN", "SERÇE", "GÜVERCİN",
    "PAPAĞAN", "TİLKİ", "LEOPAR", "KAPLAN", "ASLAN", "KANARYA", "KARTAL", "ŞAHİN", "BALİNA", "TİMSAH",
    "YILAN", "DENİZYILDIZI", "KAPLUMBAĞA", "KURBAĞA", "PENGUEN", "MİRKET", "SİNCAP", "KUNDUZ",
    "DENİZASLANI", "YUNUS", "HAMSI", "ÇUPRA", "SAZAN", "KARINCA", "SALYANGOZ", "ZÜRAFA", "MAYMUN", "PANDA",
    "KOALA", "SİNEK", "EŞEK", "ÖKÜZ", "BEYGİR", "KOKARCA", "SÜNGER"
];

const ulkeler = [
    "TÜRKİYE", "AMERİKA", "KAZAKİSTAN", "ERMENİSTAN", "AFGANİSTAN", "SLOVAKYA", "FRANSA", "ALMANYA",
    "MAKEDONYA", "İSVİÇRE", "İTALYA", "KANADA", "KATAR", "KENYA", "KIRGIZİSTAN", "KUVEYT", "LETONYA",
    "ARJANTİN", "GÜRCİSTAN", "HOLLANDA", "IRAK", "İRAN", "İSPANYA", "HIRVATİSTAN", "RUSYA",
    "AZERBAYCAN", "JAPONYA", "HİNDİSTAN", "BANGLADEŞ", "BELÇİKA", "BOSNA", "CEZAYİR", "ÇEKYA",
    "DOMİNİK", "DANİMARKA", "ENDONEZYA", "ETİYOPYA", "FİLİPİNLER", "FİLİSTİN", "FİNLANDİYA",
    "LİBYA", "BULGARİSTAN", "YUNANİSTAN", "MACARİSTAN", "MALEZYA", "MISIR", "MOĞOLİSTAN", "MOLDOVA",
    "NEPAL", "NİJERYA", "NORVEÇ", "ÖZBEKİSTAN", "PAKİSTAN", "POLONYA", "PERU", "PORTEKİZ",
    "ROMANYA", "SENEGAL", "SIRBİSTAN", "SİNGAPUR", "ŞİLİ", "SOMALİ", "SURİYE", "TAYLAND",
    "TUNUS", "TÜRKMENİSTAN", "UKRAYNA", "ÜRDÜN", "VENEZUELA", "VİETNAM"
];

const meslekler = [
    "ÖĞRETMEN", "DOKTOR", "MÜHENDİS", "RADYOTERAPİST", "KUYUMCU", "POLİS", "HEMŞİRE", "ASKER",
    "PİLOT", "ZABITA", "ODYOLOG", "ŞOFÖR", "AŞÇI", "SEKRETER", "PSİKOLOG", "HOSTES", "ÖĞRENCİ",
    "MEMUR", "TERZİ", "ECZACI", "DİŞÇİ", "YAZILIMCI", "YOUTUBER", "SPİKER", "ŞAİR", "YAZAR",
    "ŞARKICI", "MENAJER", "OYUNCU", "MARANGOZ", "KASAP", "MANAV", "ÇEVİRMEN", "BAKKAL",
    "FIRINCI", "SİMİTÇİ", "ÇİLİNGİR", "ANTRENÖR", "SPORCU", "ARKEOLOG", "FOTOĞRAFÇI", "FALCI",
    "ASTRONOT", "AVUKAT", "SAVCI", "HAKİM", "KANTİNCİ", "BAHÇIVAN", "BALIKÇI", "BANKACI",
    "MUHASEBECİ", "BERBER", "KUAFÖR", "BİYOLOG", "OPTİSYEN", "MODACI", "MODEL", "ÇİFTÇİ",
    "DANSÇI", "DALGIÇ", "İTFAİYECİ", "DİPLOMAT", "DİYETİSYEN", "SİYASETÇİ", "EDİTÖR",
    "EMLAKÇI", "MÜTEAHHİT", "FİZYOTERAPİST"
];

const evEsyasi = [
    "DOLAP", "BUZDOLABI", "TENCERE",
];
function plants() {
        const randomPlant = bitkiler[Math.floor(Math.random() * bitkiler.length)];
        localStorage.setItem("word", randomPlant);
        window.location.href = "game.html";
        console.log(localStorage.getItem("word"));
}


function animals() {
    const randomAnimal = hayvanlar[Math.floor(Math.random() * hayvanlar.length)];
    localStorage.setItem("word", randomAnimal);
    window.location.href = "game.html";
    console.log(localStorage.getItem("word"));
}

function countries() {
    const randomCountry = ulkeler[Math.floor(Math.random() * ulkeler.length)];
    localStorage.setItem("word", randomCountry);
    window.location.href = "game.html";
    console.log(localStorage.getItem("word"));

}

function jobs() {
    const randomJob = meslekler[Math.floor(Math.random() * meslekler.length)];
    localStorage.setItem("word", randomJob);
    window.location.href = "game.html";
    console.log(localStorage.getItem("word"));
}

function homeContents() {
    const randomContent = evEsyasi[Math.floor(Math.random() * evEsyasi.length)];
    localStorage.setItem("word", randomContent);
    window.location.href = "game.html";
    console.log(localStorage.getItem("word"));
}
