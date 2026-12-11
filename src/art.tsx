// Peta nama -> file art (dipulihkan verbatim dari bundle live) + komponen ikon.
import React from 'react';
import { D } from './data';

export const ART: Record<string, string> = {"Heartstring Anklet":"equip/heartstringanklet.png","Moonlight Trinket":"equip/moonlighttrinket.png","Dewdrop Trinket":"equip/dewdroptrinket.png","Legendary Tamer":"badge/legendarytamer.png","Home Sweet Home":"badge/homesweethome.png","Forgotten Ruins":"loc/ruins.png","Ancient Tablet":"item/ancienttablet.png","Promise Collar":"equip/promisecollar.png","Ribbon Trinket":"equip/ribbontrinket.png","Element Master":"badge/elementmaster.png","Whisper Forest":"loc/forest.png","Moonberry Pie":"item/favoritedish.png","Huedrop Bloom":"item/huedrop_bloom.png","Huedrop Ember":"item/huedrop_ember.png","Anchor Anklet":"equip/anchoranklet.png","Dream Trinket":"equip/dreamtrinket.png","Petal Trinket":"equip/petaltrinket.png","Spring Anklet":"equip/springanklet.png","Cinder Shard":"item/cindershard.png","Echo Crystal":"item/echocrystal.png","Essence Pack":"item/essencepack.png","Huedrop Dawn":"item/huedrop_dawn.png","Huedrop Dusk":"item/huedrop_dusk.png","Huedrop Tide":"item/huedrop_tide.png","Pure Essence":"item/pureessence.png","Rift Compass":"item/riftcompass.png","Stone Bundle":"item/stonebundle.png","Frost Collar":"equip/frostcollar.png","Heart Collar":"equip/heartcollar.png","Thorn Collar":"equip/thorncollar.png","Shiny Hunter":"badge/shinyhunter.png","Ember Crater":"loc/ember.png","Focus Tonic":"item/focustonic.png","Guard Tonic":"item/grandtonic.png","Herb Bundle":"item/herbbundle.png","Pack Slot 2":"item/packslot2.png","Pack Slot 3":"item/packslot3.png","Relic Shard":"item/relicshard.png","Wood Bundle":"item/woodbundle.png","Dash Anklet":"equip/dashanklet.png","Moon Collar":"equip/mooncollar.png","Pebble Fang":"equip/pebblefang.png","Reed Anklet":"equip/reedanklet.png","Solar Crown":"equip/solarcrown.png","Sun Trinket":"equip/suntrinket.png","Wool Collar":"equip/woolcollar.png","First Catch":"badge/firstcatch.png","Meadow Path":"loc/meadow.png","Ember Loaf":"item/emberloaf.png","Ginger Tea":"item/gingertea.png","Honey Stew":"item/honeystew.png","Magma Core":"item/magmacore.png",Pearlshell:"item/pearlshell.png","Pure Stone":"item/purestone.png","Silver Orb":"item/silverorb.png",Skyfeather:"item/skyfeather.png","Dew Anklet":"equip/dewanklet.png","Ember Fang":"equip/emberfang.png","Glass Fang":"equip/glassfang.png","Kyori Leaf":"equip/kyorileaf.png","Spark Fang":"equip/sparkfang.png","Venom Fang":"equip/venomfang.png",Nightshade:"equipleg/venomfang.png",Flintquill:"wisp/1.png",Cinderwyrm:"wisp/5.png",Cloverhoof:"wisp/32.png",Umbrasting:"wisp/47.png",Prismcrest:"wisp/50.png","Tide Shore":"loc/shore.png","Dawn Ridge":"loc/ridge.png","Ember Rune":"rune/ember.png","Bloom Rune":"rune/bloom.png",Konstruksi:"build/unbuilt_construction.png","Bloom Orb":"item/bloomorb.png","Clear Dew":"item/cleardew.png",Dawnprism:"item/dawnprism.png",Duskstone:"item/duskstone.png","Elder Sap":"item/eldersap.png","Ember Orb":"item/emberorb.png","Moon Comb":"item/mooncomb.png","Pure Herb":"item/pureherb.png","Pure Hide":"item/pureraw.png","Pure Wood":"item/purewood.png","Rice Roll":"item/riceroll.png",Starflare:"item/starflare.png",Tideglass:"item/tideglass.png",Maelstrom:"equip/maelstrom.png",Everbloom:"equipleg/woolcollar.png",Flarepelt:"wisp/6.png",Shellward:"wisp/15.png",Coilthorn:"wisp/38.png",Antlerith:"wisp/42.png",Jormuvine:"wisp/43.png",Gloomhoot:"wisp/45.png",Penumbris:"wisp/48.png","Max Tamer":"badge/maxtamer.png","Echo Cave":"loc/cave.png","Tide Rune":"rune/tide.png","Dusk Rune":"rune/dusk.png","Dawn Rune":"rune/dawn.png","Rumah Lv1":"build/house_lv_1.png","Rumah Lv2":"build/house_lv_2.png","Rumah Lv3":"build/house_lv_3.png","Rumah Lv4":"build/house_lv_4.png","Rumah Lv5":"build/house_lv_5.png",Workbench:"build/workbench.png",Legendary:"rar/legendary.png",Eksklusif:"rar/excl.png",Wildhide:"item/bahanmentah.png","Clay Orb":"item/clayorb.png","Dawn Orb":"item/dawnorb.png","Dusk Orb":"item/duskorb.png","Gold Orb":"item/goldorb.png","Hue Drop":"item/huedrop.png","Link Egg":"item/linkegg.png",Luckleaf:"item/luckleaf.png",Sunpetal:"item/sunpetal.png","Tide Orb":"item/tideorb.png",Gloaming:"equipleg/anchoranklet.png",Wildfire:"equipleg/dashanklet.png",Downpour:"equipleg/dewanklet.png",Daybreak:"equipleg/heartcollar.png",Colossus:"equipleg/pebblefang.png",Coalbeet:"wisp/3.png",Pondling:"wisp/9.png",Dewshell:"wisp/10.png",Rosewing:"wisp/12.png",Razorfin:"wisp/16.png",Claspell:"wisp/18.png",Marshjaw:"wisp/19.png",Steamkit:"wisp/20.png",Abyssong:"wisp/21.png",Inchling:"wisp/30.png",Mossback:"wisp/39.png",Mossgard:"wisp/40.png",Wraithel:"wisp/46.png",Voltwing:"wisp/49.png","Max Wisp":"badge/maxwisp.png","Nest Lv1":"build/nest_lv_1.png","Nest Lv2":"build/nest_lv_2.png","Nest Lv3":"build/nest_lv_3.png",Uncommon:"rar/uncommon.png",Essence:"item/essence.png",Glowcap:"item/glowcap.png",Lantern:"item/lantern.png","Old Map":"item/oldmap.png",Inferno:"equip/inferno.png",Reverie:"equipleg/dreamtrinket.png",Glacier:"equipleg/frostcollar.png",Eclipse:"equipleg/mooncollar.png",Blossom:"equipleg/petaltrinket.png",Tempest:"equipleg/sparkfang.png",Kindlet:"wisp/2.png",Solmane:"wisp/8.png",Quackle:"wisp/11.png",Pinchet:"wisp/14.png",Inkwell:"wisp/17.png",Whiskit:"wisp/23.png",Vinekin:"wisp/24.png",Nibblet:"wisp/25.png",Crumbit:"wisp/27.png",Fluttle:"wisp/28.png",Hornbit:"wisp/31.png",Brindle:"wisp/34.png",Bramble:"wisp/35.png",Gumleaf:"wisp/37.png",Mammoss:"wisp/41.png",Skyhalo:"wisp/52.png",Breeder:"badge/breeder.png",Herbal:"item/herbal.png",Toybox:"item/toybox.png",Wicker:"item/wicker.png",Cinder:"equipleg/ribbontrinket.png",Zephyr:"equipleg/springanklet.png",Aurora:"equipleg/suntrinket.png",Ashpup:"wisp/4.png",Magmaw:"wisp/7.png",Jetfin:"wisp/13.png",Fledge:"wisp/22.png",Hoplet:"wisp/26.png",Buzzle:"wisp/29.png",Fernox:"wisp/33.png",Maskit:"wisp/44.png",Aurorn:"wisp/51.png","Dex 10":"badge/dex10.png","Dex 25":"badge/dex25.png","Dex 52":"badge/dex52.png",Hearth:"toko/hearth.png",Tavern:"toko/tavern.png",Armory:"toko/armory.png",Bazaar:"toko/bazaar.png",Common:"rar/common.png",Feast:"item/feast.png",Plush:"item/plush.png",Tonic:"item/tonic.png",Glyph:"equip/sigil.png",Umbra:"equip/umbra.png",Abyss:"equipleg/dewdroptrinket.png",Magma:"equipleg/emberfang.png",Shard:"equipleg/glassfang.png",Glade:"equipleg/reedanklet.png",Briar:"equipleg/thorncollar.png",Shoot:"wisp/36.png",Forge:"toko/forge.png",Might:"rune/might.png",Swift:"rune/swift.png",Lucky:"rune/lucky.png",Ember:"elem/ember.png",Bloom:"elem/bloom.png",Batu:"item/batu.png",Bite:"item/bite.png",Bowl:"item/bowl.png",Kayu:"item/kayu.png",Pack:"item/pack.png",Zest:"item/zest.png",Brew:"toko/brew.png",Heal:"rune/heal.png",Tide:"elem/tide.png",Dusk:"elem/dusk.png",Dawn:"elem/dawn.png",Rare:"rar/rare.png",Epic:"rar/epic.png",Bed:"item/bed.png",Rug:"item/rug.png"};

export const A2 = './a2/';
const KEYS = Object.keys(ART);

export const stripEmoji = (s?: string) => (s || '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{FE0F}\u{200D}\u{2300}-\u{23FF}\u{25A0}-\u{25FF}\u{2B50}\u{2728}]/gu, '')
    .replace(/\s*·\s*·+/g, ' · ')
    .replace(/^[·\s]+/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();

export const iconOf = (text?: string): string | null => {
    const n = stripEmoji(text || '');
    for (const t of KEYS) if (n.includes(t)) return A2 + ART[t];
    return null;
};

export const Icon = ({ n, s = 20, cls = '' }: { n: string; s?: number; cls?: string }) => (
    <img className={'ico ' + cls} src={A2 + n} width={s} height={s} alt="" draggable={false} />
);

export const IconFor = ({ t, s = 18 }: { t?: string; s?: number }) => {
    const p = iconOf(t);
    return p ? <img className="ico" src={p} width={s} height={s} alt="" draggable={false} /> : null;
};

export const Sprite = React.memo(function Sprite({ dex, shiny = false, size = 64, flip = false, dim = false }: { dex: number; shiny?: boolean; size?: number; flip?: boolean; dim?: boolean }) {
    const st = flip ? { transform: 'scaleX(-1)' } : undefined;
    return (
        <span className={'spr' + (dim ? ' dim' : '')} style={{ width: size, height: size }}>
            <img src={A2 + 'wisp/' + dex + '.png'} width={size} height={size} alt="" draggable={false} style={st} />
            {shiny && <img className="shine" src={A2 + 'status/shiny_overlay.png'} width={size} height={size} alt="" draggable={false} style={st} />}
        </span>
    );
});

export const Bar = ({ v, max, kind = 'hp' }: { v: number; max: number; kind?: string }) => (
    <div className={'bar ' + kind}><i style={{ width: Math.max(0, Math.min(100, (v / max) * 100)) + '%' }} /></div>
);

export const rl = (r: string) => stripEmoji(D.RARITY_LABEL[r] || '');
