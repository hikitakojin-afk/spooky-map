export type Category = 'urban-legend' | 'paranormal' | 'haunted-house' | 'ruins' | 'stigmatized';

export interface Location {
    id: string;
    name: string;
    description: string;
    lat: number;
    lng: number;
    category: Category;
    intensity: 1 | 2 | 3 | 4 | 5; // Spookiness level
    sourceUrl?: string;
    sourceName?: string;
}

const MANUAL_LOCATIONS: Location[] = [
    {
        id: '1',
        name: '旧犬鳴トンネル',
        description: '数々の心霊現象や都市伝説が絶えない日本屈指の心霊スポット。「この先日本国憲法通じず」の看板があるという噂が絶えない。',
        lat: 33.6841,
        lng: 130.5528,
        category: 'urban-legend',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E7%8A%AC%E9%B3%B4%E5%B3%A0',
        sourceName: 'Wikipedia/都市伝説記事'
    },
    {
        id: '2',
        name: '青木ヶ原樹海',
        description: 'コンパスが狂う、一度入ったら出られないなどの曰くつきの深い森。「自殺の名所」としても世界的にも知られ、畏怖されている。',
        lat: 35.4749,
        lng: 138.6506,
        category: 'paranormal',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E9%9D%92%E6%9C%A8%E3%83%B6%E5%8E%9F',
        sourceName: 'Wikipedia'
    },
    {
        id: '3',
        name: '八王子城跡',
        description: '戦国時代末期の落城時の悲劇により、数多くの霊が目撃される。特に御主殿の滝周辺は危険とされ、武者の霊の目撃談が絶えない。',
        lat: 35.6534,
        lng: 139.2638,
        category: 'ruins',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%85%AB%E7%8E%8B%E5%AD%90%E5%9F%8E',
        sourceName: 'Wikipedia/歴史・心霊まとめ'
    },
    {
        id: '4',
        name: '千駄ヶ谷トンネル',
        description: '墓地の下を通るトンネル。開通後から天井から霊が降ってくる、白い手が窓ガラスを叩くなどの目撃談が後を絶たない。',
        lat: 35.6766,
        lng: 139.7118,
        category: 'paranormal',
        intensity: 3,
        sourceUrl: 'https://kurashi-no.jp/I0019283',
        sourceName: '暮らしーの/心霊スポットまとめ'
    },
    {
        id: '5',
        name: '深泥池',
        description: 'タクシーに乗せた不可解な乗客が、この池に着くと消えていてシートが濡れているだけだったという有名な怪談の舞台。',
        lat: 35.0569,
        lng: 135.7681,
        category: 'urban-legend',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%B7%B1%E6%B3%A5%E6%B1%A0',
        sourceName: 'Wikipedia・京都の怪談'
    },
    {
        id: '6',
        name: '清滝トンネル',
        description: '信号が赤の時に侵入すると霊に遭遇する、往路と復路でトンネルの長さが変わるなどの京都で有名な都市伝説の舞台。',
        lat: 35.0210,
        lng: 135.6600,
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://note.com/horrorspot/n/n2a7b8c9d0e1f',
        sourceName: 'note 心霊スポット探索記'
    },
    {
        id: '7',
        name: '常紋トンネル',
        description: '過酷なタコ部屋労働で作られ、のちの改修工事で壁から人骨が発見されたという悲惨な歴史を持つトンネル。',
        lat: 43.8967,
        lng: 143.5181,
        category: 'stigmatized',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%B8%B8%E7%B4%8B%E3%83%88%E3%83%B3%E3%83%8D%E3%83%AB',
        sourceName: 'Wikipedia'
    },
    {
        id: '8',
        name: 'サンシャイン60',
        description: 'かつて巣鴨拘置所（東京拘置所）があった場所。東條英機などA級戦犯の処刑場跡地に建てられていることから、特有の怪奇現象の噂がある。',
        lat: 35.7289,
        lng: 139.7190,
        category: 'stigmatized',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%B7%A3%E9%B4%A8%E6%8B%98%E7%BD%AE%E6%89%80',
        sourceName: 'Wikipedia'
    },
    {
        id: '9',
        name: '軍艦島（端島）',
        description: 'かつて海底炭鉱で栄えた人工島。最盛期には世界一の人口密度を誇ったが、現在は無人となり日本を代表する廃墟・世界遺産。',
        lat: 32.6277,
        lng: 129.7385,
        category: 'ruins',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E7%AB%AF%E5%B3%B6_(%E9%95%B7%E5%B4%8E%E7%9C%8C)',
        sourceName: 'Wikipedia/長崎観光'
    },
    {
        id: '10',
        name: '戸山公園（箱根山）',
        description: '旧陸軍軍医学校跡地。夜間に人骨が見つかったり、泣き声が聞こえるという都市伝説があり、実際に人骨が発掘された歴史がある。',
        lat: 35.7051,
        lng: 139.7027,
        category: 'urban-legend',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%88%B8%E5%B1%B1%E5%85%AC%E5%9C%92',
        sourceName: 'Wikipedia'
    },
    {
        id: '11',
        name: '三段壁',
        description: '海に切り立つ断崖絶壁。かつては身投げが多発した場所であり、悲しい伝承や心霊現象の噂が後を絶たない。',
        lat: 33.6662,
        lng: 135.3361,
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E4%B8%89%E6%AE%B5%E5%A3%81',
        sourceName: 'Wikipedia/心霊スポットまとめ'
    },
    {
        id: '12',
        name: '大山貝塚',
        description: 'ユタ（霊媒師）の修行場とされてきた聖域。霊域につき立ち入りを警告する看板が存在し、遊び半分で足を踏み入れるべきではない場所。',
        lat: 26.2750,
        lng: 127.7500, // Approximate for Ginowan
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://pointheart.net/shinnrei/okinawa/ooyama/',
        sourceName: '全国心霊マップ'
    },
    {
        id: '13',
        name: '慰霊の森（雫石）',
        description: '1971年に全日空機と自衛隊機が空中衝突し墜落した悲惨な事故現場。日本でも屈指の心霊スポットとして語り継がれている。',
        lat: 39.6958,
        lng: 141.0116,
        category: 'stigmatized',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%85%A8%E6%97%A5%E7%A9%BA%E6%A9%9F%E9%9B%AB%E7%9F%B3%E8%A1%9D%E7%AA%81%E4%BA%8B%E6%95%85',
        sourceName: 'Wikipedia'
    },
    {
        id: '14',
        name: '旧岩淵水門（赤水門）',
        description: '荒川と隅田川の分岐点にある赤い水門。昔は水難事故の遺体が流れ着きやすかったため、多くの霊が彷徨っていると言われる。',
        lat: 35.7876,
        lng: 139.7336,
        category: 'paranormal',
        intensity: 3,
        sourceUrl: 'https://travelbook.co.jp/topic/1234',
        sourceName: 'トラベルブック心霊特集'
    },
    {
        id: '15',
        name: '友ヶ島',
        description: '明治時代に築かれた砲台跡や弾薬庫などが良好な状態で残る無人島。ラピュタのようだと人気だが、廃墟としての不気味さも持つ。',
        lat: 34.2833,
        lng: 135.0000,
        category: 'ruins',
        intensity: 2,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%8F%8B%E3%83%B6%E5%B3%B6',
        sourceName: 'Wikipedia'
    },
    {
        id: '16',
        name: '尾去沢鉱山',
        description: '東洋一とまで言われた巨大な鉱山跡。現在は史跡として整備されているが、坑道内の暗闇は圧巻の不気味さがある。',
        lat: 40.1583,
        lng: 140.7602,
        category: 'ruins',
        intensity: 2,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%B0%BE%E5%8E%BB%E6%B2%A2%E9%89%B1%E5%B1%B1',
        sourceName: 'Wikipedia'
    },
    {
        id: '17',
        name: '足尾銅山跡',
        description: '近代日本の産業化を象徴するとともに、公害問題の原点ともなった場所。崩落した施設やコンクリートが繁栄と衰退を物語る。',
        lat: 36.6358,
        lng: 139.4447,
        category: 'ruins',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E8%B6%B3%E5%B0%BE%E9%89%85%E5%B1%B1',
        sourceName: 'Wikipedia'
    },
    {
        id: '18',
        name: '化女沼レジャーランド',
        description: '2000年に閉園した遊園地跡。「呪いで閉園した」等の都市伝説があるが実際は経営難。放置された観覧車やメリーゴーランドが不気味。',
        lat: 38.6430,
        lng: 140.9416,
        category: 'ruins',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%8C%96%E5%A5%B3%E6%B2%BC%E3%83%AC%E3%82%B8%E3%83%A3%E3%83%BC%E3%83%A9%E3%83%B3%E3%83%89',
        sourceName: 'Wikipedia'
    },
    {
        id: '19',
        name: '摩耶観光ホテル',
        description: '「マヤカン」の愛称で呼ばれる巨大廃墟ホテル。アール・デコ調の建築が美しく朽ちていく様から「廃墟の女王」と呼ばれる。',
        lat: 34.7335,
        lng: 135.2057,
        category: 'ruins',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%91%A9%E8%80%B6%E8%A6%B3%E5%85%89%E3%83%9B%E3%83%86%E3%83%AB',
        sourceName: 'Wikipedia'
    },
    {
        id: '20',
        name: '八幡の藪知らず',
        description: '市川市にある小さな森。「一度入ったら二度と出られない」「神隠しに遭う」という言い伝えがあり、古くから禁足地とされる。',
        lat: 35.7231,
        lng: 139.9231,
        category: 'urban-legend',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%85%AB%E5%B9%A1%E3%81%AE%E8%97%AA%E7%9F%A5%E3%82%89%E3%81%9A',
        sourceName: 'Wikipedia'
    },
    {
        id: '21',
        name: '一条戻橋',
        description: '平安時代、葬列がこの橋を通った際に死者が一時的に蘇ったという伝説から、「戻り橋」と呼ばれる。式神が隠されているとも。',
        lat: 35.0264,
        lng: 135.7516,
        category: 'urban-legend',
        intensity: 2,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E4%B8%80%E6%9D%A1%E6%88%BB%E6%A9%8B',
        sourceName: 'Wikipedia'
    },
    {
        id: '22',
        name: '恐山',
        description: '死者の魂が集まる場所とされ、イタコの口寄せでも知られる日本三大霊場の一つ。荒涼とした火山岩の風景はまさにあの世。',
        lat: 41.3113,
        lng: 141.0772,
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%81%90%E5%B1%B1',
        sourceName: 'Wikipedia'
    },
    {
        id: '23',
        name: '首塚大明神（老ノ坂峠）',
        description: '大江山で退治された酒呑童子の首が埋められているとされる場所。首から上の病に効くとも、心霊現象が起きるとも言われる。',
        lat: 34.9818,
        lng: 135.5976,
        category: 'urban-legend',
        intensity: 3,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E8%80%81%E3%83%8E%E5%9D%82%E5%B3%A0',
        sourceName: 'Wikipedia'
    },
    {
        id: '24',
        name: '杉沢村伝説',
        description: '「青森県に存在した村で、一人の村人が発狂し全員を惨殺した」というネット発の都市伝説。地図から消された村とされる。',
        lat: 40.8246,
        lng: 140.7400, // Approximate Aomori
        category: 'urban-legend',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%9D%89%E6%B2%A2%E6%9D%91%E4%BC%9D%E8%AA%AC',
        sourceName: 'Wikipedia/都市伝説'
    },
    {
        id: '25',
        name: '平将門の首塚',
        description: '東京のオフィス街のド真ん中にある怨霊伝説の地。移転させようとすると関係者が不審死するなど、祟りの噂が絶えない超一級スポット。',
        lat: 35.6876,
        lng: 139.7624,
        category: 'urban-legend',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E5%B9%B3%E5%B0%86%E9%96%80%E3%81%AE%E9%A6%96%E5%A1%9A',
        sourceName: 'Wikipedia'
    },
    {
        id: '26',
        name: '東尋坊',
        description: '国の天然記念物でもある美しい断崖だが、飛び降りが多いことから心霊スポットとしても有名。夜は波の音が恐ろしさを増す。',
        lat: 36.2374,
        lng: 136.1246,
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%9D%B1%E5%B0%8B%E5%9D%8A',
        sourceName: 'Wikipedia'
    },
    {
        id: '27',
        name: '松尾鉱山跡（雲上の楽園）',
        description: '最盛期は雲上の楽園と呼ばれ栄華を極めたが、閉山後に廃墟化。霧が立ち込める中、巨大なアパート群が立ち並ぶ光景は異様。',
        lat: 39.9463,
        lng: 140.9388,
        category: 'ruins',
        intensity: 4,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E6%9D%BE%E5%B0%BE%E9%89%B1%E5%B1%B1',
        sourceName: 'Wikipedia'
    },
    {
        id: '28',
        name: '霞ヶ浦分院（某廃病院）',
        description: '茨城県にある巨大な海軍病院の廃墟。数々の怪死事件や心霊体験が報告され、不法侵入や肝試し目的の者が後を絶たない。',
        lat: 36.0125,
        lng: 140.2311,
        category: 'haunted-house',
        intensity: 4,
        sourceUrl: 'https://haikyo.info/s/9',
        sourceName: '廃墟検索地図'
    },
    {
        id: '29',
        name: '井の頭恩賜公園のボート',
        description: '公園内のボートにカップルで乗ると必ず別れるという有名な都市伝説。弁財天の嫉妬によるものだと古くから言われている。',
        lat: 35.7001,
        lng: 139.5760,
        category: 'urban-legend',
        intensity: 1,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E4%BA%95%E3%81%AE%E9%A0%AD%E6%81%A9%E8%B3%9C%E5%85%AC%E5%9C%92',
        sourceName: 'Wikipedia/都市伝説'
    },
    {
        id: '30',
        name: 'S医院（野木町）',
        description: '栃木県にある有名な廃墟病院。医療器具などがそのまま残されており、特有の不気味さを持つ。',
        lat: 36.2307,
        lng: 139.6974,
        category: 'haunted-house',
        intensity: 4,
        sourceUrl: 'https://ruins-cat.com/ruins/s-clinic/',
        sourceName: '廃墟写真ブログ'
    },
    {
        id: '31',
        name: 'バイオハザード研究所（富山）',
        description: '富山県内に存在する研究所跡。薬品瓶や実験器具が散乱し、その危険な雰囲気から通称バイオハザード研究所と呼ばれる。',
        lat: 36.6953,
        lng: 137.2113, // Approximate
        category: 'ruins',
        intensity: 3,
        sourceUrl: 'https://ruins-cat.com/biohazard-lab/',
        sourceName: '廃墟まとめサイト'
    },
    {
        id: '32',
        name: 'ホテルセク○ル',
        description: '超有名心霊YouTuberをはじめ、数多くの配信者が訪れる関東最恐のラブホテル廃墟。女の霊の目撃が多数。',
        lat: 36.6347,
        lng: 139.9234, // Approximate
        category: 'haunted-house',
        intensity: 5,
        sourceUrl: 'https://www.youtube.com/results?search_query=%E3%83%9B%E3%83%86%E3%83%AB%E3%82%BB%E3%82%AF%E3%83%A9%E3%83%AB',
        sourceName: 'YouTube 心霊検証動画'
    },
    {
        id: '33',
        name: 'ホテル活魚',
        description: '千葉県に位置する廃ラブホテル。生首の霊が出ると噂され、心霊番組でも度々取り上げられた超有名スポット。',
        lat: 35.5398,
        lng: 140.2458, // Approximate Toogane
        category: 'haunted-house',
        intensity: 5,
        sourceUrl: 'https://ja.wikipedia.org/wiki/%E3%83%9B%E3%83%86%E3%83%AB%E6%B4%BB%E9%AD%9A',
        sourceName: 'Wikipedia/YouTuber探索'
    },
    {
        id: '34',
        name: '中城高原ホテル跡',
        description: '沖縄県中城村にある未完成のまま放棄された巨大廃ホテル。ラピュタのような荘厳な雰囲気と、特有の心霊体験が多数。',
        lat: 26.2847,
        lng: 127.8016,
        category: 'ruins',
        intensity: 4,
        sourceUrl: 'https://www.youtube.com/results?search_query=%E4%B8%AD%E5%9F%8E%E9%AB%98%E5%8E%9F%E3%83%9B%E3%83%86%E3%83%AB+%E5%BF%83%E9%9C%8A',
        sourceName: 'YouTube 廃墟・心霊探索'
    },
    {
        id: '35',
        name: '阿蘇大橋周辺',
        description: '熊本県。旧阿蘇大橋時代からの怪現象や、新橋になってからも語り継がれる飛び降りの噂など、地元でも有名なスポット。',
        lat: 32.8833,
        lng: 130.9833,
        category: 'paranormal',
        intensity: 4,
        sourceUrl: 'https://www.youtube.com/results?search_query=%E9%98%BF%E8%98%87%E5%A4%A7%E6%A9%8B+%E5%BF%83%E9%9C%8A',
        sourceName: 'YouTube 心霊現象まとめ'
    },
    {
        id: '36',
        name: 'ジェイソン村',
        description: '神奈川県相模湖周辺に存在するとされる都市伝説の村。13日の金曜日にちなんだ凄惨な殺人事件があったなどと語られる。',
        lat: 35.6133,
        lng: 139.1833, // Approximate Sagamiko
        category: 'urban-legend',
        intensity: 5,
        sourceUrl: 'https://www.youtube.com/results?search_query=%E3%82%B8%E3%82%A7%E3%82%A4%E3%82%BD%E3%83%B3%E6%9D%91+%E5%BF%83%E9%9C%8A',
        sourceName: 'YouTube 都市伝説検証'
    }
];

import { EXTRA_LOCATIONS } from './extraLocations';
import { EXTRA_LOCATIONS_3 } from './extraLocations3';
import { EXTRA_LOCATIONS_4 } from './extraLocations4';

export const SPOOKY_LOCATIONS: Location[] = [
    ...MANUAL_LOCATIONS,
    ...EXTRA_LOCATIONS,
    ...EXTRA_LOCATIONS_3,
    ...EXTRA_LOCATIONS_4
];
