// Texts that are not garbled, one for each language of the tool and the two charsets of no language of it, and some a
// person pastes that are not prose: none of them should be taken for a garbled one.

import type { LanguageChoice } from "$domain";

export const INTACT: readonly (readonly [string, LanguageChoice])[] = [
    ["오늘 회의는 오후 3시에 시작합니다. 자료는 메일로 보내 드렸어요.", "ko"],
    ["明日の会議は午後3時からです。資料はメールで送りました。", "ja"],
    ["明天的会议下午三点开始，资料已经通过邮件发送。", "zh-hans"],
    ["明天的會議下午三點開始，資料已經透過郵件寄出。", "zh-hant"],
    ["The meeting starts at 3 p.m. tomorrow; I’ve emailed the slides.", "en"],
    ["La reunión empieza mañana a las tres; ya envié la presentación.", "es"],
    ["La réunion commence demain à 15 h ; j’ai envoyé les diapositives.", "fr"],
    ["A reunião começa amanhã às três; já enviei os slides.", "pt"],
    ["Die Besprechung beginnt morgen um 15 Uhr; ich habe die Folien geschickt.", "de"],
    ["La riunione inizierà domani alle 15; ho già inviato le slide.", "it"],
    ["De vergadering begint morgen om drie uur; ik heb de dia’s gemaild.", "nl"],
    ["Mötet börjar i morgon klockan tre; jag har mejlat bilderna.", "sv"],
    ["Rapat dimulai besok pukul tiga; saya sudah mengirim slidenya.", "id"],
    ["Spotkanie zaczyna się jutro o piętnastej; wysłałem już slajdy.", "pl"],
    ["Toplantı yarın saat üçte başlıyor; slaytları e-postayla gönderdim.", "tr"],
    ["Cuộc họp bắt đầu lúc ba giờ chiều mai; tôi đã gửi tài liệu qua email.", "vi"],
    ["Встреча начнётся завтра в три часа; я уже отправил слайды.", "ru"],
    ["การประชุมจะเริ่มพรุ่งนี้บ่ายสามโมง ฉันส่งสไลด์ทางอีเมลแล้ว", "th"],
    ["يبدأ الاجتماع غدًا في الساعة الثالثة، وقد أرسلت الشرائح بالبريد.", "ar"],
    ["बैठक कल दोपहर तीन बजे शुरू होगी; मैंने स्लाइड ईमेल कर दी हैं।", "hi"],
    ["Η συνάντηση αρχίζει αύριο στις τρεις· έστειλα ήδη τις διαφάνειες.", "any"],
    ["הפגישה מתחילה מחר בשלוש; כבר שלחתי את השקפים.", "any"],
    ["README.md 파일을 열고 `npm install` 을 실행하세요: https://example.com/a?b=c&d=1", "ko"],
    ["const doubled = values.map((v) => v * 2); // 두 배로", "ko"],
    ["Name: Kim <kim@example.com>, Tel: +82-10-1234-5678", "en"],
    ["価格は¥1,200（税込）です。", "ja"],
    ["Total: €12.50 — 20% off!", "en"],
];
