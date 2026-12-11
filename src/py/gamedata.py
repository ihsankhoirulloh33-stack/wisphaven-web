# WispHaven game data. Built from wisphaven-final.txt only.

RARITY_LABEL = {
    "common": "⚪ Common",
    "uncommon": "🟢 Uncommon",
    "rare": "🔵 Rare",
    "epic": "🟣 Epic",
    "legendary": "🟡 Legendary",
    "excl": "💞 Eksklusif",
}
RARITY_UP = {"common": "rare", "rare": "epic", "epic": "legendary"}
BASE_STATS = {"common": (30, 6), "rare": (40, 8), "epic": (55, 11), "legendary": (75, 15)}
SELL_BASE = {"common": 100, "rare": 300, "epic": 800, "legendary": 2000}
CATCH_BASE = {"common": 0.55, "rare": 0.35, "epic": 0.18, "legendary": 0.08}
EQUIP_MULT = {"common": 1, "uncommon": 2, "rare": 3, "epic": 5, "legendary": 8, "excl": 1}
EQUIP_PRICE = {"common": 300, "uncommon": 600, "rare": 1200}

# dex: (name, emoji, element, rarity)
SPECIES = {
    1: ("Flintquill", "🦔", "ember", "common"), 2: ("Kindlet", "🐿️", "ember", "common"),
    3: ("Coalbeet", "🪲", "ember", "common"), 4: ("Ashpup", "🐺", "ember", "rare"),
    5: ("Cinderwyrm", "🐉", "ember", "epic"), 6: ("Flarepelt", "🐯", "ember", "epic"),
    7: ("Magmaw", "🦖", "ember", "epic"), 8: ("Solmane", "🦁", "ember", "legendary"),
    9: ("Pondling", "🐸", "tide", "common"), 10: ("Dewshell", "🐌", "tide", "common"),
    11: ("Quackle", "🦆", "tide", "common"), 12: ("Rosewing", "🦩", "tide", "common"),
    13: ("Jetfin", "🐬", "tide", "common"), 14: ("Pinchet", "🦐", "tide", "common"),
    15: ("Shellward", "🐢", "tide", "rare"), 16: ("Razorfin", "🦈", "tide", "rare"),
    17: ("Inkwell", "🐙", "tide", "rare"), 18: ("Claspell", "🦀", "tide", "rare"),
    19: ("Marshjaw", "🐊", "tide", "rare"), 20: ("Steamkit", "♨️", "tide", "epic"),
    21: ("Abyssong", "🐋", "tide", "legendary"),
    22: ("Fledge", "🐥", "bloom", "common"), 23: ("Whiskit", "🐱", "bloom", "common"),
    24: ("Vinekin", "🐵", "bloom", "common"), 25: ("Nibblet", "🐭", "bloom", "common"),
    26: ("Hoplet", "🐰", "bloom", "common"), 27: ("Crumbit", "🐜", "bloom", "common"),
    28: ("Fluttle", "🦋", "bloom", "common"), 29: ("Buzzle", "🐝", "bloom", "common"),
    30: ("Inchling", "🐛", "bloom", "common"), 31: ("Hornbit", "🐐", "bloom", "common"),
    32: ("Cloverhoof", "🐄", "bloom", "common"), 33: ("Fernox", "🦊", "bloom", "rare"),
    34: ("Brindle", "🦡", "bloom", "rare"), 35: ("Bramble", "🐻", "bloom", "rare"),
    36: ("Shoot", "🐼", "bloom", "rare"), 37: ("Gumleaf", "🐨", "bloom", "rare"),
    38: ("Coilthorn", "🪱", "bloom", "rare"), 39: ("Mossback", "🦎", "bloom", "rare"),
    40: ("Mossgard", "🗿", "bloom", "epic"), 41: ("Mammoss", "🐘", "bloom", "epic"),
    42: ("Antlerith", "🦌", "bloom", "legendary"), 43: ("Jormuvine", "🐍", "bloom", "legendary"),
    44: ("Maskit", "🦝", "dusk", "rare"), 45: ("Gloomhoot", "🦉", "dusk", "rare"),
    46: ("Wraithel", "👻", "dusk", "epic"), 47: ("Umbrasting", "🦂", "dusk", "epic"),
    48: ("Penumbris", "🌗", "dusk", "legendary"),
    49: ("Voltwing", "🦅", "dawn", "epic"), 50: ("Prismcrest", "🦚", "dawn", "epic"),
    51: ("Aurorn", "🦄", "dawn", "legendary"), 52: ("Skyhalo", "🐲", "dawn", "legendary"),
}
BREEDING_ONLY = {20, 48}
STARTERS = {9: "pondling", 22: "fledge", 2: "kindlet"}

def sp_by_element(element, rarity=None):
    out = []
    for num, (n, e, el, r) in SPECIES.items():
        if el == element and num not in BREEDING_ONLY and (rarity is None or r == rarity):
            out.append(num)
    return out

def legendary_wild(element):
    return [n for n, (_, _, el, r) in SPECIES.items() if el == element and r == "legendary"]

# location key: (display, min_tamer_lv)
LOCATIONS = {
    "meadow": ("Meadow Path", 1), "ember": ("Ember Crater", 5),
    "forest": ("Whisper Forest", 5), "shore": ("Tide Shore", 5),
    "cave": ("Echo Cave", 8), "ridge": ("Dawn Ridge", 12),
    "ruins": ("Forgotten Ruins", 15),
}

# legendary encounters: species: (location, min_lv, period, chance)
LEG_WILD = {
    42: ("forest", 10, "night", 0.15), 43: ("cave", 15, "any", 0.03),
    8: ("ember", 10, "day", 0.05), 21: ("shore", 10, "night", 0.04),
    51: ("ridge", 10, "day", 0.08), 52: ("ridge", 10, "night", 0.04),
}

def location_table(key):
    # returns list of (rarity, weight, [species])
    if key == "meadow":
        return [("common", 90, [9, 11, 10, 22, 23, 25]), ("rare", 10, [33, 34])]
    if key == "ember":
        return [("common", 55, [1, 2, 3]), ("rare", 35, [4]), ("epic", 10, [5, 6, 7])]
    if key == "forest":
        return [("common", 55, sp_by_element("bloom", "common")),
                ("rare", 35, sp_by_element("bloom", "rare")),
                ("epic", 10, [40, 41])]
    if key == "shore":
        return [("common", 60, sp_by_element("tide", "common")),
                ("rare", 40, sp_by_element("tide", "rare"))]
    if key == "cave":
        return [("rare", 60, [44, 45, 4]), ("epic", 40, [46, 47, 5, 6, 7])]
    if key == "ridge":
        return [("epic", 100, [49, 50])]
    if key == "ruins":
        rares = [n for n, (_, _, _, r) in SPECIES.items() if r == "rare"]
        epics = [n for n, (_, _, _, r) in SPECIES.items() if r == "epic" and n not in BREEDING_ONLY]
        return [("rare", 60, rares), ("epic", 40, epics)]
    return []

# materials: key: (display, explore weight, npc buy price)
MATERIALS = {
    "kayu": ("Kayu", 30, 15), "herbal": ("Herbal", 25, 15),
    "bahanmentah": ("Wildhide", 25, 12), "batu": ("Batu", 12, 20),
    "essence": ("Essence", 8, 30),
}
PURE_OF = {"kayu": "purewood", "herbal": "pureherb", "bahanmentah": "pureraw",
           "batu": "purestone", "essence": "pureessence"}
PURE_NAMES = {"purewood": "Pure Wood", "pureherb": "Pure Herb", "pureraw": "Pure Hide",
              "purestone": "Pure Stone", "pureessence": "Pure Essence"}
BUNDLES = {"woodbundle": ("Wood Bundle", 90, "kayu", 5), "stonebundle": ("Stone Bundle", 120, "batu", 5),
           "herbbundle": ("Herb Bundle", 85, "herbal", 5), "essencepack": ("Essence Pack", 270, "essence", 3)}

ORBS = {
    "clayorb": ("Clay Orb", 60, 1.0, None), "silverorb": ("Silver Orb", 200, 1.5, None),
    "goldorb": ("Gold Orb", 700, 2.5, None),
    "emberorb": ("Ember Orb", 300, 2.0, "ember"), "tideorb": ("Tide Orb", 300, 2.0, "tide"),
    "bloomorb": ("Bloom Orb", 300, 2.0, "bloom"), "duskorb": ("Dusk Orb", 300, 2.0, "dusk"),
    "dawnorb": ("Dawn Orb", 300, 2.0, "dawn"),
}
# (display name, price, battle bonus percent, icon, effect label)
TONICS = {
    "tonic": ("Tonic", 65, 10, "🌿", "ATK +10%"),
    "grandtonic": ("Guard Tonic", 80, 10, "🛡️", "Damage Reduction +10%"),
    "focustonic": ("Focus Tonic", 85, 10, "🎯", "Crit Chance +10 poin persentase"),
}
LEGACY_TONIC_LABELS = {"cleardew": ("Clear Dew", "💧")}
TONIC_BATTLES = 2
WISP_FOOD = {
    "bite": ("Bite", 25, "🍖"), "honeystew": ("Honey Stew", 40, "🍯"),
    "emberloaf": ("Ember Loaf", 60, "🍞"), "favoritedish": ("Moonberry Pie", 70, "🥧"),
    "feast": ("Feast", 100, "🍽️"),
}
# (max-HP recovery percent, base affection gain and base mood gain)
WISP_FOOD_EFFECT = {
    "bite": (20, 3), "honeystew": (35, 4), "emberloaf": (50, 5),
    "favoritedish": (65, 7), "feast": (100, 10),
}
PLAYER_FOOD = {"zest": ("Zest", 100, 20, "🍚"), "riceroll": ("Rice Roll", 30, 3, "🍙"),
               "gingertea": ("Ginger Tea", 45, 5, "🍵")}
CARE = {"wicker": ("Wicker", 150), "plush": ("Plush", 100), "mooncomb": ("Moon Comb", 400)}
SPECIAL = {"lantern": ("Lantern", 300), "oldmap": ("Old Map", 400), "riftcompass": ("Rift Compass", 800)}
FURNITURE = {"bed": ("Bed", 200), "bowl": ("Bowl", 130), "rug": ("Rug", 160), "toybox": ("Toybox", 230)}

# equipment: key: (display, slot, set_element)
EQUIPMENT = {
    "woolcollar": ("Wool Collar", "collar", "bloom"), "thorncollar": ("Thorn Collar", "collar", "ember"),
    "mooncollar": ("Moon Collar", "collar", "dusk"), "frostcollar": ("Frost Collar", "collar", "tide"),
    "heartcollar": ("Heart Collar", "collar", "dawn"),
    "reedanklet": ("Reed Anklet", "anklet", "bloom"), "dewanklet": ("Dew Anklet", "anklet", "tide"),
    "springanklet": ("Spring Anklet", "anklet", "dawn"), "dashanklet": ("Dash Anklet", "anklet", "ember"),
    "anchoranklet": ("Anchor Anklet", "anklet", "dusk"),
    "sigil": ("Glyph", "sigil", None),
    "dewdroptrinket": ("Dewdrop Trinket", "trinket", "tide"), "petaltrinket": ("Petal Trinket", "trinket", "bloom"),
    "ribbontrinket": ("Ribbon Trinket", "trinket", "ember"), "suntrinket": ("Sun Trinket", "trinket", "dawn"),
    "dreamtrinket": ("Dream Trinket", "trinket", "dusk"),
    "pebblefang": ("Pebble Fang", "fang", "bloom"), "sparkfang": ("Spark Fang", "fang", "dawn"),
    "venomfang": ("Venom Fang", "fang", "dusk"), "emberfang": ("Ember Fang", "fang", "ember"),
    "glassfang": ("Glass Fang", "fang", "tide"),
}
EQUIP_SLOTS = ["collar", "anklet", "sigil", "trinket", "fang"]

# Sigil Legendary elemen (v1.4): key: (nama, slot, elemen, orb penentu). Hanya didapat lewat craft Workbench.
LEG_SIGIL = {
    "inferno": ("Inferno", "sigil", "ember", "emberorb"),
    "maelstrom": ("Maelstrom", "sigil", "tide", "tideorb"),
    "kyorileaf": ("Kyori Leaf", "sigil", "bloom", "bloomorb"),
    "umbra": ("Umbra", "sigil", "dusk", "duskorb"),
    "solarcrown": ("Solar Crown", "sigil", "dawn", "dawnorb"),
}
LEG_SIGIL_OF_ORB = {v[3]: k for k, v in LEG_SIGIL.items()}
# Semua equipment yang bisa dipasang (termasuk Sigil Legendary). EQUIPMENT = yang dijual/di-craft naik.
EQUIP_ALL = dict(EQUIPMENT)
for _k, _v in LEG_SIGIL.items():
    EQUIP_ALL[_k] = (_v[0], _v[1], _v[2])
# v1.11: equipment eksklusif romantis. Tidak dijual, tidak di Bazaar, tidak bisa craft/drop. Hanya lewat Gift dari GM.
# key: (nama, slot, elemen set, ikon, deskripsi). Disimpan di Bag dengan rarity "excl" (contoh promisecollar:excl).
EXCLUSIVE = {
    "heartstringanklet": ("Heartstring Anklet", "anklet", "dawn", "💞",
                          "Benang kecil yang mengikat dua hati. Ke mana pun melangkah, selalu pulang padamu."),
    "promisecollar": ("Promise Collar", "collar", "bloom", "💍",
                      "Janji yang dipakai di leher Wisp. Hangat, sederhana, tidak pernah lepas."),
    "moonlighttrinket": ("Moonlight Trinket", "trinket", "dusk", "🌙",
                         "Cahaya bulan yang dititipkan untuk orang tersayang. Terang saat malam paling gelap."),
}
for _k, _v in EXCLUSIVE.items():
    EQUIP_ALL[_k] = (_v[0], _v[1], _v[2])
# Nama exclusive saat naik ke Legendary (keputusan boss 12:09/12:10)
LEG_NAMES = {
    "woolcollar": "Everbloom", "thorncollar": "Briar", "mooncollar": "Eclipse", "frostcollar": "Glacier",
    "heartcollar": "Daybreak",
    "reedanklet": "Glade", "dewanklet": "Downpour", "springanklet": "Zephyr", "dashanklet": "Wildfire",
    "anchoranklet": "Gloaming",
    "dewdroptrinket": "Abyss", "petaltrinket": "Blossom", "ribbontrinket": "Cinder", "suntrinket": "Aurora",
    "dreamtrinket": "Reverie",
    "pebblefang": "Colossus", "sparkfang": "Tempest", "venomfang": "Nightshade", "emberfang": "Magma",
    "glassfang": "Shard",
}
for _k, _v in LEG_SIGIL.items():
    LEG_NAMES[_k] = _v[0]
# Migrasi save lama: sigil elemen lama -> Glyph (Common-Epic) atau Sigil Legendary elemen
OLD_SIGIL_LEG = {"embersigil": "inferno", "tidesigil": "maelstrom", "bloomsigil": "kyorileaf",
                 "dusksigil": "umbra", "dawnsigil": "solarcrown"}

# Item khas lokasi (v1.4): key: (nama, emoji, rarity, harga jual NPC)
KHAS = {
    "sunpetal": ("Sunpetal", "🌼", "uncommon", 60), "luckleaf": ("Luckleaf", "🍀", "rare", 180),
    "cindershard": ("Cinder Shard", "🔶", "uncommon", 70), "magmacore": ("Magma Core", "🌋", "rare", 220),
    "glowcap": ("Glowcap", "🍄", "uncommon", 65), "eldersap": ("Elder Sap", "🌳", "rare", 200),
    "pearlshell": ("Pearlshell", "🐚", "uncommon", 70), "tideglass": ("Tideglass", "🌊", "rare", 210),
    "echocrystal": ("Echo Crystal", "💎", "uncommon", 80), "duskstone": ("Duskstone", "🌑", "rare", 240),
    "skyfeather": ("Skyfeather", "🪶", "uncommon", 90), "dawnprism": ("Dawnprism", "🌅", "rare", 260),
    "relicshard": ("Relic Shard", "🗿", "rare", 250), "ancienttablet": ("Ancient Tablet", "🏺", "epic", 600),
}
# lokasi: [(key, peluang per kejadian bahan, jumlah min, jumlah max)]
KHAS_LOC = {
    "meadow": [("sunpetal", 0.25, 1, 2), ("luckleaf", 0.10, 1, 1)],
    "ember": [("cindershard", 0.25, 1, 2), ("magmacore", 0.10, 1, 1)],
    "forest": [("glowcap", 0.25, 1, 2), ("eldersap", 0.10, 1, 1)],
    "shore": [("pearlshell", 0.25, 1, 2), ("tideglass", 0.10, 1, 1)],
    "cave": [("echocrystal", 0.25, 1, 2), ("duskstone", 0.10, 1, 1)],
    "ridge": [("skyfeather", 0.25, 1, 2), ("dawnprism", 0.10, 1, 1)],
    "ruins": [("relicshard", 0.20, 1, 2), ("ancienttablet", 0.06, 1, 1)],
}
# Orb elemen per lokasi (25% dari kejadian Orb). Meadow: tidak ada.
LOC_ORB = {
    "ember": ["emberorb"], "forest": ["bloomorb"], "shore": ["tideorb"],
    "cave": ["duskorb", "emberorb"], "ridge": ["dawnorb"],
    "ruins": ["emberorb", "tideorb", "bloomorb", "duskorb", "dawnorb"],
}
# jumlah butir bahan per drop: (min, max)
MAT_QTY = (1, 5)
MAT_QTY_RUINS = (2, 7)
GOLD_EXPLORE = (20, 80)
# v1.13: Play cooldown (detik), Rest pulih penuh (fraksi HP per jam) per level Rumah
PLAY_CD = {1: 300, 2: 240, 3: 180, 4: 120, 5: 60}
REST_RATE = {1: 2.0, 2: 2.5, 3: 10.0 / 3, 4: 5.0, 5: 10.0}
ENEMY_HP_MULT = 0.8
ENEMY_ATK_MULT = 0.75
CATCH_LV_CAP = 10
# jeda sengaja sebelum kartu hasil explore (detik, acak): pesan 1 langsung, typing, lalu kartu (v1.6)
EXPLORE_DELAY = (3.0, 5.0)
# tombol lokasi di kartu hasil explore (v1.5): key: label (emoji + singkatan)
EXPLORE_BTN = {"meadow": "🌾 meadow", "ember": "🔥 ember", "forest": "🌲 forest", "shore": "🌊 shore",
               "cave": "🕳️ cave", "ridge": "⛰️ ridge", "ruins": "🏛️ ruins"}

SHOPS = {
    "hearth": ("Hearth", "makanan Wisp", "🍲", (0, 24)),
    "tavern": ("Tavern", "makanan Tamer", "🍚", (0, 24)),
    "brew": ("Brew", "Tonic Wisp", "⚗️", (6, 22)),
    "forge": ("Forge", "Orb, perabot, Pack, Workbench", "🔨", (8, 20)),
    "armory": ("Armory", "equipment", "🛡️", (9, 18)),
    "bazaar": ("Bazaar", "hanya saat Wanderer datang", "🎪", None),
}

WORKBENCH_COST = 2500
WORKBENCH_MATS = {"kayu": 20, "batu": 10}

def shop_stock(shop):
    # (itemkey, price, desc)
    if shop == "hearth":
        return [(key, price, "Pulihkan %d%% HP maks" % WISP_FOOD_EFFECT[key][0])
                for key, (_, price, _) in WISP_FOOD.items() if key != "feast"]
    if shop == "tavern":
        return [(key, price, "+%d stamina" % stamina) for key, (_, price, stamina, _) in PLAYER_FOOD.items()]
    if shop == "brew":
        return [(key, data[1], data[4]) for key, data in TONICS.items()]
    if shop == "forge":
        return [("clayorb", 60, "tangkap x1,0"), ("silverorb", 200, "tangkap x1,5"),
                ("goldorb", 700, "tangkap x2,5"), ("emberorb", 300, "tangkap x2,0 elemen sama"),
                ("tideorb", 300, "tangkap x2,0 elemen sama"), ("bloomorb", 300, "tangkap x2,0 elemen sama"),
                ("duskorb", 300, "tangkap x2,0 elemen sama"), ("dawnorb", 300, "tangkap x2,0 elemen sama"),
                ("wicker", 150, "+5-15 aff, +12 mood"), ("plush", 100, "+15 mood"),
                ("mooncomb", 400, "+5 aff, +4 mood, sekali pakai"),
                ("bed", 200, "istirahat pulih HP +25%"), ("bowl", 130, "mood dari makanan +20%"),
                ("rug", 160, "mood turun 15% lebih lambat"), ("toybox", 230, "affection Play +15%"),
                ("packslot2", 800, "buka slot Pack ke-2"), ("packslot3", 2000, "buka slot Pack ke-3"),
                ("workbench", WORKBENCH_COST, "meja craft di Rumah")]
    if shop == "armory":
        out = []
        for key, (name, slot, _el) in EQUIPMENT.items():
            out.append((key, None, slot))  # price depends on rarity chosen
        return out
    return []

BAZAAR_EXCLUSIVE = {"feast": WISP_FOOD["feast"][1], "riftcompass": 800, "oldmap": 400, "lantern": 300,
                    "woodbundle": 90, "stonebundle": 120, "herbbundle": 85, "essencepack": 270}
BAZAAR_SPECIAL_PRICE = {"clayorb": 45, "silverorb": 150, "goldorb": 525,
                        "emberorb": 225, "tideorb": 225, "bloomorb": 225, "duskorb": 225, "dawnorb": 225}
BAZAAR_LIMIT = {"common": 10, "uncommon": 6, "rare": 3, "epic": 2, "legendary": 1}

RUNES = {
    "might": ("Might", "+10% ATK"), "swift": ("Swift", "serang duluan"),
    "lucky": ("Lucky", "kritis +10%"), "heal": ("Heal", "pulih 3% HP tiap ronde"),
    "ember": ("Ember Rune", "+20% ATK"), "tide": ("Tide Rune", "+20% HP"),
    "bloom": ("Bloom Rune", "pulih 4% HP tiap ronde"), "dusk": ("Dusk Rune", "kritis +15%"),
    "dawn": ("Dawn Rune", "damage diterima -15%"),
}

QUEST_TYPES = ["explore", "win", "catch", "feed", "gather"]

BADGES = ["First Catch", "Dex 10", "Dex 25", "Dex 52", "Element Master", "Shiny Hunter",
          "Legendary Tamer", "Home Sweet Home", "Breeder", "Max Tamer", "Max Wisp"]

HOUSE_UP = {
    2: (1200, 15 * 60, {"kayu": 5, "batu": 3}),
    3: (3200, 3600, {"kayu": 10, "batu": 6}),
    4: (6500, 3 * 3600, {"kayu": 15, "batu": 10}),
    5: (13000, 6 * 3600, {"kayu": 20, "batu": 15, "essence": 5}),
}
NEST_BUILD = {1: (1500, 30 * 60, {"kayu": 35, "batu": 18}),
              2: (3000, 2 * 3600, {"kayu": 50, "batu": 25, "essence": 6}),
              3: (6000, 4 * 3600, {"kayu": 65, "batu": 45, "essence": 12, "starflare": 2})}
NEST_SPEED = {1: 0.0, 2: 0.15, 3: 0.30}
NEST_HP_BONUS = {1: 0.10, 2: 0.15, 3: 0.20}
NEST_SECOND_ELEM = {1: 0.10, 2: 0.15, 3: 0.20}
NEST_HP_CHANCE = {1: 0.05, 2: 0.10, 3: 0.20}
BREED_INHERIT = (0.15, 0.30)
BREED_MUTATION = 0.05
BREED_TIME = {"common": 30 * 60, "rare": 2 * 3600, "epic": 6 * 3600, "legendary": 12 * 3600}

# --- Revisi sesi GM 2026-12-05 (v1.1) ---
ELEM_EMOJI = {"ember": "🔥", "tide": "💧", "bloom": "🌿", "dusk": "🌙", "dawn": "☀️"}
RUNE_EMOJI = {"might": "💪", "swift": "💨", "lucky": "🍀", "heal": "💚",
              "ember": "🔥", "tide": "💧", "bloom": "🌿", "dusk": "🌙", "dawn": "☀️"}
SLOT_EMOJI = {"collar": "🧣", "anklet": "👣", "sigil": "🔮", "trinket": "🎀", "fang": "🦷"}
EXPLORE_WAIT = {
    "meadow": [
        "<i>🌾 Kamu berjalan, menikmati padang rumput yang luas dan angin yang sejuk, tunggu sebentar...</i>",
        "<i>👣 Kamu menyusuri setapak di antara ilalang tinggi, tunggu sebentar...</i>",
        "<i>🌼 Kamu melangkah pelan melewati bunga liar yang bermekaran, tunggu sebentar...</i>",
        "<i>🐾 Kamu mengikuti jejak kecil di tanah basah sambil mengawasi semak, tunggu sebentar...</i>",
        "<i>✨ Kamu berjalan ke arah lampu-lampu kecil yang melayang di atas rumput, tunggu sebentar...</i>"],
    "ember": [
        "<i>🔥 Kamu menuruni lereng kawah yang hangat, tunggu sebentar...</i>",
        "<i>♨️ Kamu melangkah di antara batu retak yang mengepulkan asap, tunggu sebentar...</i>",
        "<i>🌋 Kamu menyusuri tepi aliran lava kecil dengan hati-hati, tunggu sebentar...</i>",
        "<i>💨 Kamu menerobos hembusan angin panas kawah, tunggu sebentar...</i>",
        "<i>🟠 Kamu mengintip celah bebatuan yang bercahaya oranye, tunggu sebentar...</i>"],
    "forest": [
        "<i>🌲 Kamu menyusuri hutan di bawah kanopi yang rapat, tunggu sebentar...</i>",
        "<i>🌿 Kamu melangkah di atas hamparan lumut yang empuk, tunggu sebentar...</i>",
        "<i>🍃 Kamu mengikuti bisikan angin di antara pohon-pohon tua, tunggu sebentar...</i>",
        "<i>🌳 Kamu menyibak semak yang menutupi setapak, tunggu sebentar...</i>",
        "<i>🌫️ Kamu berjalan menembus kabut rendah di antara akar, tunggu sebentar...</i>"],
    "shore": [
        "<i>🌊 Kamu berjalan di pasir basah ditemani deburan ombak, tunggu sebentar...</i>",
        "<i>🏖️ Kamu menyusuri garis pantai yang berkilau, tunggu sebentar...</i>",
        "<i>🐚 Kamu melompati kolam pasang di antara karang, tunggu sebentar...</i>",
        "<i>💨 Kamu melawan angin laut yang asin di tepi tebing, tunggu sebentar...</i>",
        "<i>🌀 Kamu mengikuti riak kecil yang bergerak melawan arus, tunggu sebentar...</i>"],
    "cave": [
        "<i>🕳️ Kamu melangkah ke dalam gua yang gelap dan bergema, tunggu sebentar...</i>",
        "<i>💧 Kamu menyusuri lorong batu ditemani denting tetes air, tunggu sebentar...</i>",
        "<i>🪨 Kamu merambat di antara stalaktit yang menggantung, tunggu sebentar...</i>",
        "<i>🔦 Kamu mengikuti gema langkahmu ke lorong yang lebih dalam, tunggu sebentar...</i>",
        "<i>🦇 Kamu menyipitkan mata melihat kilau batu di kegelapan, tunggu sebentar...</i>"],
    "ridge": [
        "<i>🌄 Kamu mendaki punggung bukit di bawah langit keemasan, tunggu sebentar...</i>",
        "<i>💨 Kamu melawan angin dingin di jalur menanjak, tunggu sebentar...</i>",
        "<i>⛰️ Kamu berjalan di tepi jurang dengan kabut lembah di bawah, tunggu sebentar...</i>",
        "<i>🪨 Kamu menaiki batu-batu besar yang berserak di tebing, tunggu sebentar...</i>",
        "<i>🕊️ Kamu mengikuti bayangan bersayap yang melintas di antara awan, tunggu sebentar...</i>"],
    "ruins": [
        "<i>🏛️ Kamu melangkah masuk di antara pilar-pilar retak, tunggu sebentar...</i>",
        "<i>🕸️ Kamu menyusuri aula berdebu yang lama terkunci, tunggu sebentar...</i>",
        "<i>🪜 Kamu menuruni tangga berlumut ke ruang bawah, tunggu sebentar...</i>",
        "<i>🔮 Kamu mengamati ukiran tua yang bersinar samar, tunggu sebentar...</i>",
        "<i>🗿 Kamu berjalan pelan mengikuti gema di lorong batu, tunggu sebentar...</i>"],
}

# Identitas tampilan; tidak mengubah distribusi atau syarat badge.
LOCATION_ICONS = {
    "meadow": "🌾", "ember": "🌋", "forest": "🌲", "shore": "🌊",
    "cave": "🦇", "ridge": "⛰️", "ruins": "🏛️",
}
BADGE_DISPLAY = {
    "First Catch": ("🔮", "Berhasil menangkap Wisp liar untuk pertama kalinya."),
    "Dex 10": ("📖", "Mencatat 10 spesies Wisp berbeda di Dex."),
    "Dex 25": ("📖", "Mencatat 25 spesies Wisp berbeda di Dex."),
    "Dex 52": ("📖", "Mencatat 52 spesies Wisp berbeda di Dex."),
    "Element Master": ("✨", "Melengkapi semua spesies Wisp dari salah satu elemen."),
    "Shiny Hunter": ("✨", "Memiliki satu Wisp shiny."),
    "Legendary Tamer": ("🟡", "Mencatat satu spesies Wisp Legendary di Dex."),
    "Home Sweet Home": ("🏠", "Menaikkan Rumah ke Lv5."),
    "Max Tamer": ("👤", "Mencapai Tamer Lv30."),
    "Max Wisp": ("🐾", "Memiliki Wisp Lv50."),
    "Breeder": ("🥚", "Berhasil menetaskan Link Egg."),
}
