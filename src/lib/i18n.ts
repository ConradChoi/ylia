/* ── 화면 문구 (4개 언어). 제품·브랜드·출시 기록 데이터는 site.ts ── */
export type Language = "ko" | "en" | "zh" | "ja";
export const LANGUAGES: { code: Language; label: string }[] = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "中文" },
];

export type InquiryType = "dev" | "ai" | "edu" | "partner" | "sourcing" | "other";
export const INQUIRY_TYPES: InquiryType[] = ["dev", "ai", "edu", "partner", "sourcing", "other"];

type TD = { t: string; d: string };
type QA = { q: string; a: string };

export interface Translation {
  meta: { title: string; description: string; ogLocale: string };
  nav: { products: string; work: string; about: string; log: string; buyers: string; contact: string; menu: string; close: string; language: string };
  common: { open: string; soon: string; viewAll: string; status: { live: string; beta: string; soon: string }; planned: string; forWhom: string; skip: string };
  groups: Record<"mind" | "biz" | "tools", { name: string; desc: string }>;
  home: {
    title: string; sub: string; ctaProducts: string; ctaWork: string;
    buyerBand: string; buyerCta: string;
    productsTitle: string; productsSub: string;
    makeTitle: string; makeSub: string; make: TD[];
    logTitle: string; logAll: string;
    workTitle: string; workSub: string; workAsk: string;
  };
  brands: { title: string; sub: string };
  band: { title: string; sub: string; cta: string };
  products: { title: string; sub: string; all: string; ctaTitle: string; ctaSub: string; ctaBtn: string };
  detail: { crumb: string; what: string; who: string; features: string; app: string; log: string; more: string; ctaTitle: string; ctaSub: string; ctaBtn: string; openSite: string; makeLike: string };
  work: {
    title: string; sub: string; areasTitle: string; ask: string;
    areas: Record<"dev" | "ai" | "edu" | "partner", { name: string; desc: string; proof: string }>;
    stepsTitle: string; steps: TD[]; faqTitle: string; faq: QA[];
    bandTitle: string; bandSub: string; cta: string;
  };
  about: {
    title: string; sub: string; nameTitle: string; nameBody: string;
    waysTitle: string; ways: TD[]; infoTitle: string;
    info: { company: string; ceo: string; reg: string; address: string; email: string; phone: string; hours: string };
    hoursValue: string; bandTitle: string; bandSub: string;
  };
  log: { title: string; sub: string; all: string; empty: string; types: { launch: string; update: string; app: string } };
  buyers: { eyebrow: string; title: string; sub: string; openFkp: string; talk: string; howTitle: string; how: TD[]; alsoTitle: string; seepn: string; bandTitle: string; bandSub: string };
  contact: {
    title: string; sub: string; typeLabel: string; typeRequired: string; types: Record<InquiryType, string>;
    fields: Record<"name" | "email" | "phone" | "company" | "message", { label: string; placeholder: string }>;
    optional: string; consent: string; consentNotice: { label: string; value: string }[]; consentAlert: string;
    submit: string; sending: string; successTitle: string; successSub: string; successCta: string; newInquiry: string; error: string;
    infoTitle: string; infoLabels: { email: string; phone: string; address: string; hours: string };
    addressValue: string; hoursValue: string; buyersNote: string;
  };
  footer: { tagline: string; company: string; privacy: string; biz: { company: string; ceo: string; reg: string; address: string } };
}

const ko: Translation = {
  meta: {
    title: "주식회사 일리아 — 직접 만들고 운영하는 제품 회사",
    description: "사람의 삶을 돕는 작은 제품을 직접 만들고 운영합니다. 그 방식 그대로 여러분의 제품도 함께 만듭니다.",
    ogLocale: "ko_KR",
  },
  nav: { products: "제품", work: "함께 만들기", about: "회사", log: "출시 기록", buyers: "Global Buyers", contact: "문의하기", menu: "메뉴 열기", close: "메뉴 닫기", language: "언어" },
  common: { open: "열어 보기", soon: "준비 중", viewAll: "전체 보기", status: { live: "운영 중", beta: "베타", soon: "준비 중" }, planned: "예정", forWhom: "누구를 위해", skip: "본문으로 건너뛰기" },
  groups: {
    mind: { name: "마음과 삶", desc: "마음을 살피고 삶의 큰 선택을 돕는 제품" },
    biz: { name: "비즈니스 연결", desc: "사려는 회사와 만드는 회사를 잇는 제품" },
    tools: { name: "만드는 사람의 도구", desc: "책과 영상을 혼자 만드는 사람을 위한 도구" },
  },
  home: {
    title: "사람의 삶을 돕는 작은 제품을 직접 만들고 운영합니다",
    sub: "기획부터 디자인·개발·운영까지 YLIA가 직접 합니다. 그 방식 그대로 여러분의 제품도 만듭니다.",
    ctaProducts: "제품 보기", ctaWork: "함께 만들기 문의",
    buyerBand: "Looking for reliable Korean suppliers?", buyerCta: "Find Korean Partners",
    productsTitle: "운영 중인 제품", productsSub: "모두 저희가 직접 만들고 매일 운영합니다.",
    makeTitle: "이렇게 만듭니다", makeSub: "작은 팀이 AI 도구와 함께, 처음부터 끝까지 한 손에서 만듭니다.",
    make: [
      { t: "작게 정하기", d: "누구의 어떤 불편을 풀지 한 문장으로 정하고, 꼭 필요한 기능만 고릅니다." },
      { t: "빠르게 만들기", d: "기획·디자인·개발을 한 흐름으로 이어 몇 주 안에 써 볼 수 있게 만듭니다." },
      { t: "직접 운영하기", d: "내놓은 뒤에도 직접 쓰고, 써 본 사람의 말을 듣고 고칩니다." },
    ],
    logTitle: "최근 출시 기록", logAll: "전체 기록",
    workTitle: "함께 만들기", workSub: "저희 제품을 만든 방식 그대로, 여러분의 일도 함께 만듭니다.", workAsk: "이 분야로 문의",
  },
  brands: { title: "함께하는 브랜드", sub: "YLIA가 함께 운영하거나 돕는 브랜드입니다." },
  band: { title: "어떤 일이든 먼저 이야기해 주세요", sub: "영업일 1일 안에 답합니다.", cta: "문의하기" },
  products: { title: "운영 중인 제품", sub: "저희가 직접 만들고 매일 운영하는 제품입니다. 써 보시면 저희가 어떻게 만드는지 보입니다.", all: "전체", ctaTitle: "이런 제품을 함께 만들고 싶으신가요?", ctaSub: "웹·앱 개발부터 AI 도입까지 같은 방식으로 만들어 드립니다.", ctaBtn: "함께 만들기 문의" },
  detail: { crumb: "제품", what: "어떤 문제를 푸나요", who: "누구를 위해", features: "할 수 있는 일", app: "앱", log: "이 제품의 출시 기록", more: "같은 묶음의 다른 제품", ctaTitle: "이 제품처럼 만들고 싶으신가요?", ctaSub: "만든 방식 그대로 함께 만들어 드립니다.", ctaBtn: "함께 만들기 문의", openSite: "사이트 열기", makeLike: "이런 제품 만들기 문의" },
  work: {
    title: "저희 제품을 만든 방식 그대로\n만들어 드립니다",
    sub: "기획부터 출시, 운영까지 한 팀이 맡습니다. 작게 만들어 먼저 보여 드리고, 써 보면서 고칩니다.",
    areasTitle: "맡을 수 있는 일", ask: "이 분야로 문의",
    areas: {
      dev: { name: "웹·앱 개발", desc: "서비스 웹사이트와 모바일 앱, 관리자 화면까지 만듭니다.", proof: "이렇게 만들었어요: 교회 찾기 웹·앱, MindSnap" },
      ai: { name: "AI 도입·자동화", desc: "업무에 AI를 붙이고, 사람이 반복하던 일을 줄입니다.", proof: "이렇게 만들었어요: ShapeTest AI 분석, YLIA Studio 자막" },
      edu: { name: "교육·강의", desc: "AI 활용과 1인 제작·창업 실무를 강의와 워크숍으로 가르칩니다.", proof: "함께하는 곳: 바라 평생교육원" },
      partner: { name: "제휴·투자", desc: "제품 제휴, 지원사업 협력, 공동 사업과 투자를 이야기합니다.", proof: "운영 중인 제품을 먼저 둘러보세요" },
    },
    stepsTitle: "진행 순서",
    steps: [
      { t: "이야기 나누기", d: "하려는 일과 지금 상황을 듣습니다." },
      { t: "범위·일정 제안", d: "무엇을 언제까지 만들지 글로 정리해 드립니다." },
      { t: "작게 먼저 보여 드리기", d: "핵심 화면부터 만들어 직접 써 보시게 합니다." },
      { t: "출시와 운영", d: "내놓은 뒤에도 고치고 돌봅니다." },
    ],
    faqTitle: "자주 묻는 질문",
    faq: [
      { q: "기간은 얼마나 걸리나요?", a: "만들 범위에 따라 다릅니다. 첫 상담 뒤 무엇을 언제까지 만들지 일정표를 글로 드리고, 핵심 화면은 가능한 한 빨리 먼저 보여 드립니다." },
      { q: "비용은 어떻게 정하나요?", a: "범위를 함께 정한 뒤 견적을 드립니다. 일의 성격에 따라 전체 금액으로 정하거나, 기간 단위로 정합니다. 상담과 견적은 비용이 들지 않습니다." },
      { q: "작은 일도 맡나요?", a: "네. 소개 페이지 하나, 지금 쓰는 서비스에 AI 기능 하나를 붙이는 일처럼 작은 일부터 맡습니다." },
      { q: "만든 뒤 운영도 맡길 수 있나요?", a: "네. 저희 제품을 직접 운영하듯, 출시 뒤 고치기·서버 관리·기능 추가를 이어서 맡을 수 있습니다." },
      { q: "해외 회사와도 일하나요?", a: "네. 영어로 상담할 수 있습니다." },
    ],
    bandTitle: "어떤 걸 만들고 싶으신가요?", bandSub: "짧게 적어 보내 주시면 이야기 나눌 시간을 잡겠습니다.", cta: "상담 신청하기",
  },
  about: {
    title: "작은 팀이 제품을\n직접 만들고 운영합니다",
    sub: "YLIA는 사람의 삶을 돕는 작은 제품을 직접 만들고 운영하는 회사입니다.",
    nameTitle: "Your Life Is Alive", nameBody: "YLIA는 Your Life Is Alive의 줄임말입니다. 한 사람의 하루가 조금 더 살아 있게 돕는 제품을 만들겠다는 뜻을 담았습니다.",
    waysTitle: "일하는 방식",
    ways: [
      { t: "직접 만들고 직접 씁니다", d: "남에게 권하기 전에 저희가 먼저 매일 씁니다." },
      { t: "작게 내고 자주 고칩니다", d: "완벽해질 때까지 기다리지 않고, 써 본 사람의 말을 듣고 고칩니다." },
      { t: "기록을 남깁니다", d: "언제 무엇을 내놓았는지 출시 기록에 그대로 적습니다." },
    ],
    infoTitle: "회사 정보",
    info: { company: "회사명", ceo: "대표", reg: "사업자등록번호", address: "주소", email: "이메일", phone: "전화", hours: "운영 시간" },
    hoursValue: "평일 09:00 - 18:00 (주말 휴무)",
    bandTitle: "함께 일해 보실래요?", bandSub: "만들고 싶은 것을 짧게 적어 보내 주세요.",
  },
  log: { title: "언제 무엇을 내놓았는지\n그대로 적습니다", sub: "새 제품과 큰 업데이트를 날짜순으로 남깁니다.", all: "전체", empty: "아직 기록이 없습니다.", types: { launch: "새 제품·오픈", update: "업데이트", app: "앱 출시" } },
  buyers: {
    eyebrow: "해외 바이어를 위해", title: "믿을 만한 한국 파트너를\n찾아 드립니다",
    sub: "Find Korean Partners에서 운영팀이 확인한 한국 제조사·서비스 기업을 찾고, 영어로 직접 대화하세요. 검색과 견적 요청은 무료입니다.",
    openFkp: "Find Korean Partners 열기", talk: "직접 문의하기", howTitle: "이렇게 진행됩니다",
    how: [
      { t: "찾기", d: "키워드·분야·지역으로 한국 공급사를 찾습니다." },
      { t: "비교하기", d: "회사 정보, 제품, 인증, 최소 주문 수량을 확인합니다." },
      { t: "직접 대화하기", d: "공급사에 바로 견적을 요청하고 영어로 이야기합니다." },
    ],
    alsoTitle: "YLIA가 함께 운영하는 서비스", seepn: "지도로 한국 공급사를 찾는 서비스",
    bandTitle: "직접 도움이 필요하신가요?", bandSub: "찾는 제품과 조건을 적어 보내 주시면 함께 찾아 드립니다.",
  },
  contact: {
    title: "무엇이든 편하게\n적어 주세요", sub: "함께 만들기, 제품, 제휴·투자, 해외 공급사 찾기 모두 이 양식으로 받습니다.",
    typeLabel: "문의 종류", typeRequired: "문의 종류를 골라 주세요.",
    types: { dev: "웹·앱 개발", ai: "AI 도입·자동화", edu: "교육·강의", partner: "제휴·투자", sourcing: "해외 공급사 찾기", other: "기타" },
    fields: {
      name: { label: "이름", placeholder: "홍길동" },
      email: { label: "이메일", placeholder: "name@company.com" },
      phone: { label: "연락처", placeholder: "010-0000-0000" },
      company: { label: "회사·기관", placeholder: "회사 또는 기관 이름" },
      message: { label: "내용", placeholder: "만들고 싶은 것, 일정, 궁금한 점을 적어 주세요" },
    },
    optional: "선택",
    consent: "문의를 위한 개인정보 수집·이용에 동의합니다. (필수)",
    consentNotice: [
      { label: "수집 목적", value: "문의 접수 및 답변" },
      { label: "수집 항목", value: "(필수) 이름, 이메일, 문의 종류, 문의 내용 / (선택) 연락처, 회사명" },
      { label: "보유 기간", value: "문의 처리 완료 후 1년간 보관 후 파기" },
      { label: "동의 거부", value: "동의를 거부할 수 있으며, 거부 시 문의 접수가 제한됩니다." },
    ],
    consentAlert: "개인정보 수집·이용에 동의해 주세요.",
    submit: "보내기", sending: "보내는 중…",
    successTitle: "문의를 받았어요", successSub: "영업일 1일 안에 답할게요.", successCta: "제품 둘러보기", newInquiry: "새 문의 쓰기",
    error: "보내지 못했어요. 잠시 뒤 다시 보내 주시거나 info@ylia.io로 메일을 보내 주세요.",
    infoTitle: "연락처", infoLabels: { email: "이메일", phone: "전화", address: "주소", hours: "운영 시간" },
    addressValue: "경기도 광명시 오리로 362 4층", hoursValue: "평일 09:00 - 18:00 (주말 휴무)",
    buyersNote: "해외 바이어는 영어로 적어 주셔도 됩니다.",
  },
  footer: { tagline: "Your Life Is Alive", company: "회사", privacy: "개인정보처리방침", biz: { company: "주식회사 일리아", ceo: "대표", reg: "사업자등록번호", address: "경기도 광명시 오리로 362 4층" } },
};

const en: Translation = {
  meta: {
    title: "YLIA Co., Ltd. — We build and run our own products",
    description: "YLIA builds and runs small products that help people live better. We can build yours the same way.",
    ogLocale: "en_US",
  },
  nav: { products: "Products", work: "Work with us", about: "About", log: "Launch log", buyers: "Global Buyers", contact: "Contact", menu: "Open menu", close: "Close menu", language: "Language" },
  common: { open: "Open", soon: "Coming soon", viewAll: "See all", status: { live: "Live", beta: "Beta", soon: "Coming soon" }, planned: "Planned", forWhom: "For", skip: "Skip to content" },
  groups: {
    mind: { name: "Mind & Life", desc: "Products that look after the mind and help with life's big choices" },
    biz: { name: "Business Connections", desc: "Products that connect buyers with the companies that make things" },
    tools: { name: "Tools for Makers", desc: "Tools for people who make books and videos on their own" },
  },
  home: {
    title: "We build and run small products\nthat help people live better",
    sub: "YLIA plans, designs, builds and runs every product itself. We can build yours the same way.",
    ctaProducts: "See our products", ctaWork: "Work with us",
    buyerBand: "Looking for reliable Korean suppliers?", buyerCta: "Find Korean Partners",
    productsTitle: "Products we run", productsSub: "We built every one of them, and we run them every day.",
    makeTitle: "How we build", makeSub: "A small team with AI tools, doing everything from start to finish.",
    make: [
      { t: "Start small", d: "We write down whose problem we solve in one sentence, and pick only what is needed." },
      { t: "Build fast", d: "Planning, design and development run as one flow, so you can try it within weeks." },
      { t: "Run it ourselves", d: "After launch we keep using it, listen to users and fix things." },
    ],
    logTitle: "Recent launches", logAll: "Full log",
    workTitle: "Work with us", workSub: "We build your product the same way we built ours.", workAsk: "Ask about this",
  },
  brands: { title: "Partner brands", sub: "Brands YLIA runs or supports." },
  band: { title: "Tell us what you have in mind", sub: "We reply within one business day.", cta: "Contact us" },
  products: { title: "Products we run", sub: "We built these products and run them every day. Try them and you will see how we work.", all: "All", ctaTitle: "Want a product like these?", ctaSub: "From web and apps to AI, we build it the same way.", ctaBtn: "Work with us" },
  detail: { crumb: "Products", what: "What it solves", who: "Who it is for", features: "What you can do", app: "App", log: "Launch log for this product", more: "More in this group", ctaTitle: "Want something like this?", ctaSub: "We will build it the way we built this one.", ctaBtn: "Work with us", openSite: "Open site", makeLike: "Build something like this" },
  work: {
    title: "We build yours the way\nwe built ours",
    sub: "One team takes it from planning to launch and beyond. We show you something small first, then improve it as you use it.",
    areasTitle: "What we can do", ask: "Ask about this",
    areas: {
      dev: { name: "Web & app development", desc: "Websites, mobile apps and admin tools.", proof: "We built: Church Finder web & app, MindSnap" },
      ai: { name: "AI adoption & automation", desc: "Add AI to your work and cut repetitive tasks.", proof: "We built: ShapeTest AI analysis, YLIA Studio captions" },
      edu: { name: "Training & lectures", desc: "Courses and workshops on using AI and building alone.", proof: "Partner: Bara Lifelong Learning Center" },
      partner: { name: "Partnership & investment", desc: "Product partnerships, joint projects and investment.", proof: "Take a look at our products first" },
    },
    stepsTitle: "How it goes",
    steps: [
      { t: "Talk", d: "We listen to what you want to do and where you are now." },
      { t: "Scope & schedule", d: "We write down what we will build and by when." },
      { t: "Show something small", d: "We build the key screens first so you can try them." },
      { t: "Launch & run", d: "We keep fixing and looking after it after launch." },
    ],
    faqTitle: "Questions",
    faq: [
      { q: "How long does it take?", a: "It depends on the scope. After the first talk we send a written schedule, and we show the key screens as early as we can." },
      { q: "How is the price set?", a: "We agree on the scope, then send a quote — either a fixed price or by time period, depending on the work. Talks and quotes are free." },
      { q: "Do you take small jobs?", a: "Yes. A single landing page or one AI feature in your current service is fine." },
      { q: "Can you run it after launch?", a: "Yes. Just as we run our own products, we can keep fixing, hosting and adding features." },
      { q: "Do you work with companies abroad?", a: "Yes. We can talk in English." },
    ],
    bandTitle: "What would you like to build?", bandSub: "Send us a few lines and we will set up a time to talk.", cta: "Request a talk",
  },
  about: {
    title: "A small team that builds\nand runs its own products",
    sub: "YLIA is a company that builds and runs small products that help people live better.",
    nameTitle: "Your Life Is Alive", nameBody: "YLIA stands for Your Life Is Alive. We make products that help one person's day feel a little more alive.",
    waysTitle: "How we work",
    ways: [
      { t: "We use what we make", d: "Before we recommend it to anyone, we use it every day ourselves." },
      { t: "Ship small, fix often", d: "We don't wait for perfect. We listen to users and fix things." },
      { t: "We keep a record", d: "What we launched and when goes into the launch log as it is." },
    ],
    infoTitle: "Company details",
    info: { company: "Company", ceo: "CEO", reg: "Business Reg. No.", address: "Address", email: "Email", phone: "Phone", hours: "Hours" },
    hoursValue: "Weekdays 09:00 - 18:00 KST",
    bandTitle: "Want to work together?", bandSub: "Send us a few lines about what you want to build.",
  },
  log: { title: "What we launched,\nand when", sub: "New products and major updates, in date order.", all: "All", empty: "Nothing here yet.", types: { launch: "Launch", update: "Update", app: "App release" } },
  buyers: {
    eyebrow: "For overseas buyers", title: "Find trusted partners\nin Korea",
    sub: "On Find Korean Partners, find Korean manufacturers and service companies checked by our team, and talk to them in English. Searching and quote requests are free.",
    openFkp: "Open Find Korean Partners", talk: "Talk to us", howTitle: "How it works",
    how: [
      { t: "Search", d: "Look up Korean suppliers by keyword, category or region." },
      { t: "Compare", d: "Check company details, products, certifications and minimum order quantities." },
      { t: "Talk directly", d: "Request a quote from the supplier and talk in English." },
    ],
    alsoTitle: "Also from YLIA", seepn: "Find Korean suppliers on a map",
    bandTitle: "Need a hand?", bandSub: "Tell us what you are looking for and we will help you find it.",
  },
  contact: {
    title: "Tell us anything", sub: "Projects, products, partnerships and supplier search — all through this form.",
    typeLabel: "Inquiry type", typeRequired: "Please choose an inquiry type.",
    types: { dev: "Web & app development", ai: "AI & automation", edu: "Training & lectures", partner: "Partnership & investment", sourcing: "Finding Korean suppliers", other: "Other" },
    fields: {
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "name@company.com" },
      phone: { label: "Phone", placeholder: "+1 000 000 0000" },
      company: { label: "Company", placeholder: "Company or organization" },
      message: { label: "Message", placeholder: "What you want to build, your schedule, any questions" },
    },
    optional: "optional",
    consent: "I agree to the collection and use of personal information for this inquiry. (Required)",
    consentNotice: [
      { label: "Purpose", value: "Receiving and responding to your inquiry" },
      { label: "Items", value: "(Required) name, email, inquiry type, message / (Optional) phone, company" },
      { label: "Retention", value: "Deleted 1 year after the inquiry is resolved" },
      { label: "Refusal", value: "You may refuse, but we cannot accept the inquiry without consent." },
    ],
    consentAlert: "Please agree to the collection and use of personal information.",
    submit: "Send", sending: "Sending…",
    successTitle: "We got your message", successSub: "We will reply within one business day.", successCta: "Browse products", newInquiry: "Write another",
    error: "We couldn't send it. Please try again shortly, or email info@ylia.io.",
    infoTitle: "Contact", infoLabels: { email: "Email", phone: "Phone", address: "Address", hours: "Hours" },
    addressValue: "4F, 362 Ori-ro, Gwangmyeong-si, Gyeonggi-do, Republic of Korea", hoursValue: "Weekdays 09:00 - 18:00 KST",
    buyersNote: "Writing in English is fine.",
  },
  footer: { tagline: "Your Life Is Alive", company: "Company", privacy: "Privacy Policy", biz: { company: "YLIA Co., Ltd.", ceo: "CEO Choi Jonghoon", reg: "Business Reg. No.", address: "4F, 362 Ori-ro, Gwangmyeong-si, Gyeonggi-do, Republic of Korea" } },
};

const ja: Translation = {
  meta: {
    title: "YLIA Co., Ltd. — 自社でつくり、自社で運営するプロダクト企業",
    description: "人の暮らしを支える小さなプロダクトを、自社でつくり運営しています。同じやり方で、あなたのプロダクトもつくります。",
    ogLocale: "ja_JP",
  },
  nav: { products: "プロダクト", work: "一緒につくる", about: "会社", log: "リリース記録", buyers: "Global Buyers", contact: "お問い合わせ", menu: "メニューを開く", close: "メニューを閉じる", language: "言語" },
  common: { open: "見てみる", soon: "準備中", viewAll: "すべて見る", status: { live: "運営中", beta: "ベータ", soon: "準備中" }, planned: "予定", forWhom: "対象", skip: "本文へ移動" },
  groups: {
    mind: { name: "こころと暮らし", desc: "こころを見つめ、人生の大きな選択を支えるプロダクト" },
    biz: { name: "ビジネスをつなぐ", desc: "買いたい会社と、つくる会社をつなぐプロダクト" },
    tools: { name: "つくる人の道具", desc: "本や動画をひとりでつくる人のための道具" },
  },
  home: {
    title: "人の暮らしを支える小さなプロダクトを、自社でつくり運営しています",
    sub: "企画からデザイン・開発・運営まで、YLIAが自ら手がけます。同じやり方で、あなたのプロダクトもつくります。",
    ctaProducts: "プロダクトを見る", ctaWork: "一緒につくる相談",
    buyerBand: "信頼できる韓国のサプライヤーをお探しですか？", buyerCta: "Find Korean Partners",
    productsTitle: "運営中のプロダクト", productsSub: "すべて私たちがつくり、毎日運営しています。",
    makeTitle: "つくり方", makeSub: "小さなチームがAIツールとともに、最初から最後まで一貫してつくります。",
    make: [
      { t: "小さく決める", d: "誰のどんな不便を解くかを一文で決め、本当に必要な機能だけを選びます。" },
      { t: "すばやくつくる", d: "企画・デザイン・開発をひとつの流れでつなぎ、数週間で試せる形にします。" },
      { t: "自分たちで運営する", d: "リリース後も自ら使い、使った人の声を聞いて直します。" },
    ],
    logTitle: "最近のリリース", logAll: "すべての記録",
    workTitle: "一緒につくる", workSub: "私たちのプロダクトと同じやり方で、あなたの仕事も一緒につくります。", workAsk: "この分野で相談",
  },
  brands: { title: "パートナーブランド", sub: "YLIAが運営、または支援しているブランドです。" },
  band: { title: "まずはお気軽にご相談ください", sub: "1営業日以内にご返信します。", cta: "お問い合わせ" },
  products: { title: "運営中のプロダクト", sub: "私たちがつくり、毎日運営しているプロダクトです。使ってみれば、私たちのつくり方が見えてきます。", all: "すべて", ctaTitle: "こんなプロダクトを一緒につくりませんか？", ctaSub: "Web・アプリ開発からAI導入まで、同じやり方でつくります。", ctaBtn: "一緒につくる相談" },
  detail: { crumb: "プロダクト", what: "どんな課題を解くか", who: "対象", features: "できること", app: "アプリ", log: "このプロダクトのリリース記録", more: "同じグループのプロダクト", ctaTitle: "このようなプロダクトをつくりたいですか？", ctaSub: "同じやり方で一緒につくります。", ctaBtn: "一緒につくる相談", openSite: "サイトを開く", makeLike: "同じようなものをつくる相談" },
  work: {
    title: "私たちのプロダクトと同じやり方で\nつくります",
    sub: "企画からリリース、運営までひとつのチームが担当します。小さくつくって先にお見せし、使いながら直します。",
    areasTitle: "お引き受けできること", ask: "この分野で相談",
    areas: {
      dev: { name: "Web・アプリ開発", desc: "サービスサイト、モバイルアプリ、管理画面までつくります。", proof: "実績: 教会さがし Web・アプリ、MindSnap" },
      ai: { name: "AI導入・自動化", desc: "業務にAIを組み込み、繰り返し作業を減らします。", proof: "実績: ShapeTest AI分析、YLIA Studio 字幕" },
      edu: { name: "教育・講義", desc: "AI活用とひとりでつくる実務を、講義とワークショップで教えます。", proof: "連携先: バラ生涯教育院" },
      partner: { name: "提携・投資", desc: "プロダクト提携、共同事業、投資についてお話しします。", proof: "まずは運営中のプロダクトをご覧ください" },
    },
    stepsTitle: "進め方",
    steps: [
      { t: "お話しする", d: "やりたいことと今の状況をうかがいます。" },
      { t: "範囲・日程のご提案", d: "何をいつまでにつくるかを文書でまとめます。" },
      { t: "小さく先にお見せする", d: "主要画面からつくり、実際に使っていただきます。" },
      { t: "リリースと運営", d: "リリース後も直し、見守ります。" },
    ],
    faqTitle: "よくある質問",
    faq: [
      { q: "期間はどのくらいですか？", a: "範囲によって異なります。最初のご相談の後、何をいつまでにつくるかのスケジュールを文書でお送りし、主要画面はできるだけ早くお見せします。" },
      { q: "費用はどう決めますか？", a: "範囲を一緒に決めてからお見積もりします。内容に応じて総額、または期間単位で決めます。ご相談とお見積もりは無料です。" },
      { q: "小さな仕事も引き受けますか？", a: "はい。紹介ページひとつ、今のサービスにAI機能をひとつ加えるといった小さな仕事からお引き受けします。" },
      { q: "リリース後の運営も任せられますか？", a: "はい。自社プロダクトと同じように、修正・サーバー管理・機能追加を続けてお引き受けできます。" },
      { q: "海外の会社とも仕事をしますか？", a: "はい。英語でご相談いただけます。" },
    ],
    bandTitle: "何をつくりたいですか？", bandSub: "短くお送りいただければ、お話しする時間を調整します。", cta: "相談を申し込む",
  },
  about: {
    title: "小さなチームが\nプロダクトをつくり、運営しています",
    sub: "YLIAは、人の暮らしを支える小さなプロダクトを自社でつくり運営する会社です。",
    nameTitle: "Your Life Is Alive", nameBody: "YLIAは Your Life Is Alive の略です。ひとりの一日が少しでも生き生きとするようなプロダクトをつくる、という思いを込めました。",
    waysTitle: "働き方",
    ways: [
      { t: "自分たちでつくり、自分たちで使う", d: "人にすすめる前に、まず私たちが毎日使います。" },
      { t: "小さく出して、こまめに直す", d: "完璧を待たず、使った人の声を聞いて直します。" },
      { t: "記録を残す", d: "いつ何をリリースしたか、そのままリリース記録に残します。" },
    ],
    infoTitle: "会社情報",
    info: { company: "会社名", ceo: "代表", reg: "事業者登録番号", address: "所在地", email: "メール", phone: "電話", hours: "営業時間" },
    hoursValue: "平日 09:00 - 18:00（韓国時間）",
    bandTitle: "一緒に仕事をしませんか？", bandSub: "つくりたいものを短くお送りください。",
  },
  log: { title: "いつ何をリリースしたか、\nそのまま記録します", sub: "新しいプロダクトと大きなアップデートを日付順に残します。", all: "すべて", empty: "まだ記録がありません。", types: { launch: "公開", update: "アップデート", app: "アプリ公開" } },
  buyers: {
    eyebrow: "海外バイヤーの方へ", title: "信頼できる韓国のパートナーを\n見つけましょう",
    sub: "Find Korean Partners では、運営チームが確認した韓国の製造・サービス企業を探し、英語で直接やり取りできます。検索と見積もり依頼は無料です。",
    openFkp: "Find Korean Partners を開く", talk: "直接相談する", howTitle: "使い方",
    how: [
      { t: "探す", d: "キーワード・分野・地域で韓国のサプライヤーを探します。" },
      { t: "比べる", d: "会社情報、製品、認証、最小注文数量を確認します。" },
      { t: "直接やり取りする", d: "サプライヤーに見積もりを依頼し、英語で話します。" },
    ],
    alsoTitle: "YLIAが運営するサービス", seepn: "地図で韓国のサプライヤーを探すサービス",
    bandTitle: "直接のサポートが必要ですか？", bandSub: "探している製品と条件をお送りいただければ、一緒にお探しします。",
  },
  contact: {
    title: "なんでもお気軽に\nお書きください", sub: "共同開発、プロダクト、提携・投資、韓国サプライヤー探し、すべてこのフォームで受け付けます。",
    typeLabel: "お問い合わせの種類", typeRequired: "お問い合わせの種類を選んでください。",
    types: { dev: "Web・アプリ開発", ai: "AI導入・自動化", edu: "教育・講義", partner: "提携・投資", sourcing: "韓国サプライヤー探し", other: "その他" },
    fields: {
      name: { label: "お名前", placeholder: "山田 太郎" },
      email: { label: "メールアドレス", placeholder: "name@company.com" },
      phone: { label: "電話番号", placeholder: "+81 00-0000-0000" },
      company: { label: "会社・団体名", placeholder: "会社または団体名" },
      message: { label: "内容", placeholder: "つくりたいもの、日程、ご質問をお書きください" },
    },
    optional: "任意",
    consent: "お問い合わせのための個人情報の収集・利用に同意します。（必須）",
    consentNotice: [
      { label: "収集目的", value: "お問い合わせの受付および回答" },
      { label: "収集項目", value: "（必須）お名前、メールアドレス、お問い合わせの種類、内容 /（任意）電話番号、会社名" },
      { label: "保有期間", value: "対応完了後1年間保管し、その後破棄" },
      { label: "同意の拒否", value: "同意を拒否できますが、その場合お問い合わせを受け付けできません。" },
    ],
    consentAlert: "個人情報の収集・利用に同意してください。",
    submit: "送信する", sending: "送信中…",
    successTitle: "お問い合わせを受け付けました", successSub: "1営業日以内にご返信します。", successCta: "プロダクトを見る", newInquiry: "新しく書く",
    error: "送信できませんでした。しばらくしてから再度お試しいただくか、info@ylia.io へメールをお送りください。",
    infoTitle: "連絡先", infoLabels: { email: "メール", phone: "電話", address: "所在地", hours: "営業時間" },
    addressValue: "京畿道光明市梧里路362 4階（韓国）", hoursValue: "平日 09:00 - 18:00（韓国時間）",
    buyersNote: "英語でのお問い合わせも歓迎します。",
  },
  footer: { tagline: "Your Life Is Alive", company: "会社", privacy: "プライバシーポリシー", biz: { company: "YLIA Co., Ltd.", ceo: "代表 Choi Jonghoon", reg: "事業者登録番号", address: "京畿道光明市梧里路362 4階（韓国）" } },
};

const zh: Translation = {
  meta: {
    title: "YLIA Co., Ltd. — 自己打造、自己运营产品的公司",
    description: "我们自己打造并运营帮助人们生活的小产品。也可以用同样的方式为您打造产品。",
    ogLocale: "zh_CN",
  },
  nav: { products: "产品", work: "合作开发", about: "公司", log: "发布记录", buyers: "Global Buyers", contact: "联系我们", menu: "打开菜单", close: "关闭菜单", language: "语言" },
  common: { open: "去看看", soon: "筹备中", viewAll: "查看全部", status: { live: "运营中", beta: "测试版", soon: "筹备中" }, planned: "计划", forWhom: "适合", skip: "跳到正文" },
  groups: {
    mind: { name: "心灵与生活", desc: "关照内心、帮助人生重要选择的产品" },
    biz: { name: "商业连接", desc: "连接采购方与生产方的产品" },
    tools: { name: "创作者工具", desc: "为独自制作书籍和视频的人准备的工具" },
  },
  home: {
    title: "我们自己打造并运营帮助人们生活的小产品",
    sub: "从策划、设计、开发到运营，全部由 YLIA 亲自完成。我们也可以用同样的方式为您打造产品。",
    ctaProducts: "查看产品", ctaWork: "咨询合作开发",
    buyerBand: "正在寻找可靠的韩国供应商吗？", buyerCta: "Find Korean Partners",
    productsTitle: "运营中的产品", productsSub: "全部由我们亲自打造，每天亲自运营。",
    makeTitle: "我们这样打造产品", makeSub: "小团队借助 AI 工具，从头到尾一手完成。",
    make: [
      { t: "从小处定义", d: "用一句话说清要解决谁的什么问题，只选必要的功能。" },
      { t: "快速打造", d: "策划、设计、开发一气呵成，几周内即可试用。" },
      { t: "亲自运营", d: "上线后继续亲自使用，倾听用户意见并持续改进。" },
    ],
    logTitle: "最近发布", logAll: "全部记录",
    workTitle: "合作开发", workSub: "用打造我们自己产品的方式，与您一起打造。", workAsk: "咨询此领域",
  },
  brands: { title: "合作品牌", sub: "YLIA 运营或支持的品牌。" },
  band: { title: "欢迎先和我们聊聊", sub: "我们会在1个工作日内回复。", cta: "联系我们" },
  products: { title: "运营中的产品", sub: "这些产品由我们亲自打造并每天运营。用一用，就能看到我们的做法。", all: "全部", ctaTitle: "想打造这样的产品吗？", ctaSub: "从网站、App 开发到 AI 导入，我们用同样的方式完成。", ctaBtn: "咨询合作开发" },
  detail: { crumb: "产品", what: "解决什么问题", who: "适合谁", features: "可以做什么", app: "App", log: "本产品的发布记录", more: "同组的其他产品", ctaTitle: "想做类似的产品吗？", ctaSub: "我们会用同样的方式与您一起打造。", ctaBtn: "咨询合作开发", openSite: "打开网站", makeLike: "咨询类似产品" },
  work: {
    title: "用打造我们产品的方式\n为您打造",
    sub: "从策划到上线和运营，由一个团队负责。先做出小版本给您看，再边用边改。",
    areasTitle: "我们可以做的事", ask: "咨询此领域",
    areas: {
      dev: { name: "网站与 App 开发", desc: "服务网站、移动 App 以及管理后台。", proof: "案例：教会查找网站与 App、MindSnap" },
      ai: { name: "AI 导入与自动化", desc: "把 AI 接入业务，减少重复工作。", proof: "案例：ShapeTest AI 分析、YLIA Studio 字幕" },
      edu: { name: "教育与讲座", desc: "通过课程和工作坊讲授 AI 应用与独立创作实务。", proof: "合作机构：Bara 终身教育院" },
      partner: { name: "合作与投资", desc: "产品合作、共同项目与投资洽谈。", proof: "欢迎先看看我们运营中的产品" },
    },
    stepsTitle: "合作流程",
    steps: [
      { t: "沟通", d: "了解您想做的事和目前的情况。" },
      { t: "范围与日程", d: "以书面形式整理要做什么、何时完成。" },
      { t: "先做小版本", d: "先做核心页面，让您亲自试用。" },
      { t: "上线与运营", d: "上线后继续修改和维护。" },
    ],
    faqTitle: "常见问题",
    faq: [
      { q: "需要多长时间？", a: "取决于范围。首次沟通后我们会提供书面日程，并尽早展示核心页面。" },
      { q: "费用如何确定？", a: "先一起确定范围，再提供报价。根据工作性质，按总价或按周期计费。咨询和报价免费。" },
      { q: "小项目也接吗？", a: "接。一个介绍页面，或为现有服务加一个 AI 功能，这样的小项目也可以。" },
      { q: "上线后可以委托运营吗？", a: "可以。就像运营我们自己的产品一样，可以继续负责修改、服务器管理和功能新增。" },
      { q: "也和海外公司合作吗？", a: "是的，可以用英语沟通。" },
    ],
    bandTitle: "您想打造什么？", bandSub: "简单写几句发给我们，我们会安排时间沟通。", cta: "申请咨询",
  },
  about: {
    title: "一个小团队\n亲自打造并运营产品",
    sub: "YLIA 是一家亲自打造并运营帮助人们生活的小产品的公司。",
    nameTitle: "Your Life Is Alive", nameBody: "YLIA 是 Your Life Is Alive 的缩写，寓意打造让每个人的一天都更有活力的产品。",
    waysTitle: "我们的工作方式",
    ways: [
      { t: "自己做，自己用", d: "在推荐给别人之前，我们自己每天都在用。" },
      { t: "小步发布，经常改进", d: "不等完美，倾听用户意见并持续改进。" },
      { t: "留下记录", d: "什么时候发布了什么，都如实写进发布记录。" },
    ],
    infoTitle: "公司信息",
    info: { company: "公司名称", ceo: "代表", reg: "营业执照号", address: "地址", email: "邮箱", phone: "电话", hours: "营业时间" },
    hoursValue: "工作日 09:00 - 18:00（韩国时间）",
    bandTitle: "想一起合作吗？", bandSub: "请简单写下您想打造的东西。",
  },
  log: { title: "什么时候发布了什么，\n如实记录", sub: "按日期记录新产品和重要更新。", all: "全部", empty: "暂无记录。", types: { launch: "上线", update: "更新", app: "App 发布" } },
  buyers: {
    eyebrow: "致海外买家", title: "寻找值得信赖的\n韩国合作伙伴",
    sub: "在 Find Korean Partners 上，查找经运营团队核实的韩国制造与服务企业，并用英语直接沟通。搜索和询价免费。",
    openFkp: "打开 Find Korean Partners", talk: "直接咨询", howTitle: "使用方式",
    how: [
      { t: "查找", d: "按关键词、类别或地区查找韩国供应商。" },
      { t: "比较", d: "查看公司信息、产品、认证和最小起订量。" },
      { t: "直接沟通", d: "直接向供应商询价，并用英语沟通。" },
    ],
    alsoTitle: "YLIA 运营的其他服务", seepn: "在地图上查找韩国供应商",
    bandTitle: "需要直接帮助吗？", bandSub: "告诉我们您要找的产品和条件，我们帮您一起找。",
  },
  contact: {
    title: "有任何问题\n欢迎留言", sub: "合作开发、产品、合作与投资、寻找韩国供应商，都可以通过此表单联系。",
    typeLabel: "咨询类型", typeRequired: "请选择咨询类型。",
    types: { dev: "网站与 App 开发", ai: "AI 导入与自动化", edu: "教育与讲座", partner: "合作与投资", sourcing: "寻找韩国供应商", other: "其他" },
    fields: {
      name: { label: "姓名", placeholder: "您的姓名" },
      email: { label: "邮箱", placeholder: "name@company.com" },
      phone: { label: "电话", placeholder: "+86 000 0000 0000" },
      company: { label: "公司/机构", placeholder: "公司或机构名称" },
      message: { label: "内容", placeholder: "想做的东西、日程和问题" },
    },
    optional: "选填",
    consent: "我同意为咨询目的收集和使用个人信息。（必填）",
    consentNotice: [
      { label: "收集目的", value: "受理并回复咨询" },
      { label: "收集项目", value: "（必填）姓名、邮箱、咨询类型、咨询内容 /（选填）电话、公司名称" },
      { label: "保存期限", value: "咨询处理完毕后保存1年，之后销毁" },
      { label: "拒绝同意", value: "您可以拒绝同意，但拒绝后将无法受理咨询。" },
    ],
    consentAlert: "请同意收集和使用个人信息。",
    submit: "发送", sending: "发送中…",
    successTitle: "已收到您的咨询", successSub: "我们会在1个工作日内回复。", successCta: "看看产品", newInquiry: "再写一条",
    error: "发送失败。请稍后再试，或发送邮件至 info@ylia.io。",
    infoTitle: "联系方式", infoLabels: { email: "邮箱", phone: "电话", address: "地址", hours: "营业时间" },
    addressValue: "韩国京畿道光明市梧里路362, 4楼", hoursValue: "工作日 09:00 - 18:00（韩国时间）",
    buyersNote: "也可以用英语填写。",
  },
  footer: { tagline: "Your Life Is Alive", company: "公司", privacy: "隐私政策", biz: { company: "YLIA Co., Ltd.", ceo: "代表 Choi Jonghoon", reg: "营业执照号", address: "韩国京畿道光明市梧里路362, 4楼" } },
};

export const translations: Record<Language, Translation> = { ko, en, ja, zh };
