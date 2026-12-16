import type { Explanation } from "./table";

export const vi: Explanation = {
    list: "Các chủ đề giải thích",
    topics: {
        why: {
            title: "Vì sao văn bản bị lỗi ký tự",
            summary: "Cùng các byte nhưng đọc theo quy tắc khác",
            blocks: [
                {
                    p: "Máy tính lưu văn bản dưới dạng byte — những con số từ 0 đến 255. Quy tắc cho biết byte nào ứng với ký tự nào gọi là bảng mã (encoding): UTF-8, EUC-KR, Shift_JIS, Windows-1252 và nhiều bảng mã khác.",
                },
                {
                    p: "Khi chương trình mở văn bản dùng bảng mã khác với chương trình đã lưu nó, cùng những byte ấy sẽ bị đọc thành ký tự khác. Văn bản hỏng theo kiểu này gọi là mojibake, từ tiếng Nhật 文字化け — ta vẫn quen gọi là lỗi ký tự hay “lỗi font”.",
                },
                { examples: "Ví dụ" },
                {
                    p: "Khi lưu bằng UTF-8, chữ é trong “café” thành hai byte. Mở bằng Windows-1252, bảng mã đọc mỗi byte thành một ký tự, thì hai byte đó thành hai ký tự: “Ã©”.",
                },
                {
                    p: "Văn bản bị lỗi ký tự thường khôi phục được: tạo lại các byte bằng bảng mã mà nó đã bị đọc nhầm, rồi đọc các byte đó bằng bảng mã đã dùng để viết. Tuy vậy, những byte bị bỏ đi trong lúc đọc thì không lấy lại được — xem “Văn bản không thể khôi phục”.",
                },
            ],
        },
        shapes: {
            title: "Tìm nguyên nhân qua hình dạng lỗi",
            summary: "Ã · ì• · ÇÑ · 縺 · 浣 …",
            blocks: [
                {
                    p: "Hình dạng của văn bản bị lỗi gợi ý nó đã hỏng như thế nào. Các dạng lỗi bên dưới là những gì trình duyệt này đang đọc ra lúc này. Bấm “Thử” để khôi phục một mẫu trong thẻ “Sửa lỗi ký tự”.",
                },
                { examples: "Hình dạng và nguyên nhân" },
                {
                    p: "Những dạng lỗi trông giống nhau có thể có nguyên nhân khác nhau. Thẻ “Sửa lỗi ký tự” thử mọi cặp bảng mã, gộp các cặp cho ra cùng một văn bản và hiển thị cặp phổ biến nhất làm nguyên nhân.",
                },
            ],
        },
        lost: {
            title: "Văn bản không thể khôi phục",
            summary: "� · 占쏙옙 · ???",
            blocks: [
                {
                    p: "� (U+FFFD) là ký tự được đặt vào chỗ những byte không đọc được. Lúc đó các byte gốc đã bị bỏ đi, nên ký tự vốn ở đó không thể lấy lại bằng bất kỳ cách nào.",
                },
                { examples: "Ví dụ" },
                {
                    list: [
                        "Văn bản viết bằng EUC-KR, Shift_JIS hay GBK mà bị đọc theo UTF-8 thì gần như toàn bộ biến thành �.",
                        "占쏙옙, 锟斤拷 và 鐃緒申 là văn bản chứa � đã được lưu bằng UTF-8 rồi bị đọc theo EUC-KR, GBK hoặc EUC-JP. Các ký tự gốc đã mất từ trước đó.",
                        "??? — những ký tự mà bảng mã không có đã thành dấu hỏi khi văn bản được lưu. Chỉ còn lại dấu hỏi, nên không thể biết ký tự gốc là gì.",
                        "Khi chỉ một phần văn bản thành �, như văn bản UTF-8 bị đọc theo EUC-KR, thì chỉ phần còn lại khôi phục được.",
                    ],
                },
                {
                    p: "Nếu vẫn còn tệp gốc, hãy mở nó trong thẻ “Sửa lỗi ký tự”. Các byte trong tệp vẫn còn nguyên, nên đọc đúng bảng mã là khôi phục được trọn vẹn.",
                },
            ],
        },
        prevent: {
            title: "Phòng tránh lỗi ký tự",
            summary: "Lưu bằng UTF-8 · CSV trong Excel",
            blocks: [
                {
                    list: [
                        "Hãy lưu văn bản và tệp bằng UTF-8. Gần như mọi chương trình và trang web hiện nay đều mặc định đọc UTF-8.",
                        "Nếu tệp CSV UTF-8 bị lỗi ký tự khi mở trong Excel, hãy lưu nó kèm BOM ở đầu tệp — Excel mở đúng tệp CSV UTF-8 có BOM. Mở tệp CSV trong thẻ “Sửa lỗi ký tự” rồi tải xuống là BOM sẽ được thêm vào.",
                        'Khai báo bảng mã của trang web bằng <meta charset="utf-8">.',
                        "Chuyển các tệp lưu bằng bảng mã cũ (EUC-KR, Shift_JIS…) sang UTF-8 trong thẻ “Sửa lỗi ký tự”, chúng sẽ không bị lỗi nữa.",
                        "Tên tệp tạo trên Mac mà ở nơi khác hiện thành ㅎㅏㄴㄱㅡㄹ thì không phải lỗi ký tự — các chữ của nó được lưu ở dạng tách rời. Dán vào thẻ “Sửa lỗi ký tự” để ghép lại.",
                    ],
                },
            ],
        },
        how: {
            title: "Công cụ này làm gì",
            summary: "Đọc mọi cặp, xếp hạng theo điểm",
            blocks: [
                {
                    p: "Công cụ chuyển văn bản đã dán trở lại thành byte theo từng bảng mã trong {read} bảng mã có thể đã dùng để đọc nó, rồi đọc lại các byte đó theo từng bảng mã trong {written} bảng mã có thể đã dùng để viết: mọi bảng mã mà trình duyệt đọc được, cùng IBM437, bảng mã từng dùng cho tên tệp trong zip.",
                },
                {
                    p: "Mỗi kết quả đọc được chấm điểm theo mức giống văn bản thật — loại chữ có đổi giữa chừng trong một từ không, chữ có thuộc ngôn ngữ đã chọn không, có những chuỗi ký tự chỉ gặp trong văn bản bị lỗi không, mất bao nhiêu ký tự — rồi được xếp hạng. Điểm không được hiển thị; kết quả đầu tiên chỉ được gắn “Khả năng cao nhất” khi nó vượt hẳn các kết quả khác.",
                },
                {
                    list: [
                        "Văn bản bị lỗi hai hay ba lần được gỡ từng lớp một.",
                        "Các ký tự ẩn bị rơi mất khi sao chép văn bản lỗi, các ký tự đã biến thành dấu cách, và các ký tự escape bị thiếu của ISO-2022-JP đều được bù lại.",
                        "Với những bảng mã có nhiều chuỗi byte cùng đọc thành một ký tự (Shift_JIS, Big5…), mọi chuỗi đều được thử.",
                        "Các chữ được lưu ở dạng tách rời (NFD) sẽ được ghép lại.",
                        "Văn bản không bị lỗi được giữ nguyên, kèm thông báo “Văn bản này có vẻ không bị lỗi ký tự.”",
                    ],
                },
                {
                    p: "Văn bản và tệp của bạn chỉ được xử lý trên thiết bị này. Không có gì được gửi đi đâu hay lưu lại trên thiết bị. Thứ duy nhất được lưu là thiết lập của bạn: ngôn ngữ gốc, BOM và thẻ mở gần nhất.",
                },
            ],
        },
    },
    shapes: {
        accent: "Ã hoặc Â đứng trước một chữ Latinh — các ngôn ngữ châu Âu có dấu",
        korean: "Chữ Latinh lẫn ì, ë, í và ký hiệu — tiếng Hàn",
        japanese: "Chữ Latinh lẫn æ, ã, è và ký hiệu — tiếng Nhật hoặc tiếng Trung",
        russian: "Ð và Ñ xen kẽ nhau — chữ Kirin, như tiếng Nga",
        "korean-legacy": "Vài chữ Latinh ngắn và ký hiệu (Ç, Ñ, ±, Û) — tiếng Hàn trong bảng mã cũ",
        "japanese-legacy": "Chữ Latinh lẫn dấu ngoặc kép và ký hiệu — tiếng Nhật trong bảng mã cũ",
        "russian-legacy": "Toàn chữ Latinh thường có dấu — tiếng Nga trong bảng mã cũ",
        "japanese-sjis": "Chữ Hán hiếm như 縺 và 繧 cùng kana nửa độ rộng — tiếng Nhật trong UTF-8",
        "chinese-gbk": "Chữ Hán và kana ghép lại vô nghĩa — tiếng Trung trong UTF-8",
        "korean-euckr": "Chữ Hán và chữ Hàn lạ lẫn với � — tiếng Hàn trong UTF-8, khôi phục được một phần",
        "lost-utf8": "Gần như toàn là � — văn bản bảng mã cũ bị đọc theo UTF-8",
        "lost-pair": "占쏙옙 — ký tự đã mất rồi lại được lưu lần nữa",
    },
    original: "Văn bản gốc",
    garbled: "Bị lỗi",
    cause: "Nguyên nhân",
    tryIt: "Thử",
};
