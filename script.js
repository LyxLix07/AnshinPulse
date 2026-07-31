/* ==========================================================================
   AnshinPulse JavaScript (Includes Dynamic Multilingual Translations)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Multilingual Translation Dictionary
    const translations = {
        en: {
            nav_how: "How It Works",
            nav_features: "Features",
            nav_privacy: "Privacy First",
            nav_faq: "FAQ",
            nav_download: "Download App",
            hero_badge: "Built for Foreigners Living Solo in Japan 🇯🇵",
            hero_title: "Living Alone in Japan? <br><span class=\"gradient-text\">Never Unnoticed in an Emergency.</span>",
            hero_subtext: "AnshinPulse detects zero activity on your phone. If you don't touch, move, or unlock your phone within your custom timer, it automatically alerts your family back home and local officials or emergency services in Japan.",
            stat1_val: "Automatic Escalation",
            stat1_sub: "Family ➔ Officials / Police",
            stat2_val: "Zero Activity Trigger",
            stat2_sub: "Custom 12h, 24h, or 48h timers",
            card_timer_label: "Inactivity Safety Timer",
            card_timer_desc: "Resets automatically when you pick up or touch your phone.",
            demo_button: "Simulate Phone Touch",
            mock_escalation: "Alert Escalation Pipeline",
            how_title: "How Inactivity Protection Works",
            how_sub: "Automatic safety escalation designed for expats, foreign workers, and international students.",
            step1_title: "Set Inactivity Limit",
            step1_desc: "Choose your threshold (e.g. 12, 24, or 48 hours). Normal phone touches and movement constantly reset the timer in the background.",
            step2_desc: "If the timer reaches zero, your phone plays an urgent sound and displays a loud prompt asking if you are safe.",
            step3_title: "Family & Official Alert",
            step3_desc: "If unanswered, AnshinPulse notifies your emergency contacts overseas and dispatches alert logs to registered local Japanese officials/services.",
            feat_title: "Built Specifically for Foreign Residents",
            feat_sub: "Features tailored to bridge the gap between overseas families and Japanese emergency systems.",
            f1_title: "Local Official & Police Relay",
            f1_desc: "Pre-configure your local Ward Office (Kuyakusho), Embassy contact, or emergency hotline details so assistance arrives directly to your apartment in Japan.",
            f2_title: "Global & LINE Integration",
            f2_desc: "Sends direct messages to family overseas via WhatsApp, SMS, or Email, while pinging local friends in Japan via LINE.",
            f3_title: "Bilingual Emergency Cards",
            f3_desc: "Generates instant Japanese-English health and residence summaries for first responders when triggered.",
            f4_title: "Sleep & Travel Pause",
            f4_desc: "Pause protection with one tap when traveling home overseas, sleeping in, or going off-grid on vacation.",
            privacy_title: "100% On-Device Inactivity Tracking",
            privacy_desc: "We do not monitor your texts, browsing, or daily habits. The app only listens to basic screen-unlock and motion sensors on your device to keep the timer refreshed locally.",
            faq_title: "Frequently Asked Questions",
            q1: "How does the app know I haven't touched my phone?",
            a1: "AnshinPulse uses lightweight background system triggers like screen unlocks, physical movement (accelerometer), and charging plug-ins to verify you are safe.",
            q2: "Which officials or services can be notified?",
            a2: "You can set your embassy's citizen support office, local ward office (Kuyakusho) social welfare department, landlord/building manager, or designated emergency response line in Japan.",
            q3: "What happens if I accidentally forget to touch my phone?",
            a3: "Before any contacts or officials are notified, AnshinPulse plays a loud 15-minute warning sound and vibrates your phone. You can cancel the emergency dispatch with a simple swipe.",
            cta_title: "Never Worry About Living Solo in Japan",
            cta_sub: "Download AnshinPulse today and keep your loved ones and local support informed automatically.",
            footer_brand: "Inactivity safety and automatic emergency notification for foreign nationals living in Japan."
        },
        ja: {
            nav_how: "仕組み",
            nav_features: "特徴・機能",
            nav_privacy: "プライバシー保護",
            nav_faq: "よくある質問",
            nav_download: "アプリを入手",
            hero_badge: "日本で一人暮らしをする外国人のための安否確認 🇯🇵",
            hero_title: "日本での一人暮らし。<br><span class=\"gradient-text\">もしもの時も、見過ごされない安心を。</span>",
            hero_subtext: "一定時間スマホの操作がない場合、アプリが自動で異変を検知。本人への警告後、応答がない場合は海外の家族や日本の役所・緊急連絡先へ通知します。",
            stat1_val: "段階的自動エスカレーション",
            stat1_sub: "ご家族 ➔ 役所・警察・関係機関",
            stat2_val: "無操作検知タイマー",
            stat2_sub: "12時間・24時間・48時間で設定可能",
            card_timer_label: "無操作安全タイマー",
            card_timer_desc: "スマホを持ち上げたりタッチすると自動でリセットされます。",
            demo_button: "スマホタッチをシミュレート",
            mock_escalation: "緊急通知ルート",
            how_title: "無操作検知の仕組み",
            how_sub: "在留外国人、留学生、単身赴任者のための自動安全システム。",
            step1_title: "タイマー時間を設定",
            step1_desc: "許容時間（例：12時間、24時間）を設定。普段通りスマホを使うだけでタイマーは常にリセットされます。",
            step2_desc: "タイマーがゼロになると、画面に警告が表示され大音量で無事を手動確認します。",
            step3_title: "家族と役所・関係機関へ通報",
            step3_desc: "応答がない場合、海外のご家族へ即時連絡し、登録された日本の区役所や緊急連絡先へ状況を伝達します。",
            feat_title: "外国人の日本生活に特化した機能",
            feat_sub: "海外のご家族と日本の緊急支援体制をスムーズにつなぎます。",
            f1_title: "自治体・警察・緊急窓口連携",
            f1_desc: "お住まいの区役所（社会福祉課）や大使館、管理会社の連絡先を登録し、迅速な訪問確認につなげます。",
            f2_title: "LINE & 海外SMS/WhatsApp対応",
            f2_desc: "海外の家族へはWhatsAppやSMS、日本の友人へはLINEで同時にSOS通知を送信します。",
            f3_title: "日英バイリンガル救急カード",
            f3_desc: "緊急時に救急隊や警察が確認できる日本語・英語の健康情報・緊急連絡先カードを自動生成。",
            f4_title: "一時停止・就寝モード",
            f4_desc: "一時帰国や長時間フライト、休日でゆっくり過ごす時はワンタップで無効化できます。",
            privacy_title: "完全オンデバイス動作でプライバシー保護",
            privacy_desc: "個人メッセージや閲覧履歴を監視することはありません。端末の画面ロック解除やセンサー情報のみを利用します。",
            faq_title: "よくある質問",
            q1: "スマホに触れていないことをどうやって検知しますか？",
            a1: "画面のロック解除、加速度センサー（持ち上げ検出）、充電器の抜き差しなどの動作を検知してタイマーを自動更新します。",
            q2: "どのような機関や連絡先を登録できますか？",
            a2: "大使館の邦人保護窓口、市区役所の相談窓口、マンションの管理会社、日本の緊急連絡先などを任意で登録できます。",
            q3: "うっかりスマホに触れるのを忘れた場合はどうなりますか？",
            a3: "外部へ通知される前に、15分間の大音量警告アラームと振動でお知らせします。スワイプ一つで解除できます。",
            cta_title: "日本での一人暮らしに、確かな安心を",
            cta_sub: "今すぐAnshinPulseをダウンロードして、離れて暮らす家族と自分自身の安全を守りましょう。",
            footer_brand: "日本に住む外国人のための無操作検知＆自動緊急通知アプリケーション。"
        },
        zh: {
            nav_how: "运行机制",
            nav_features: "主要功能",
            nav_privacy: "隐私保护",
            nav_faq: "常见问题",
            nav_download: "下载应用",
            hero_badge: "专为在日独居外籍人士打造 🇯🇵",
            hero_title: "独自在日生活？<br><span class=\"gradient-text\">突发意外，也能及时获救。</span>",
            hero_subtext: "若您在设定的时间内未操作或移动手机，AnshinPulse将自动检测异常。若本人未响应，系统将立即通知您国内的家人及日本当地官方紧急联系人。",
            stat1_val: "分级自动升级报警",
            stat1_sub: "家属 ➔ 地方役所 / 警察",
            stat2_val: "无操作触发器",
            stat2_sub: "可自定义 12h、24h 或 48h",
            card_timer_label: "无操作安全定时器",
            card_timer_desc: "只需解锁或拿起手机，定时器即可自动重置。",
            demo_button: "模拟触摸手机",
            mock_escalation: "报警升级流程",
            how_title: "无操作检测原理",
            how_sub: "为留学生、工作签证持有者及独居华人量身定制。",
            step1_title: "设置无操作时限",
            step1_desc: "选择安全时间（如24小时）。日常正常使用手机即可在后台自动重置倒计时。",
            step2_desc: "若倒计时归零，手机将发出警报音并弹出确认提示，等待您手动确认安全。",
            step3_title: "通知家人与官方机构",
            step3_desc: "若超时未响应，系统将向海外家属发送警报，并将求助信息同步至登记的日本当地机构或救助热线。",
            feat_title: "专为在日外国人定制",
            feat_sub: "填补跨国亲属与日本本地紧急救助体系之间的空白。",
            f1_title: "日本当地役所及警察联动",
            f1_desc: "可预设居住地区役所（Kuyakusho）、大使馆服务热线或房屋管理公司，确保救援人员能及时前往住所。",
            f2_title: "支持 LINE & 国际SMS",
            f2_desc: "通过 WhatsApp / 短信通知海外亲友，同时通过 LINE 提醒在日本的紧急联系人。",
            f3_title: "中日双语紧急救援卡",
            f3_desc: "触发警报时可自动生成中日双语的紧急联系人及医疗预备信息，方便急救人员查看。",
            f4_title: "休眠与回国暂停模式",
            f4_desc: "回国探亲、长途飞行或休假时，可一键暂停安全检测，避免误报。",
            privacy_title: "100% 本地设备检测",
            privacy_desc: "我们绝不收集您的聊天记录或浏览历史。应用仅通过屏幕解锁和加速度传感器判定手机使用状态。",
            faq_title: "常见问题",
            q1: "应用如何知道我没有使用手机？",
            a1: "AnshinPulse 利用系统底层的屏幕解锁事件、移动传感器（陀螺仪）及充电状态自动刷新计时器。",
            q2: "可以设置通知哪些官方机构？",
            a2: "您可以设置大使馆领事保护热线、居住地区役所福利课、公寓管理公司或指定的日本紧急联络服务。",
            q3: "如果我不小心忘记碰手机会怎样？",
            a3: "在通知家人或机构前，应用会先发出长达15分钟的响亮警报和震动，您只需滑动即可取消报警。",
            cta_title: "独居日本，无后顾之忧",
            cta_sub: "立即下载 AnshinPulse，为自己和远方的家人添一份安心。",
            footer_brand: "在日外籍人士无操作安全检测与自动紧急救援通知应用。"
        },
        vi: {
            nav_how: "Cách hoạt động",
            nav_features: "Tính năng",
            nav_privacy: "Quyền riêng tư",
            nav_faq: "Hỏi đáp",
            nav_download: "Tải ứng dụng",
            hero_badge: "Dành riêng cho người nước ngoài sống một mình tại Nhật 🇯🇵",
            hero_title: "Sống một mình tại Nhật?<br><span class=\"gradient-text\">Không bao giờ cô độc khi gặp sự cố.</span>",
            hero_subtext: "AnshinPulse tự động phát hiện khi bạn không chạm hoặc di chuyển điện thoại trong thời gian đã cài đặt. Nếu bạn không phản hồi, ứng dụng sẽ gửi cảnh báo tới gia đình ở quê nhà và cơ quan khẩn cấp tại Nhật Bản.",
            stat1_val: "Cảnh báo phân cấp",
            stat1_sub: "Gia đình ➔ Cơ quan / Cảnh sát",
            stat2_val: "Kích hoạt khi không thao tác",
            stat2_sub: "Cài đặt 12h, 24h hoặc 48h",
            card_timer_label: "Bộ đếm thời gian an toàn",
            card_timer_desc: "Tự động đếm lại từ đầu khi bạn mở khóa hoặc chạm vào điện thoại.",
            demo_button: "Mô phỏng chạm điện thoại",
            mock_escalation: "Quy trình gửi cảnh báo",
            how_title: "Cách thức hoạt động",
            how_sub: "Hệ thống bảo vệ tự động dành cho du học sinh và người lao động tại Nhật.",
            step1_title: "Cài đặt thời gian giới hạn",
            step1_desc: "Chọn khoảng thời gian (ví dụ 24 giờ). Sử dụng điện thoại bình thường sẽ tự động đặt lại bộ đếm.",
            step2_desc: "Nếu hết giờ, điện thoại sẽ phát âm thanh chuông báo động để kiểm tra sự an toàn của bạn.",
            step3_title: "Gửi thông báo tới gia đình & cơ quan",
            step3_desc: "Nếu bạn không tắt báo động, AnshinPulse sẽ nhắn tin cho người thân và gửi thông báo tới cơ quan hỗ trợ tại Nhật.",
            feat_title: "Thiết kế riêng cho người sống tại Nhật",
            feat_sub: "Cầu nối an toàn giữa gia đình ở quê nhà và hệ thống cứu hộ tại Nhật Bản.",
            f1_title: "Chuyển tiếp tới cơ quan địa phương",
            f1_desc: "Cài đặt trước số điện thoại Tòa thị chính (Kuyakusho), ĐSQ hoặc quản lý nhà để nhận trợ giúp kịp thời tại nhà.",
            f2_title: "Tích hợp WhatsApp & LINE",
            f2_desc: "Gửi tin nhắn SMS/WhatsApp về cho gia đình và gửi báo động LINE cho bạn bè tại Nhật.",
            f3_title: "Thẻ cấp cứu Song ngữ Nhật - Anh",
            f3_desc: "Tự động tạo thẻ thông tin y tế và liên hệ bằng tiếng Nhật cho đội cứu hộ khi có sự cố.",
            f4_title: "Chế độ tạm dừng khi du lịch",
            f4_desc: "Bật chế độ tạm dừng khi đi máy bay, về nước hoặc nghỉ ngơi để tránh báo động nhầm.",
            privacy_title: "Bảo mật 100% trên thiết bị",
            privacy_desc: "Chúng tôi không đọc tin nhắn hay theo dõi thói quen của bạn. Ứng dụng chỉ nhận diện thao tác mở khóa và chuyển động của máy.",
            faq_title: "Câu hỏi thường gặp",
            q1: "Làm sao ứng dụng biết tôi không chạm vào điện thoại?",
            a1: "AnshinPulse nhận biết qua việc mở khóa màn hình, cảm biến chuyển động và khi cắm sạc pin.",
            q2: "Có thể cài đặt thông báo tới những cơ quan nào?",
            a2: "Bạn có thể cài đặt Đại sứ quán, bộ phận hỗ trợ của Tòa thị chính (Kuyakusho), công ty quản lý nhà hoặc dịch vụ ứng cứu.",
            q3: "Lỡ tôi quên không chạm vào điện thoại thì sao?",
            a3: "Trước khi gửi tin nhắn cho người thân, ứng dụng sẽ reo chuông báo động trong 15 phút. Bạn chỉ cần vuốt màn hình để hủy.",
            cta_title: "An tâm tuyệt đối khi sống tại Nhật",
            cta_sub: "Tải AnshinPulse ngay hôm nay để bảo vệ bản thân và giúp gia đình yên tâm.",
            footer_brand: "Ứng dụng tự động phát hiện bất thường và gửi cảnh báo khẩn cấp cho người nước ngoài tại Nhật."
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