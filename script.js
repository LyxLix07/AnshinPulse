/* ==========================================================================
   AnshinPulse JavaScript (Includes Dynamic Multilingual Translations)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Multilingual Translation Dictionary
    const translations = {
    en: {
        nav_overview: "Overview",
        nav_features: "Features",
        nav_privacy: "Privacy",
        nav_faq: "Support",
        btn_get: "Get App",
        hero_eyebrow: "AnshinPulse for iOS & Android",
        hero_title: "Living in Japan solo.<br><span class=\"hero-gradient\">Never truly unmonitored.</span>",
        hero_subtext: "AnshinPulse quietly tracks phone inactivity. If you don't unlock or touch your device within your chosen window, it automatically alerts your family back home and dispatches official local emergency notifications in Japan.",
        btn_download: "Download Free",
        hero_learn: "Learn how it works",
        widget_status: "Resets automatically upon phone interaction",
        widget_btn: "Simulate Touch",
        alert_title: "Escalation Pipeline Active",
        alert_sub: "1. Family Contact ➔ 2. Local Officials",
        bento_eyebrow: "Engineered for Peace of Mind",
        bento_title: "Intelligent protection.<br>Zero effort required.",
        bento1_title: "Smart Inactivity Engine",
        bento1_desc: "Choose a threshold from 12 to 48 hours. Everyday actions—unlocking screen, typing, or moving your phone—quietly reset your timer in the background.",
        bento2_title: "Local Official Relay",
        bento2_desc: "Pre-set your Ward Office (Kuyakusho), Embassy, or Japanese emergency contacts so assistance reaches your apartment door.",
        bento3_title: "LINE & WhatsApp",
        bento3_desc: "Instant automatic alerts sent overseas to family via WhatsApp/SMS, and locally in Japan via LINE.",
        bento4_title: "Bilingual Rescue Pass",
        bento4_desc: "Automatically generates a Japanese-English medical and address document for first responders and police upon alert trigger.",
        priv_title: "Privacy isn't optional.<br>It's built in from day one.",
        priv_desc: "AnshinPulse does not read your messages, track your daily location, or monitor your app usage. Inactivity detection operates entirely on your physical device using local hardware sensors.",
        faq_title: "Frequently Asked Questions",
        q1: "How does AnshinPulse verify I am safe?",
        a1: "AnshinPulse checks for standard hardware triggers such as screen unlocks, device movement (accelerometer), and charging connections to refresh your safety timer automatically.",
        q2: "Who gets notified if my timer expires?",
        a2: "The app escalates alerts in stages: first ringing your phone loudly, then notifying designated family members overseas, and finally sending alert logs to registered local Japanese emergency authorities or ward offices.",
        q3: "What if I forget my phone while sleeping or traveling?",
        a3: "You can easily toggle 'Pause / Travel Mode' with one tap before long flights or vacations to temporarily stop the safety timer.",
        cta_title: "Peace of mind for living in Japan.",
        cta_sub: "Available now on iOS and Android. Free for foreign residents.",
        footer_note: "AnshinPulse is designed as a safety support application for foreign nationals residing in Japan. It does not replace national 110 (Police) or 119 (Fire/Ambulance) primary emergency response services."
    },
    ja: {
        nav_overview: "概要",
        nav_features: "機能",
        nav_privacy: "プライバシー",
        nav_faq: "サポート",
        btn_get: "アプリを入手",
        hero_eyebrow: "AnshinPulse iOS / Android対応",
        hero_title: "日本での一人暮らし。<br><span class=\"hero-gradient\">孤独や万が一の不安をゼロに。</span>",
        hero_subtext: "一定時間スマホの操作がない場合、アプリが自動で異変を検知。本人確認の後に応答がない場合、海外のご家族や日本の役所・緊急連絡機関へ自動通報します。",
        btn_download: "無料ダウンロード",
        hero_learn: "仕組みを詳しく見る",
        widget_status: "スマホを操作すると自動でリセットされます",
        widget_btn: "タッチを試す",
        alert_title: "緊急エスカレーション稼働中",
        alert_sub: "1. ご家族 ➔ 2. 自治体・警察窓口",
        bento_eyebrow: "安心のための先進設計",
        bento_title: "高度な自動保護機能。<br>日常の手間は一切ありません。",
        bento1_title: "無操作検知エンジン",
        bento1_desc: "12〜48時間からタイマーを選択。画面ロック解除や移動などの日常操作で自動的にタイマーがリセットされます。",
        bento2_title: "自治体・関係機関連携",
        bento2_desc: "お住まいの区役所（社会福祉課）、大使館、管理会社の連絡先を登録し、迅速な現地確認につなげます。",
        bento3_title: "LINE & 海外SMS/WhatsApp",
        bento3_desc: "海外のご家族へはWhatsAppやSMSで、日本の友人や関係者へはLINEで即座にSOSを送信します。",
        bento4_title: "日英バイリンガル救急カード",
        bento4_desc: "発動時、日本の警察や救急隊が確認できる日本語・英語表記の緊急情報カードを自動生成します。",
        priv_title: "プライバシー保護は前提条件です。",
        priv_desc: "個人メッセージや閲覧履歴を監視することはありません。端末のセンサー情報のみを使用し、すべてのデータはデバイス内で安全に処理されます。",
        faq_title: "よくある質問",
        q1: "無操作検知はどのように機能しますか？",
        a1: "画面のロック解除、加速度センサー（持ち上げ検出）、充電完了などのシステムシグナルを自動検知してタイマーを更新します。",
        q2: "タイマーが切れた場合、どこに通知されますか？",
        a2: "まず大音量アラームで本人確認を行い、応答がない場合は海外のご家族、最終的に登録された日本の自治体や緊急窓口へ連絡されます。",
        q3: "旅行中や就寝時に誤作動しませんか？",
        a3: "一時帰国や長時間フライトの際は、ワンタップで「旅行・一時停止モード」に切り替えることができます。",
        cta_title: "日本での生活に、確かな安心を。",
        cta_sub: "iOS・Android対応。在留外国人の方は無料でお使いいただけます。",
        footer_note: "AnshinPulseは在留外国人のための安全支援アプリです。警察（110番）や消防・救急（119番）の直接的な代替となるものではありません。"
    },
    'zh-CN': {
        nav_overview: "概览",
        nav_features: "功能",
        nav_privacy: "隐私",
        nav_faq: "支持",
        btn_get: "获取应用",
        hero_eyebrow: "AnshinPulse 支持 iOS 与 Android",
        hero_title: "独自在日生活。<br><span class=\"hero-gradient\">突发意外，也能被及时获救。</span>",
        hero_subtext: "若您在设定时间内未解锁或操作手机，AnshinPulse将自动判断异常。若本人未确认安全，将立即通知海外家属及日本当地官方紧急救援部门。",
        btn_download: "免费下载",
        hero_learn: "了解工作原理",
        widget_status: "操作手机即可自动重置倒计时",
        widget_btn: "模拟触摸操作",
        alert_title: "紧急求助流程已激活",
        alert_sub: "1. 联系家属 ➔ 2. 通知当地役所/机构",
        bento_eyebrow: "为安心而设计的保护体系",
        bento_title: "智能无感保护。<br>无需繁琐设定。",
        bento1_title: "智能无操作引擎",
        bento1_desc: "支持自定义 12 至 48 小时时限。日常解锁屏幕、打字或移动手机即可在后台自动重置计时。",
        bento2_title: "日本本地役所直连",
        bento2_desc: "预设居住地区役所（Kuyakusho）、大使馆或房屋管理公司信息，确保救援人员能准确前往您的住所。",
        bento3_title: "LINE 与 WhatsApp 联动",
        bento3_desc: "通过 WhatsApp / 短信给海外家属发送预警，同时通过 LINE 提醒在日联系人。",
        bento4_title: "双语紧急救助卡",
        bento4_desc: "触发警报时可一键生成中日双语医疗及居住信息卡，方便日本急救人员第一时间了解情况。",
        priv_title: "隐私从一开始就是核心。",
        priv_desc: "我们绝不收集您的聊天记录或浏览历史。所有无操作检测均完全在您的手机本地设备上安全运行。",
        faq_title: "常见问题",
        q1: "应用如何确认我的安全？",
        a1: "应用通过识别屏幕解锁、手机加速度传感器（拿起动作）及充电状态来自动刷新安全计时器。",
        q2: "如果计时器归零，会通知谁？",
        a2: "系统会先发出响亮警报询问本人，若未得到回应，将先通知海外家属，再同步给登记的日本本地官方求助渠道。",
        q3: "回国或旅行时如何防止误报？",
        a3: "您可以在乘机或度假前一键开启“休眠/旅行模式”，随时暂停安全计时。",
        cta_title: "独居日本，无后顾之忧。",
        cta_sub: "已在 iOS 和 Android 上线。对在日外籍人士免费提供。",
        footer_note: "AnshinPulse 旨在为在日外籍人士提供安全辅助支持，不可直接替代日本 110（警察）或 119（消防急救）紧急呼叫服务。"
    },
    'zh-TW': {
        nav_overview: "概覽",
        nav_features: "功能",
        nav_privacy: "隱私",
        nav_faq: "支援",
        btn_get: "取得應用",
        hero_eyebrow: "AnshinPulse 支援 iOS 與 Android",
        hero_title: "獨自在日生活。<br><span class=\"hero-gradient\">突發意外，也能被及時獲救。</span>",
        hero_subtext: "若您在設定時間內未解鎖或操作手機，AnshinPulse將自動判斷異常。若本人未確認安全，將立即通知海外家屬及日本當地官方緊急救援部門。",
        btn_download: "免費下載",
        hero_learn: "了解工作原理",
        widget_status: "操作手機即可自動重置倒數計時",
        widget_btn: "模擬觸控操作",
        alert_title: "緊急求助流程已激活",
        alert_sub: "1. 聯繫家屬 ➔ 2. 通知當地役所/機構",
        bento_eyebrow: "為安心而設計的保護體系",
        bento_title: "智能無感保護。<br>無需繁瑣設定。",
        bento1_title: "智能無操作引擎",
        bento1_desc: "支援自訂 12 至 48 小時時限。日常解鎖螢幕、打字或移動手機即可在背景自動重置計時。",
        bento2_title: "日本本地役所直連",
        bento2_desc: "預設居住地區役所（Kuyakusho）、大使館或房屋管理公司資訊，確保救援人員能準確前往您的住所。",
        bento3_title: "LINE 與 WhatsApp 聯動",
        bento3_desc: "透過 WhatsApp / 簡訊給海外家屬發送預警，同時透過 LINE 提醒在日聯絡人。",
        bento4_title: "雙語緊急救助卡",
        bento4_desc: "觸發警報時可一鍵生成日英雙語醫療及居住資訊卡，方便日本急救人員第一時間了解情況。",
        priv_title: "隱私從一開始就是核心。",
        priv_desc: "我們絕不收集您的聊天記錄或瀏覽歷史。所有無操作檢測均完全在您的手機本地設備上安全運行。",
        faq_title: "常見問題",
        q1: "應用如何確認我的安全？",
        a1: "應用透過識別螢幕解鎖、手機加速度感應器（拿起動作）及充電狀態來自動刷新安全計時器。",
        q2: "如果計時器歸零，會通知誰？",
        a2: "系統會先發出響亮警報詢問本人，若未得到回應，將先通知海外家屬，再同步給登記的日本本地官方求助管道。",
        q3: "回國或旅行時如何防止誤報？",
        a3: "您可以在乘機或度假前一鍵開啟「休眠/旅行模式」，隨時暫停安全計時。",
        cta_title: "獨居日本，無後顧之憂。",
        cta_sub: "已在 iOS 和 Android 上線。對在日外籍人士免費提供。",
        footer_note: "AnshinPulse 旨在為在日外籍人士提供安全輔助支援，不可直接替代日本 110（警察）或 119（消防急救）緊急呼叫服務。"
    },
    ko: {
        nav_overview: "개요",
        nav_features: "기능",
        nav_privacy: "개인정보",
        nav_faq: "지원",
        btn_get: "앱 다운로드",
        hero_eyebrow: "AnshinPulse iOS 및 Android 지원",
        hero_title: "일본에서의 1인 가구 라이프.<br><span class=\"hero-gradient\">언제나 안전하게 보호됩니다.</span>",
        hero_subtext: "AnshinPulse는 스마트폰 미사용 상태를 감지합니다. 설정된 시간 동안 스마트폰을 사용하지 않으면, 고국에 있는 가족과 일본 현지 비상 기관에 자동으로 알림을 보냅니다.",
        btn_download: "무료 다운로드",
        hero_learn: "작동 방식 알아보기",
        widget_status: "화면 터치 시 자동으로 타이머가 리셋됩니다",
        widget_btn: "터치 시뮬레이션",
        alert_title: "비상 에스컬레이션 작동 중",
        alert_sub: "1. 가족 연락 ➔ 2. 현지 관공서 통보",
        bento_eyebrow: "안심을 위해 설계된 기술",
        bento_title: "지능형 보호.<br>번거로운 설정 제로.",
        bento1_title: "스마트 미사용 감지 엔진",
        bento1_desc: "12시간에서 48시간까지 설정하세요. 화면 잠금 해제, 타이핑, 기기 이동 등의 일상 작동으로 타이머가 자동으로 리셋됩니다.",
        bento2_title: "현지 관공서 및 기관 연동",
        bento2_desc: "거주지 구청(Kuyakusho), 대사관 또는 일본 비상 연락처를 사전 등록하여 즉각적인 현지 확인을 지원합니다.",
        bento3_title: "LINE 및 WhatsApp 지원",
        bento3_desc: "해외 가족에게는 WhatsApp/SMS로, 일본 현지 관계자에게는 LINE으로 즉시 알림을 전송합니다.",
        bento4_title: "바이링구얼 구조 패스",
        bento4_desc: "알림 발생 시 일본 구급대원 및 경찰이 즉시 확인할 수 있는 일-영 비상 의료 및 주소 카드를 자동 생성합니다.",
        priv_title: "개인정보 보호는 기본입니다.",
        priv_desc: "메시지를 읽거나 위치 및 앱 사용을 추적하지 않습니다. 미사용 감지는 기기 내부의 로컬 센서로만 작동합니다.",
        faq_title: "자주 묻는 질문",
        q1: "AnshinPulse는 어떻게 안전을 확인하나요?",
        a1: "화면 잠금 해제, 기기 움직임(가속도계), 충전 연결 등 표준 하드웨어 신호를 감지하여 타이머를 자동으로 갱신합니다.",
        q2: "타이머가 만료되면 누구에게 알림이 가나요?",
        a2: "1단계 대형 알람, 2단계 해외 가족 알림, 3단계 등록된 일본 현지 관공서 및 비상 기관 알림 순으로 진행됩니다.",
        q3: "수면이나 여행 중 잘못 알림이 가면 어쩌죠?",
        a3: "장시간 비행이나 휴가 전 원터치로 '일시정지/여행 모드'를 켜두시면 타이머가 작동하지 않습니다.",
        cta_title: "일본 생활에 확실한 안심을.",
        cta_sub: "iOS 및 Android에서 이용 가능. 재류 외국인 대상 무료.",
        footer_note: "AnshinPulse는 일본 재류 외국인을 위한 안전 보조 앱입니다. 110(경찰) 또는 119(소방/구급) 긴급 신고 서비스를 직접 대체하지 않습니다."
    },
    vi: {
        nav_overview: "Tổng quan",
        nav_features: "Tính năng",
        nav_privacy: "Bảo mật",
        nav_faq: "Hỗ trợ",
        btn_get: "Tải ngay",
        hero_eyebrow: "AnshinPulse cho iOS & Android",
        hero_title: "Sống một mình tại Nhật.<br><span class=\"hero-gradient\">An tâm tuyệt đối trong mọi sự cố.</span>",
        hero_subtext: "AnshinPulse âm thầm theo dõi thao tác trên điện thoại. Nếu bạn không chạm hay mở khóa máy trong thời gian cài đặt, ứng dụng sẽ báo cho gia đình ở quê nhà và cơ quan khẩn cấp tại Nhật.",
        btn_download: "Tải miễn phí",
        hero_learn: "Tìm hiểu cách hoạt động",
        widget_status: "Tự động đếm lại khi bạn dùng điện thoại",
        widget_btn: "Thử chạm máy",
        alert_title: "Quy trình ứng cứu kích hoạt",
        alert_sub: "1. Báo gia đình ➔ 2. Báo cơ quan địa phương",
        bento_eyebrow: "Công nghệ bảo vệ thông minh",
        bento_title: "Tự động bảo vệ.<br>Không tốn công sức.",
        bento1_title: "Bộ máy nhận diện thao tác",
        bento1_desc: "Cài đặt từ 12 đến 48 giờ. Mở khóa, gõ phím hay di chuyển máy sẽ tự động đếm lại thời gian.",
        bento2_title: "Kết nối cơ quan địa phương",
        bento2_desc: "Lưu trước Tòa thị chính (Kuyakusho), Đại sứ quán hoặc quản lý nhà để nhận hỗ trợ tận cửa phòng.",
        bento3_title: "Tích hợp LINE & WhatsApp",
        bento3_desc: "Gửi tin nhắn cảnh báo cho người thân ở quê nhà qua WhatsApp/SMS và bạn bè tại Nhật qua LINE.",
        bento4_title: "Thẻ cấp cứu Song ngữ",
        bento4_desc: "Tự động xuất thẻ thông tin y tế và địa chỉ bằng tiếng Nhật - Anh cho đội cứu hộ khi có báo động.",
        priv_title: "Bảo mật là ưu tiên hàng đầu.",
        priv_desc: "AnshinPulse không đọc tin nhắn hay theo dõi thói quen của bạn. Mọi xử lý đều diễn ra trực tiếp trên thiết bị.",
        faq_title: "Câu hỏi thường gặp",
        q1: "Làm sao ứng dụng nhận biết tôi vẫn an toàn?",
        a1: "Ứng dụng tự động cập nhật qua thao tác mở khóa màn hình, cảm biến chuyển động và khi bạn cắm sạc pin.",
        q2: "Ai sẽ nhận thông báo khi hết giờ?",
        a2: "Ứng dụng sẽ reo chuông báo động trước, nếu không có phản hồi sẽ gửi tin nhắn cho gia đình và cơ quan hỗ trợ tại Nhật.",
        q3: "Làm sao để tránh báo nhầm khi đi du lịch?",
        a3: "Bạn chỉ cần bật 'Chế độ du lịch / Tạm dừng' bằng một chạm trước chuyến bay hoặc kỳ nghỉ.",
        cta_title: "An tâm sinh sống tại Nhật Bản.",
        cta_sub: "Đã có mặt trên iOS và Android. Miễn phí cho người nước ngoài.",
        footer_note: "AnshinPulse là ứng dụng hỗ trợ an toàn cho người nước ngoài tại Nhật, không thay thế cho số cấp cứu khẩn cấp 110 (Cảnh sát) hoặc 119 (Cứu thương)."
    },
    tl: {
        nav_overview: "Pangkalahatan",
        nav_features: "Mga Tampok",
        nav_privacy: "Seguridad",
        nav_faq: "Soporte",
        btn_get: "I-download",
        hero_eyebrow: "AnshinPulse para sa iOS at Android",
        hero_title: "Nakatira nang mag-isa sa Japan.<br><span class=\"hero-gradient\">Laging may nakababantay sa 'yo.</span>",
        hero_subtext: "Tahimik na sinusubaybayan ng AnshinPulse ang inactivity ng iyong telepono. Kapag hindi mo nagamit ang telepono sa napiling oras, awtomatiko nitong aalerto ang iyong pamilya at ang mga lokal na emergency responder sa Japan.",
        btn_download: "I-download nang Libre",
        hero_learn: "Alamin kung paano gumagana",
        widget_status: "Kusa itong nagre-reset kapag ginamit ang telepono",
        widget_btn: "Subukang Pindutin",
        alert_title: "Aktibo ang Escalation Pipeline",
        alert_sub: "1. Pamilya ➔ 2. Lokal na Opisyal sa Japan",
        bento_eyebrow: "Ginawa para sa Iyong Kapanatagan",
        bento_title: "Matalinong proteksyon.<br>Walang kailangang gawin.",
        bento1_title: "Smart Inactivity Engine",
        bento1_desc: "Pumili ng oras mula 12 hanggang 48 oras. Ang simpleng pag-unlock, pag-type, o paggalaw ng telepono ay awtomatikong magre-reset ng timer.",
        bento2_title: "Lokal na Ugnayan sa Ward Office",
        bento2_desc: "I-set ang iyong Kuyakusho (Ward Office), Emhada, o emergency contact para mabilis na makarating ang tulong sa iyong bahay.",
        bento3_title: "Konektado sa LINE at WhatsApp",
        bento3_desc: "Awtomatikong magpapadala ng alerto sa pamilya sa abroad via WhatsApp/SMS at sa Japan via LINE.",
        bento4_title: "Bilingual Rescue Pass",
        bento4_desc: "Awtomatikong gumagawa ng Japanese-English medical document at address para sa mga emergency responder at pulis.",
        priv_title: "Protektado ang iyong privacy.",
        priv_desc: "Hindi binabasa ng AnshinPulse ang iyong mga mensahe o lokasyon. Gumagana lang ito gamit ang internal hardware sensors ng iyong telepono.",
        faq_title: "Mga Madalas Itanong",
        q1: "Paano nalalaman ng AnshinPulse na ligtas ako?",
        a1: "Bumabasa ito ng hardware signals tulad ng screen unlock, paggalaw ng telepono, o pag-charge para i-refresh ang timer.",
        q2: "Sino ang makakatanggap ng alerto kapag nag-expire ang timer?",
        a2: "Uunahin muna ang malakas na alarm sa iyong telepono, susunod ang pamilya sa abroad, at huli ang mga opisyal sa Japan.",
        q3: "Paano kapag natutulog ako o nagbibiyahe?",
        a3: "Maaari mong i-toggle ang 'Pause / Travel Mode' bago ang mahabang biyahe upang pansamantalang ihinto ang timer.",
        cta_title: "Panatag na pamumuhay sa Japan.",
        cta_sub: "Available sa iOS at Android. Libre para sa mga foreign residents.",
        footer_note: "Ang AnshinPulse ay isang safety support app para sa mga dayuhan sa Japan. Hindi ito kapalit ng 110 (Pulis) o 119 (Ambulansya)."
    },
    pt: {
        nav_overview: "Visão Geral",
        nav_features: "Recursos",
        nav_privacy: "Privacidade",
        nav_faq: "Suporte",
        btn_get: "Baixar App",
        hero_eyebrow: "AnshinPulse para iOS e Android",
        hero_title: "Morando sozinho no Japão.<br><span class=\"hero-gradient\">Nunca desprotegido.</span>",
        hero_subtext: "O AnshinPulse monitora silenciosamente a inatividade do celular. Se você não desbloquear o aparelho no período configurado, ele alerta sua família no exterior e aciona o suporte de emergência no Japão.",
        btn_download: "Baixar Grátis",
        hero_learn: "Veja como funciona",
        widget_status: "Reinicia automaticamente ao tocar no celular",
        widget_btn: "Simular Toque",
        alert_title: "Escala de Emergência Ativa",
        alert_sub: "1. Família no exterior ➔ 2. Órgãos locais no Japão",
        bento_eyebrow: "Engenharia para Sua Tranquilidade",
        bento_title: "Proteção inteligente.<br>Zero esforço.",
        bento1_title: "Sensor de Inatividade Inteligente",
        bento1_desc: "Escolha um intervalo de 12 a 48 horas. Ações simples como desbloquear a tela ou mover o celular reiniciam o contador em segundo plano.",
        bento2_title: "Integração Local no Japão",
        bento2_desc: "Cadastre sua prefeitura (Kuyakusho), embaixada ou contatos de emergência para que a ajuda chegue direto ao seu apartamento.",
        bento3_title: "WhatsApp e LINE Integrados",
        bento3_desc: "Envio automático de alertas internacionais via WhatsApp/SMS e locais no Japão via LINE.",
        bento4_title: "Cartão de Resgate Bilingue",
        bento4_desc: "Gera automaticamente um documento em japonês e inglês com suas informações médicas e endereço para socorristas e polícia.",
        priv_title: "Sua privacidade em primeiro lugar.",
        priv_desc: "Não lemos suas mensagens e não rastreamos sua localização diária. O monitoramento é feito 100% no próprio dispositivo.",
        faq_title: "Perguntas Frequentes",
        q1: "Como o AnshinPulse sabe que estou bem?",
        a1: "Ele detecta sinais simples de hardware, como desbloqueios de tela, movimento do aparelho ou conexão ao carregador.",
        q2: "Quem é notificado se o tempo esgotar?",
        a2: "O app primeiro toca um alarme alto no celular; se não houver resposta, alerta os familiares no exterior e órgãos de suporte no Japão.",
        q3: "E se eu estiver dormindo ou viajando?",
        a3: "Basta ativar o 'Modo Viagem / Pausa' com um toque para interromper temporariamente a contagem.",
        cta_title: "Tranquilidade para viver no Japão.",
        cta_sub: "Disponível para iOS e Android. Gratuito para residentes estrangeiros.",
        footer_note: "O AnshinPulse é um aplicativo de suporte à segurança. Não substitui os serviços de emergência direta 110 (Polícia) ou 119 (Ambulância/Bombeiros)."
    },
    id: {
        nav_overview: "Ikhtisar",
        nav_features: "Fitur",
        nav_privacy: "Privasi",
        nav_faq: "Bantuan",
        btn_get: "Unduh App",
        hero_eyebrow: "AnshinPulse untuk iOS & Android",
        hero_title: "Tinggal sendiri di Jepang.<br><span class=\"hero-gradient\">Kini selalu terlindungi.</span>",
        hero_subtext: "AnshinPulse memantau inaktivitas ponsel secara senyap. Jika Anda tidak membuka kunci ponsel dalam rentang waktu yang ditentukan, aplikasi ini akan memberi tahu keluarga di tanah air dan otoritas darurat lokal di Jepang.",
        btn_download: "Unduh Gratis",
        hero_learn: "Pelajari cara kerjanya",
        widget_status: "Otomatis di-reset saat ponsel disentuh",
        widget_btn: "Simulasi Sentuhan",
        alert_title: "Eskalasi Darurat Aktif",
        alert_sub: "1. Keluarga ➔ 2. Otoritas Lokal Jepang",
        bento_eyebrow: "Dirancang untuk Ketenangan Pikiran",
        bento_title: "Perlindungan pintar.<br>Tanpa ribet.",
        bento1_title: "Mesin Inaktivitas Pintar",
        bento1_desc: "Pilih durasi 12 hingga 48 jam. Aktivitas harian seperti membuka kunci layar atau menggerakkan ponsel akan mereset pengatur waktu di latar belakang.",
        bento2_title: "Integrasi Kantor Wilayah (Kuyakusho)",
        bento2_desc: "Daftarkan lokasi Kuyakusho, Kedutaan, atau kontak darurat agar bantuan langsung datang ke apartemen Anda.",
        bento3_title: "Dukungan LINE & WhatsApp",
        bento3_desc: "Pesan darurat otomatis dikirim ke keluarga di luar negeri via WhatsApp/SMS dan ke rekan di Jepang via LINE.",
        bento4_title: "Pas Darurat Dwibahasa",
        bento4_desc: "Menghasilkan dokumen medis dan alamat berformat bahasa Jepang-Inggris secara otomatis untuk tim medis atau polisi.",
        priv_title: "Privasi adalah prioritas.",
        priv_desc: "AnshinPulse tidak membaca pesan atau melacak lokasi harian Anda. Deteksi inaktivitas bekerja sepenuhnya di perangkat Anda.",
        faq_title: "Pertanyaan Umum",
        q1: "Bagaimana AnshinPulse memastikan saya aman?",
        a1: "Aplikasi mendeteksi sinyal perangkat seperti pembuka kunci layar, gerakan ponsel, atau pengisian daya untuk memperbarui pengatur waktu.",
        q2: "Siapa yang akan diberi tahu jika pengatur waktu habis?",
        a2: "Ponsel akan membunyikan alarm keras terlebih dahulu, lalu menghubungi keluarga di luar negeri, dan akhirnya otoritas darurat di Jepang.",
        q3: "Bagaimana jika saya tidur atau sedang bepergian?",
        a3: "Anda dapat mengaktifkan 'Mode Tunda / Bepergian' dengan satu ketukan sebelum penerbangan atau liburan panjang.",
        cta_title: "Ketenangan hidup di Jepang.",
        cta_sub: "Tersedia di iOS & Android. Gratis untuk warga asing di Jepang.",
        footer_note: "AnshinPulse adalah aplikasi pendukung keselamatan. Aplikasi ini tidak menggantikan layanan darurat utama 110 (Polisi) atau 119 (Ambulans)."
    },
    ne: {
        nav_overview: "अवलोकन",
        nav_features: "विशेषताहरू",
        nav_privacy: "गोपनीयता",
        nav_faq: "सहयोग",
        btn_get: "एप डाउनलोड",
        hero_eyebrow: "AnshinPulse iOS र Android को लागि",
        hero_title: "जापानमा एक्लै बसाइ।<br><span class=\"hero-gradient\">सबै समय पूर्ण सुरक्षा।</span>",
        hero_subtext: "AnshinPulse ले फोनको निस्क्रीयता (Inactivity) लाई शान्तपूर्वक ट्र्याक गर्दछ। निश्चित समयसम्म फोन चलाउनुभएन भने, यसले automatic रूपमा स्वदेशमा रहेका परिवार र जापानका स्थानीय आपतकालीन निकायलाई खबर गर्दछ।",
        btn_download: "निःशुल्क डाउनलोड",
        hero_learn: "यसले कसरी काम गर्छ",
        widget_status: "फोन चलाउनासाथ समय स्वतः रिसेट हुन्छ",
        widget_btn: "टच प्रयास गर्नुहोस्",
        alert_title: "आपतकालीन अलर्ट सक्रिय",
        alert_sub: "१. परिवारलाई खबर ➔ २. स्थानीय निकायलाई जानकारी",
        bento_eyebrow: "तपाईंको शान्तिको लागि निर्मित",
        bento_title: "स्मार्ट सुरक्षा।<br>कुनै झन्झट बिना।",
        bento1_title: "स्मार्ट निष्क्रियता इन्जिन",
        bento1_desc: "१२ देखि ४८ घण्टा सम्मको समय छान्नुहोस्। स्क्रिन अन गर्ने, टाइप गर्ने वा फोन चलाउनासाथ ब्याकग्राउन्डमा टाइमर रिसेट हुन्छ।",
        bento2_title: "स्थानीय वडा कार्यालय (Kuyakusho) सम्पर्क",
        bento2_desc: "वडा कार्यालय, दूतावास वा आपतकालीन सम्पर्क नम्बरहरू सेभ गर्नुहोस् ताकि आवश्यक पर्दा मद्दत सीधा ढोकासम्म पुगोस्।",
        bento3_title: "LINE र WhatsApp समर्थन",
        bento3_desc: "विदेशमा रहेका परिवारलाई WhatsApp/SMS र जापानमा रहेका साथीहरूलाई LINE मार्फत तुरुन्तै अलर्ट जान्छ।",
        bento4_title: "द्विभाषी उद्धार कार्ड",
        bento4_desc: "आपतकालीन अवस्थामा जापानी र अंग्रेजी भाषामा मेडिकल विवरण र ठेगाना भएको कार्ड स्वतः तयार हुन्छ।",
        priv_title: "गोपनीयता पहिलो प्राथमिकता हो।",
        priv_desc: "हामी तपाईंका म्यासेज वा लोकेसन ट्र्याक गर्दैनौँ। यो प्रविधि तपाईंको फोनको सेन्सरमा मात्र आधारित भएर काम गर्दछ।",
        faq_title: "बारम्बार सोधिने प्रश्नहरू",
        q1: "म सुरक्षित छु भनी AnshinPulse ले कसरी थाहा पाउँछ?",
        a1: "स्क्रिन अन, फोनको चाल र चार्जर कनेक्ट जस्ता साधारण गतिविधिबाट एपले टाइमर रिसेट गर्दछ।",
        q2: "टाइमर सकिएमा कसलाई खबर जान्छ?",
        a2: "पहिले फोनमा ठूलो घण्टी बज्छ, प्रतिक्रिया नआए विदेशमा परिवारलाई र त्यसपछि जापानका स्थानीय आपतकालीन निकायलाई खबर पुग्छ।",
        q3: "सुत्दा वा यात्रा गर्दा गल्तीले अलर्ट गएमा के गर्ने?",
        a3: "लामो यात्रा वा उडान अघि एक क्लिकमै 'यात्रा / पज मोड' अन गरेर टाइमर रोक्न सकिन्छ।",
        cta_title: "जापानमा निर्धक्क र सुरक्षित जीवन।",
        cta_sub: "iOS र Android मा उपलब्ध। जापानमा रहने विदेशीहरूका लागि निःशुल्क।",
        footer_note: "AnshinPulse एक सुरक्षा सहयोग एप हो। यसले जापानको प्रत्यक्ष आपतकालीन नम्बर ११० (प्रहरी) वा ११९ (एम्बुलेन्स) लाई विस्थापित गर्दैन।"
    }
};

    // 2. Language Switcher Event Handler
    const langSelect = document.getElementById('langSelect');

    function changeLanguage(lang) {
        const trans = translations[lang] || translations['en'];
        
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (trans[key]) {
                element.innerHTML = trans[key];
            }
        });
    }

    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            changeLanguage(e.target.value);
        });
    }

    // 3. Mobile Navigation Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        });
    }

    // 4. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            
            document.querySelectorAll('.accordion-item').forEach(item => {
                if (item !== accordionItem) {
                    item.classList.remove('active');
                }
            });

            accordionItem.classList.toggle('active');
        });
    });

    // 5. Hero Interactive Simulator
    const timerDisplay = document.getElementById('timerDisplay');
    const resetDemoBtn = document.getElementById('resetDemoBtn');

    let hours = 23;
    let minutes = 59;
    let seconds = 45;

    function updateTimer() {
        if (seconds > 0) {
            seconds--;
        } else {
            seconds = 59;
            if (minutes > 0) {
                minutes--;
            } else {
                minutes = 59;
                if (hours > 0) {
                    hours--;
                }
            }
        }

        const format = (num) => String(num).padStart(2, '0');
        if (timerDisplay) {
            timerDisplay.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
        }
    }

    setInterval(updateTimer, 1000);

    if (resetDemoBtn) {
        resetDemoBtn.addEventListener('click', () => {
            hours = 24;
            minutes = 0;
            seconds = 0;
            
            timerDisplay.style.color = '#10b981';
            timerDisplay.textContent = "24:00:00";

            setTimeout(() => {
                timerDisplay.style.color = '#38bdf8';
            }, 600);
        });
    }
});