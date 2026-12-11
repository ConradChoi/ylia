/* ── 제품·브랜드·출시 기록 목록 ──
   새 제품은 PRODUCTS에 한 줄 추가하면 홈·제품 페이지·푸터에 자동으로 나온다.
   상태를 바꿀 때도 여기만 고친다. (분기마다 한 번 상태 점검) */
import type { Language } from "./i18n";

export type L = Record<Language, string>;
export type GroupKey = "mind" | "biz" | "tools";
export type Status = "live" | "beta" | "soon";
export const GROUPS: GroupKey[] = ["mind", "biz", "tools"];

export interface ProductDetail {
  problem: L;
  features: Record<Language, string[]>;
  app?: L;
}

export interface Product {
  slug: string;
  name: L;
  group: GroupKey;
  status: Status;
  url?: string;
  image?: string;
  one: L;
  who: L;
  detail?: ProductDetail;
}

const same = (s: string): L => ({ ko: s, en: s, ja: s, zh: s });

export const PRODUCTS: Product[] = [
  {
    slug: "shapetest", name: same("ShapeTest"), group: "mind", status: "live",
    url: "https://www.shapetest.app", image: "/products/shapetest.jpg",
    one: { ko: "고르는 순서로 나를 알아보는 AI 도형심리 검사", en: "An AI shape psychology test: learn about yourself from the order you pick shapes", ja: "図形を選ぶ順番で自分を知る、AI図形心理テスト", zh: "按选择图形的顺序认识自己的 AI 图形心理测试" },
    who: { ko: "나를 알고 싶은 누구나, 상담사·강사", en: "Anyone curious about themselves; counselors and instructors", ja: "自分を知りたい方、カウンセラー・講師", zh: "想了解自己的人、咨询师与讲师" },
    detail: {
      problem: {
        ko: "나를 돌아보고 싶어도 긴 검사는 부담스럽습니다. ShapeTest는 7문항, 약 3분이면 네 도형 중 어디에 가까운지 알려 줍니다. 상담사·강사는 ShapeTest Pro에서 그림 분석과 리포트를 정리합니다.",
        en: "Long personality tests are a burden. ShapeTest takes 7 questions and about 3 minutes to show which of four shapes you are closest to. Counselors and instructors use ShapeTest Pro for drawing analysis and reports.",
        ja: "自分を振り返りたくても、長い検査は負担です。ShapeTest は7問・約3分で、4つの図形のどれに近いかを教えてくれます。カウンセラー・講師は ShapeTest Pro で絵の分析とレポートをまとめます。",
        zh: "想了解自己，但冗长的测试让人望而却步。ShapeTest 只需 7 道题、约 3 分钟，就能告诉你最接近四种图形中的哪一种。咨询师和讲师可在 ShapeTest Pro 中整理绘画分析与报告。",
      },
      features: {
        ko: ["7문항 · 약 3분 · 무료 검사", "결과를 함께 이야기할 상담사·강사 찾기", "전문가용 ShapeTest Pro: 그림 분석과 리포트"],
        en: ["7 questions, about 3 minutes, free", "Find a counselor or instructor to talk through your result", "ShapeTest Pro for professionals: drawing analysis and reports"],
        ja: ["7問・約3分・無料", "結果を一緒に話せるカウンセラー・講師さがし", "専門家向け ShapeTest Pro：絵の分析とレポート"],
        zh: ["7 道题 · 约 3 分钟 · 免费", "寻找可以一起解读结果的咨询师和讲师", "专业版 ShapeTest Pro：绘画分析与报告"],
      },
    },
  },
  {
    slug: "mindsnap", name: same("MindSnap"), group: "mind", status: "live",
    url: "https://mindsnap.ylia.io", image: "/products/mindsnap.jpg",
    one: { ko: "감정·사진·목소리로 남기는 하루 기록", en: "A daily journal of feelings, photos and voice", ja: "気持ち・写真・声で残す一日の記録", zh: "用心情、照片和声音记录每一天" },
    who: { ko: "나를 돌보고 싶은 누구나", en: "Anyone who wants to look after themselves", ja: "自分をいたわりたいすべての方", zh: "想照顾好自己的每个人" },
  },
  {
    slug: "bible", name: { ko: "성경 길잡이", en: "Bible Guide", ja: "聖書ガイド", zh: "圣经向导" }, group: "mind", status: "beta",
    url: "https://bible.ylia.io", image: "/products/bible.jpg",
    one: { ko: "성경 66권을 처음 읽는 분 곁에 두는 길잡이", en: "A companion for first-time readers of the 66 books of the Bible", ja: "聖書66巻を初めて読む方のそばに置くガイド", zh: "陪伴初读圣经 66 卷的人的向导" },
    who: { ko: "성경을 처음 읽는 분", en: "First-time Bible readers", ja: "聖書を初めて読む方", zh: "初次阅读圣经的人" },
  },
  {
    slug: "church", name: { ko: "교회 찾기", en: "Church Finder", ja: "教会さがし", zh: "教会查找" }, group: "mind", status: "live",
    url: "https://church.ylia.io", image: "/products/church.jpg",
    one: { ko: "설교를 먼저 듣고 나에게 맞는 교회 찾기", en: "Listen to sermons first, then find the church that fits you", ja: "説教を先に聴いて、自分に合う教会をさがす", zh: "先听讲道，再找到适合自己的教会" },
    who: { ko: "교회를 찾는 분", en: "People looking for a church", ja: "教会を探している方", zh: "正在寻找教会的人" },
    detail: {
      problem: {
        ko: "교회를 고를 때 설교와 분위기를 미리 알기 어렵습니다. 교회 찾기는 내 주변 교회를 지도로 보여 주고, 교회 유튜브 설교를 먼저 들어 보게 합니다. 예배 시간과 교단은 교회가 직접 공개한 자료로 정리합니다.",
        en: "It is hard to know a church's sermons and atmosphere before you visit. Church Finder shows nearby churches on a map and lets you listen to their YouTube sermons first. Service times and denominations come from what each church has published itself.",
        ja: "教会を選ぶとき、説教や雰囲気を前もって知るのは難しいものです。教会さがしは近くの教会を地図で示し、教会のYouTube説教を先に聴けるようにします。礼拝時間と教派は、教会が自ら公開した情報でまとめています。",
        zh: "选择教会时，很难事先了解讲道和氛围。教会查找在地图上显示附近的教会，并让你先听教会的 YouTube 讲道。礼拜时间和宗派均整理自教会自己公开的资料。",
      },
      features: {
        ko: ["내 주변 교회를 지도와 목록으로", "교회 유튜브 설교를 바로 들어 보기", "운영자가 근거를 확인한 정보, 출처 함께 표시"],
        en: ["Nearby churches on a map and in a list", "Listen to church sermons on YouTube right away", "Information checked by our team, with sources shown"],
        ja: ["近くの教会を地図とリストで", "教会のYouTube説教をすぐに聴ける", "運営者が根拠を確認した情報、出典も表示"],
        zh: ["在地图和列表中查看附近教会", "直接收听教会的 YouTube 讲道", "运营者核实过的信息，并标注来源"],
      },
      app: { ko: "iOS · Android 앱 무료 (12월 25일 정식 공개)", en: "Free iOS & Android app (official launch Dec 25)", ja: "iOS・Android アプリ無料（12月25日正式公開）", zh: "免费 iOS 与 Android App（12 月 25 日正式发布）" },
    },
  },
  {
    slug: "dache", name: { ko: "다채", en: "Dache", ja: "Dache", zh: "Dache" }, group: "mind", status: "live",
    url: "https://www.dache.kr", image: "/products/dache.jpg",
    one: { ko: "가치관으로 만나는 프라이빗 결혼 매칭", en: "Private marriage matching based on shared values", ja: "価値観で出会うプライベート結婚マッチング", zh: "以价值观为基础的私密婚恋匹配" },
    who: { ko: "결혼을 준비하는 분", en: "People preparing for marriage", ja: "結婚を考えている方", zh: "正在准备结婚的人" },
  },
  {
    slug: "seepn", name: same("SEEPN"), group: "biz", status: "live",
    url: "https://seepn.me", image: "/products/seepn.jpg",
    one: { ko: "지도로 찾는 한국 공급사", en: "Find Korean suppliers on a map", ja: "地図で探す韓国のサプライヤー", zh: "在地图上查找韩国供应商" },
    who: { ko: "구매·조달 담당자, 공급사", en: "Buyers, procurement teams and suppliers", ja: "購買・調達担当者、サプライヤー", zh: "采购负责人与供应商" },
    detail: {
      problem: {
        ko: "필요한 공급사를 찾으려면 검색과 전화를 여러 번 해야 합니다. SEEPN은 한국 공급사를 지도 위에 모아 분야와 지역으로 바로 찾게 합니다. 공급사는 직접 입점해 회사를 알립니다.",
        en: "Finding the right supplier usually means many searches and calls. SEEPN puts Korean suppliers on a map so you can find them by field and region. Suppliers list themselves to introduce their company.",
        ja: "必要なサプライヤーを探すには、何度も検索や電話が必要です。SEEPN は韓国のサプライヤーを地図上に集め、分野と地域ですぐに探せるようにします。サプライヤーは自ら登録して会社を紹介します。",
        zh: "寻找合适的供应商往往需要反复搜索和打电话。SEEPN 把韩国供应商汇集在地图上，按领域和地区即可查找。供应商可自行入驻介绍公司。",
      },
      features: {
        ko: ["분야·지역으로 지도에서 공급사 찾기", "회사 소개와 연락처를 한 화면에", "공급사 직접 입점, 한국어·영어 화면"],
        en: ["Find suppliers on the map by field and region", "Company profile and contact on one screen", "Suppliers list themselves; Korean and English"],
        ja: ["分野・地域で地図からサプライヤーを探す", "会社紹介と連絡先をひとつの画面に", "サプライヤーが自ら登録、韓国語・英語対応"],
        zh: ["按领域和地区在地图上查找供应商", "公司介绍与联系方式一屏可见", "供应商自行入驻，支持韩语和英语"],
      },
    },
  },
  {
    slug: "find-korean-partners", name: same("Find Korean Partners"), group: "biz", status: "live",
    url: "https://findkoreanpartners.com", image: "/products/fkp.jpg",
    one: { ko: "해외 기업이 믿을 만한 한국 공급사를 찾고 직접 대화하는 곳", en: "Where companies abroad find trusted Korean suppliers and talk to them directly", ja: "海外企業が信頼できる韓国サプライヤーを見つけ、直接やり取りできる場所", zh: "海外企业寻找可信韩国供应商并直接沟通的平台" },
    who: { ko: "해외 바이어 · 영어·일본어", en: "Overseas buyers · English & Japanese", ja: "海外バイヤー・英語・日本語", zh: "海外买家 · 英语与日语" },
    detail: {
      problem: {
        ko: "해외 기업은 한국 공급사를 찾고 믿을 수 있는지 확인하기 어렵습니다. Find Korean Partners는 운영팀이 서류를 확인한 한국 기업을 영어로 보여 주고, 중개 없이 직접 견적을 요청하게 합니다.",
        en: "For companies abroad, finding Korean suppliers and knowing whom to trust is hard. Find Korean Partners shows Korean companies whose documents our team has checked, in English, and lets you request quotes directly with no middleman.",
        ja: "海外企業にとって、韓国のサプライヤーを探し、信頼できるかを確かめるのは簡単ではありません。Find Korean Partners は運営チームが書類を確認した韓国企業を英語で紹介し、仲介なしで直接見積もりを依頼できるようにします。",
        zh: "对海外企业来说，寻找韩国供应商并判断是否可信并不容易。Find Korean Partners 用英语展示经运营团队核实资料的韩国企业，无需中介即可直接询价。",
      },
      features: {
        ko: ["운영팀이 사업 서류와 회사 정보를 확인", "영어 회사·제품 소개, 메시지 한 번에 번역", "검색과 견적 요청 무료, 중개 없음"],
        en: ["Business documents and company details checked by our team", "Company and product pages in English; one-click message translation", "Free search and quote requests, no middleman"],
        ja: ["運営チームが事業書類と会社情報を確認", "英語の会社・製品紹介、メッセージはワンクリック翻訳", "検索と見積もり依頼は無料、仲介なし"],
        zh: ["运营团队核实营业资料与公司信息", "英文公司与产品介绍，消息一键翻译", "搜索和询价免费，无中介"],
      },
    },
  },
  {
    slug: "bookmaker", name: same("Bookmaker"), group: "tools", status: "live",
    url: "https://book.ylia.io", image: "/products/bookmaker.jpg",
    one: { ko: "원고 하나로 인쇄 PDF·표지·전자책까지", en: "One manuscript to print PDF, cover and e-book", ja: "原稿ひとつで印刷用PDF・表紙・電子書籍まで", zh: "一份书稿生成印刷 PDF、封面和电子书" },
    who: { ko: "책을 직접 내는 저자", en: "Authors who publish on their own", ja: "自分で本を出す著者", zh: "自行出版的作者" },
  },
  {
    slug: "ylia-studio", name: same("YLIA Studio"), group: "tools", status: "soon",
    one: { ko: "녹화·편집·자막을 한 번에, 쇼츠까지", en: "Record, edit and caption in one place — shorts included", ja: "録画・編集・字幕をひとつに、ショート動画まで", zh: "录制、剪辑、字幕一站完成，还能做短视频" },
    who: { ko: "영상 만드는 1인 창작자", en: "Solo video creators", ja: "ひとりで動画をつくるクリエイター", zh: "独立视频创作者" },
  },
];

export const BRANDS: { name: L; url: string; one: L }[] = [
  {
    name: { ko: "바라 평생교육원", en: "Bara Lifelong Learning Center", ja: "バラ生涯教育院", zh: "Bara 终身教育院" }, url: "https://bara-edu.kr",
    one: { ko: "직업교육·자격증·외국어·취미 강좌를 여는 평생교육원", en: "Courses in job skills, certificates, languages and hobbies", ja: "職業教育・資格・外国語・趣味の講座を開く生涯教育院", zh: "开设职业教育、证书、外语和兴趣课程" },
  },
  {
    name: { ko: "트루스앤미", en: "Truth & Me", ja: "Truth & Me", zh: "Truth & Me" }, url: "https://truthnme.com",
    one: { ko: "『도형심리 이론과 실제』를 펴내고 도형심리사 자격과정을 여는 출판사", en: "Publisher of a shape psychology textbook and its certificate course", ja: "図形心理の専門書を出版し、図形心理士の資格講座を開く出版社", zh: "出版图形心理学专著并开设图形心理师认证课程的出版社" },
  },
  {
    name: same("Paper Pick"), url: "https://paperpick.kr",
    one: { ko: "믿을 수 있는 A4 복사용지", en: "Reliable A4 copy paper", ja: "信頼できるA4コピー用紙", zh: "值得信赖的 A4 复印纸" },
  },
];

/* 출시 기록: 확인된 것만 적는다. 날짜가 지나면 '예정' 표시는 자동으로 사라진다. */
export type LogType = "launch" | "update" | "app";
export const LOG: { date: string; product: string; type: LogType; text: L }[] = [
  { date: "2026-12-25", product: "church", type: "app", text: { ko: "iOS · Android 앱 정식 공개", en: "iOS & Android app officially launched", ja: "iOS・Android アプリ正式公開", zh: "iOS 与 Android App 正式发布" } },
  { date: "2026-12-15", product: "seepn", type: "launch", text: { ko: "정식 오픈", en: "Official launch", ja: "正式オープン", zh: "正式上线" } },
  { date: "2026-12-15", product: "church", type: "update", text: { ko: "1.2 업데이트", en: "Version 1.2 update", ja: "バージョン1.2 アップデート", zh: "1.2 版本更新" } },
];

export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/* 제품 사이트로 나가는 링크: 제품 쪽에서도 ylia.io 유입을 셀 수 있게 표시를 붙인다 */
export function outboundUrl(url: string, place: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "ylia.io");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_content", place);
  return u.toString();
}
