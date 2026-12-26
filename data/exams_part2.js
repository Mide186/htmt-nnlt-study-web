window.EXAMS_PART2 = [
  {
    "id": "exam_ee",
    "title": "Đề thi Cuối kỳ EE2009 – Mã đề 01 (Tham khảo)",
    "courseCode": "EE2009",
    "year": "2023–2024",
    "durationMinutes": 90,
    "description": "Đề thi cuối kỳ môn Hệ thống máy tính và Ngôn ngữ lập trình (Khoa Điện – Điện tử, ĐH Bách khoa TP.HCM), gồm 40 câu trắc nghiệm (6 điểm) và 3 câu tự luận LC-3 & C (4 điểm).",
    "sourceFile": "exam_ee.txt",
    "mcqs": [
      {
        "num": 1,
        "lo": "L.O.2.2",
        "question": "Các thành phần của một số dưới dạng dấu chấm động 32 bit theo chuẩn IEEE 754 bao gồm:",
        "code": null,
        "image": null,
        "options": [
          "1 bit dấu, 7 bit vùng mũ, 24 bit độ chính xác",
          "1 bit dấu, 8 bit vùng mũ, 23 bit độ chính xác",
          "8 bit vùng mũ, 24 bit độ chính xác",
          "7 bit vùng mũ, 25 bit bao gồm cả dấu và độ chính xác"
        ],
        "answer": 1,
        "explanation": "Theo chuẩn IEEE 754 độ chính xác đơn (single-precision, 32 bit), cấu trúc gồm: 1 bit dấu (sign, bit 31), 8 bit phần mũ lệch 127 (exponent, bit 30..23) và 23 bit phần trị/độ chính xác (fraction/mantissa, bit 22..0). Tổng: 1 + 8 + 23 = 32 bit."
      },
      {
        "num": 2,
        "lo": "L.O.3.1",
        "question": "Cho mạch được ghép từ các transistor MOS như hình bên dưới. Mạch trên thực hiện chức năng của cổng logic nào?",
        "code": null,
        "image": "assets/exam-images/exam_ee_p2_x255.png",
        "options": [
          "NAND",
          "NOR",
          "AND",
          "OR"
        ],
        "answer": 1,
        "explanation": "Mạng kéo lên (pull-up) gồm 2 transistor PMOS mắc nối tiếp: ngõ ra C chỉ được nối lên nguồn (C = 1) khi cả hai PMOS cùng dẫn, tức A = 0 VÀ B = 0. Mạng kéo xuống (pull-down) gồm 2 transistor NMOS mắc song song: ngõ ra C bị kéo xuống mass (C = 0) khi A = 1 HOẶC B = 1. Do đó C = NOT(A + B), đây là cổng NOR."
      },
      {
        "num": 3,
        "lo": "L.O.2.1",
        "question": "Xét khối mở rộng dấu SEXT từ 9 bit (đầu vào) thành 16 bit (đầu ra), nếu đầu vào SEXT là 110010011 thì đầu ra sẽ là:",
        "code": null,
        "image": null,
        "options": [
          "0000000110010011",
          "1111111110010011",
          "0000000010010011",
          "1111111111101100"
        ],
        "answer": 1,
        "explanation": "Khối mở rộng dấu (Sign Extension – SEXT) sao chép bit dấu (MSB – bit trái nhất) của đầu vào lấp đầy các bit cao mới thêm vào. Đầu vào 9 bit là 110010011 có MSB = 1, cần thêm 16 - 9 = 7 bit '1' ở phía trước: 1111111 + 110010011 = 1111111110010011."
      },
      {
        "num": 4,
        "lo": "L.O.6.3",
        "question": "Cho đoạn chương trình sau. Biến y sẽ được cấp vùng nhớ có kích thước:",
        "code": "union exam223 {\n    char a;\n    double x;\n} y;",
        "image": null,
        "options": [
          "2 byte",
          "6 byte",
          "4 byte",
          "8 byte"
        ],
        "answer": 3,
        "explanation": "Các thành phần trong kiểu union dùng chung một vùng nhớ bắt đầu từ cùng địa chỉ, nên kích thước của union bằng kích thước thành phần lớn nhất: max(sizeof(char), sizeof(double)) = max(1, 8) = 8 byte."
      },
      {
        "num": 5,
        "lo": "L.O.6.2",
        "question": "Cho khai báo các biến như sau. Chọn phát biểu đúng nhất:",
        "code": "int y[30], *pint;",
        "image": null,
        "options": [
          "pint = y;",
          "pint = &y[31];",
          "Cả a và b đều đúng",
          "a đúng và b sai"
        ],
        "answer": 3,
        "explanation": "Tên mảng y biểu diễn địa chỉ phần tử đầu tiên &y[0] (kiểu int *), nên lệnh pint = y; hoàn toàn đúng. Trong khi đó mảng y[30] chỉ có 30 phần tử với chỉ số hợp lệ từ 0 đến 29; việc lấy địa chỉ &y[31] vượt quá biên vùng nhớ của mảng (out-of-bounds, hành vi không xác định). Vì vậy a đúng và b sai."
      },
      {
        "num": 6,
        "lo": "L.O.6.3",
        "question": "Cho khai báo kiểu dữ liệu phức hợp như sau. Kết quả trả về của hàm sizeof(struct xyz) là:",
        "code": "struct xyz {\n    float a[10], b;\n} sv;",
        "image": null,
        "options": [
          "36",
          "40",
          "44",
          "48"
        ],
        "answer": 2,
        "explanation": "Kiểu float chiếm 4 byte. Mảng float a[10] chiếm 10 × 4 = 40 byte, biến float b chiếm 4 byte. Cả hai trường cùng kiểu float (căn biên 4 byte, không phát sinh padding), nên sizeof(struct xyz) = 40 + 4 = 44 byte."
      },
      {
        "num": 7,
        "lo": "L.O.3.1",
        "question": "Cho mạch được ghép từ các transistor MOS như hình bên dưới. Mạch trên thực hiện chức năng của cổng logic nào?",
        "code": null,
        "image": "assets/exam-images/exam_ee_p3_x7.png",
        "options": [
          "OR",
          "NOR",
          "AND",
          "NAND"
        ],
        "answer": 2,
        "explanation": "Mạch gồm 2 tầng nối tiếp: Tầng 1 có 2 PMOS mắc song song ở trên và 2 NMOS mắc nối tiếp ở dưới, thực hiện cổng NAND: NOT(A · B). Tầng 2 gồm 1 PMOS và 1 NMOS mắc nối tiếp là cổng đảo NOT. Đảo ngõ ra của NAND thu được NOT(NOT(A · B)) = A · B, chính là cổng AND."
      },
      {
        "num": 8,
        "lo": "L.O.6.2",
        "question": "Chuỗi kí tự \"Xin chao 2024\" có thể nhập vào mảng char a[20] (các đáp án ghi tên mảng là s) bằng lệnh:",
        "code": null,
        "image": null,
        "options": [
          "gets(s);",
          "scanf(\"%s\", &s);",
          "scanf(\"%s\", s);",
          "Cả hai lệnh câu a và c"
        ],
        "answer": 0,
        "explanation": "Chuỗi \"Xin chao 2024\" có chứa khoảng trắng. Hàm scanf(\"%s\", s) chỉ đọc đến ký tự khoảng trắng đầu tiên nên chỉ nhận được \"Xin\", không đọc hết chuỗi. Chỉ hàm gets(s) mới đọc cả dòng bao gồm khoảng trắng cho đến khi gặp phím Enter. (Lưu ý: đề gốc in nhầm tên mảng a[20] ở câu dẫn và s ở các phương án.)"
      },
      {
        "num": 9,
        "lo": "L.O.5.2",
        "question": "Trong dòng khai báo biến sau, có bao nhiêu biến đặt tên đúng quy cách danh hiệu không chuẩn của ngôn ngữ C?",
        "code": "int Main, while, Begin;",
        "image": null,
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 2,
        "explanation": "Ngôn ngữ C phân biệt chữ hoa và chữ thường: 'Main' là tên biến hợp lệ (khác hàm main và không phải từ khóa); 'Begin' là tên biến hợp lệ (C không dùng từ khóa begin như Pascal); 'while' KHÔNG hợp lệ vì là từ khóa dành riêng của C. Vậy có 2 biến đặt tên đúng quy cách."
      },
      {
        "num": 10,
        "lo": "L.O.2.1",
        "question": "Số -64 được biểu diễn theo kiểu char (8 bit) là:",
        "code": null,
        "image": null,
        "options": [
          "11000000",
          "10100000",
          "01000000",
          "10111111"
        ],
        "answer": 0,
        "explanation": "Biểu diễn bù 2 trên 8 bit: +64 = 01000000₂. Đảo tất cả các bit (bù 1) được 10111111₂. Cộng thêm 1 (bù 2) được 11000000₂. Kiểm tra lại: -128 + 64 = -64."
      },
      {
        "num": 11,
        "lo": "L.O.5.2",
        "question": "Đoạn chương trình sau in ra giá trị bao nhiêu?",
        "code": "main() {\n    char ch = 200;\n    printf(\"%d\", ch);\n}",
        "image": null,
        "options": [
          "Trình biên dịch báo lỗi",
          "200",
          "44",
          "-56"
        ],
        "answer": 3,
        "explanation": "Kiểu char mặc định có dấu (signed char, 8 bit) có miền giá trị từ -128 đến 127. Giá trị 200 (11001000₂) vượt quá 127 nên bị hiểu theo số bù 2 có dấu: 200 - 256 = -56. Khi in với định dạng %d, kết quả là -56."
      },
      {
        "num": 12,
        "lo": "L.O.5.2",
        "question": "Sau khi chạy đoạn chương trình sau, các biến c và d lần lượt có giá trị bao nhiêu?",
        "code": "main() {\n    int a, b, c, d;\n    a = b = d = 2;\n    d = (a) | (c = b - 1);\n}",
        "image": null,
        "options": [
          "c = 1, d = 3",
          "c = 2, d = 2",
          "c = 1, d = 1",
          "c = 0, d = 0"
        ],
        "answer": 0,
        "explanation": "Ban đầu a = 2, b = 2, d = 2. Biểu thức (c = b - 1) tính 2 - 1 = 1 và gán c = 1. Phép toán OR từng bit (|): d = a | c = 2 | 1 = (10₂) | (01₂) = 11₂ = 3. Vậy c = 1 và d = 3."
      },
      {
        "num": 13,
        "lo": "L.O.5.3",
        "question": "Cho đoạn chương trình sau (dùng cho câu 13 và 14). Chương trình trên in ra giá trị nào?",
        "code": "main() {\n    int S = 0, N = 20, i = 0;\n    for (; i < N; i += 2) {\n        if (i == 6) break;\n        S += ++i;\n    }\n    printf(\"%d %d\", i, S);\n}",
        "image": null,
        "options": [
          "6 5",
          "6 12",
          "7 5",
          "7 12"
        ],
        "answer": 0,
        "explanation": "Theo dõi từng vòng lặp:\n- Lần 1: i = 0 < 20, i != 6 → ++i làm i = 1, S = 0 + 1 = 1; cuối vòng i += 2 → i = 3.\n- Lần 2: i = 3 < 20, i != 6 → ++i làm i = 4, S = 1 + 4 = 5; cuối vòng i += 2 → i = 6.\n- Lần 3: i = 6 < 20, gặp if (i == 6) break; nên thoát vòng lặp ngay.\nGiá trị in ra là i = 6 và S = 5 → \"6 5\"."
      },
      {
        "num": 14,
        "lo": "L.O.5.3",
        "question": "Nếu thay lệnh break bằng lệnh continue trong đoạn chương trình trên thì chương trình sẽ in ra giá trị nào?",
        "code": "main() {\n    int S = 0, N = 20, i = 0;\n    for (; i < N; i += 2) {\n        if (i == 6) continue;\n        S += ++i;\n    }\n    printf(\"%d %d\", i, S);\n}",
        "image": null,
        "options": [
          "9 30",
          "11 14",
          "20 42",
          "20 59"
        ],
        "answer": 3,
        "explanation": "Theo dõi các vòng lặp khi thay bằng continue:\n- i = 0 → ++i = 1, S = 1, bước nhảy i += 2 → i = 3.\n- i = 3 → ++i = 4, S = 5, i += 2 → i = 6.\n- i = 6 → continue (bỏ qua S += ++i), i += 2 → i = 8.\n- i = 8 → ++i = 9, S = 14, i += 2 → i = 11.\n- i = 11 → ++i = 12, S = 26, i += 2 → i = 14.\n- i = 14 → ++i = 15, S = 41, i += 2 → i = 17.\n- i = 17 → ++i = 18, S = 59, i += 2 → i = 20.\nKiểm tra 20 < 20 sai → dừng vòng lặp. In ra \"20 59\"."
      },
      {
        "num": 15,
        "lo": "L.O.5.4",
        "question": "Cho đoạn chương trình sau (dùng cho các câu từ 15 đến 17). Đặc điểm của hàm func(int a) là:",
        "code": "#include <stdio.h>\n#include <conio.h>\nint func(int a);\nmain() {\n    int i = 1, N = 3, S = 0;\n    for (; i < N; i++) S += func(i);\n    printf(\"%d\", S);\n}\nint func(int a) {\n    if (a == 1) return 1;\n    else return a * func(a - 1);\n}",
        "image": null,
        "options": [
          "Hàm đệ quy thuộc kiểu tham số biến và trả về một trị kiểu int.",
          "Hàm đệ quy thuộc kiểu tham số trị và trả về một trị kiểu int.",
          "Hàm thực hiện đệ quy với vòng lặp vô tận.",
          "Cả b và c."
        ],
        "answer": 1,
        "explanation": "Hàm func tự gọi lại chính nó (hàm đệ quy tính giai thừa a!), có tham số hình thức là int a (truyền tham trị – pass by value), trả về giá trị kiểu int và có điều kiện dừng khi a == 1 (với i = 1, 2 trong main hàm luôn dừng, không vô tận)."
      },
      {
        "num": 16,
        "lo": "L.O.5.4",
        "question": "Trong chương trình ở câu 15, hàm func được gọi bao nhiêu lần?",
        "code": "#include <stdio.h>\n#include <conio.h>\nint func(int a);\nmain() {\n    int i = 1, N = 3, S = 0;\n    for (; i < N; i++) S += func(i);\n    printf(\"%d\", S);\n}\nint func(int a) {\n    if (a == 1) return 1;\n    else return a * func(a - 1);\n}",
        "image": null,
        "options": [
          "2",
          "3",
          "4",
          "Chương trình sẽ gọi hàm vô số lần vì gặp vòng đệ quy vô tận"
        ],
        "answer": 1,
        "explanation": "Vòng lặp chạy với i = 1 và i = 2 (vì điều kiện là i < 3):\n- Khi i = 1: gọi func(1) → trả về 1 (1 lần gọi).\n- Khi i = 2: gọi func(2) → gọi đệ quy func(1) → trả về 2 × 1 = 2 (2 lần gọi).\nTổng số lần gọi hàm func là 1 + 2 = 3 lần."
      },
      {
        "num": 17,
        "lo": "L.O.5.3",
        "question": "Giá trị in ra màn hình của chương trình ở câu 15 là bao nhiêu?",
        "code": "#include <stdio.h>\n#include <conio.h>\nint func(int a);\nmain() {\n    int i = 1, N = 3, S = 0;\n    for (; i < N; i++) S += func(i);\n    printf(\"%d\", S);\n}\nint func(int a) {\n    if (a == 1) return 1;\n    else return a * func(a - 1);\n}",
        "image": null,
        "options": [
          "3",
          "4",
          "5",
          "Không in ra giá trị nào."
        ],
        "answer": 0,
        "explanation": "Vòng lặp tính S = func(1) + func(2) = 1! + 2! = 1 + 2 = 3. Do đó chương trình in ra màn hình giá trị 3."
      },
      {
        "num": 18,
        "lo": "L.O.6.2",
        "question": "Cho các khai báo biến sau và các phát biểu:\n1. Biến a có kích thước lớn hơn biến b.\n2. Biến pa có kích thước lớn hơn biến pb.\n3. Biến pa có thể lưu địa chỉ của biến a.\nChọn đáp án đúng:",
        "code": "int a, *pa;\nchar b, *pb;",
        "image": null,
        "options": [
          "Phát biểu 1, 2 và 3 đúng",
          "Phát biểu 1 và 2 đúng",
          "Phát biểu 1 và 3 đúng",
          "Phát biểu 2 và 3 đúng"
        ],
        "answer": 2,
        "explanation": "- Phát biểu 1 ĐÚNG: sizeof(int) = 4 byte (hoặc 2 byte trên hệ 16-bit) > sizeof(char) = 1 byte.\n- Phát biểu 2 SAI: mọi biến con trỏ trên cùng một kiến trúc máy tính đều có kích thước bằng nhau (4 byte trên 32-bit hoặc 8 byte trên 64-bit), không phụ thuộc kiểu dữ liệu mà nó trỏ tới.\n- Phát biểu 3 ĐÚNG: pa là con trỏ int * nên lưu được địa chỉ &a của biến int a."
      },
      {
        "num": 19,
        "lo": "L.O.6.1",
        "question": "Cho đoạn chương trình sau (dùng cho câu 19 và 20). Trong đoạn chương trình trên, có bao nhiêu câu lệnh bị lỗi?",
        "code": "#include <stdio.h>\n#include <conio.h>\nchar a[10] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9};\nmain() {\n    char *pa;\n    pa = a;\n    pa += 3;\n    printf(\"%d\", *pa);\n}",
        "image": null,
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 0,
        "explanation": "Tất cả các câu lệnh đều hoàn toàn hợp lệ trong C: mảng a khởi tạo đúng; pa là biến con trỏ kiểu char * nên gán pa = a; hợp lệ; tăng con trỏ pa += 3; hợp lệ (dịch sang phần tử a[3]); in *pa (kiểu char tự mở rộng sang int) bằng %d hoàn toàn hợp lệ. Vậy có 0 câu lệnh bị lỗi."
      },
      {
        "num": 20,
        "lo": "L.O.6.2",
        "question": "Giả sử đã xóa bỏ đi những câu lệnh lỗi (nếu có) trong đoạn chương trình ở câu 19, chương trình in ra giá trị bao nhiêu?",
        "code": "#include <stdio.h>\n#include <conio.h>\nchar a[10] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9};\nmain() {\n    char *pa;\n    pa = a;\n    pa += 3;\n    printf(\"%d\", *pa);\n}",
        "image": null,
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 3,
        "explanation": "Ban đầu pa = a trỏ tới a[0]. Sau lệnh pa += 3, con trỏ pa trỏ tới phần tử a[3]. Do đó *pa = a[3] = 3."
      },
      {
        "num": 21,
        "lo": "L.O.5.4",
        "question": "Cho đoạn chương trình sau. Chọn kết quả đúng:",
        "code": "int a = 2, b = 3, c;\nc = -(a = 3) * 2 + (b -= 1) * 3;",
        "image": null,
        "options": [
          "b = 0",
          "b = 2",
          "b = 4",
          "b = 6"
        ],
        "answer": 1,
        "explanation": "Trong biểu thức c = -(a = 3) * 2 + (b -= 1) * 3:\n- (a = 3) gán a = 3 → -(3) * 2 = -6.\n- (b -= 1) tương đương b = b - 1 = 3 - 1 = 2 → 2 * 3 = 6.\n- c = -6 + 6 = 0.\nGiá trị của biến b sau câu lệnh là 2."
      },
      {
        "num": 22,
        "lo": "L.O.5.4",
        "question": "Cho đoạn chương trình sau. Chọn kết quả đúng:",
        "code": "int s, i;\ns = i = 5;\nwhile (i > 0);\n    s *= i--;",
        "image": null,
        "options": [
          "s = 600",
          "s = 300",
          "Chương trình có lỗi",
          "Chương trình rơi vào vòng lặp vô tận"
        ],
        "answer": 3,
        "explanation": "Lưu ý dấu chấm phẩy ';' ngay sau while (i > 0);. Điều này khiến thân vòng while trở thành câu lệnh rỗng, còn lệnh s *= i--; nằm ngoài vòng while. Vì i = 5 luôn > 0 và không hề thay đổi trong thân vòng lặp rỗng nên chương trình rơi vào vòng lặp vô tận."
      },
      {
        "num": 23,
        "lo": "L.O.5.4",
        "question": "Cho đoạn chương trình sau. Chọn kết quả đúng:",
        "code": "int i, s = 0;\nfor (i = 4; i > 0; i--) {\n    if (i % 2)\n        continue;\n    s += i;\n}",
        "image": null,
        "options": [
          "s = 2",
          "s = 4",
          "s = 6",
          "s = 10"
        ],
        "answer": 2,
        "explanation": "Biến i chạy từ 4 xuống 1:\n- i = 4: 4 % 2 = 0 (sai) → s += 4 → s = 4.\n- i = 3: 3 % 2 = 1 (đúng) → continue.\n- i = 2: 2 % 2 = 0 (sai) → s += 2 → s = 6.\n- i = 1: 1 % 2 = 1 (đúng) → continue.\nKết thúc vòng lặp, s = 6."
      },
      {
        "num": 24,
        "lo": "L.O.5.4",
        "question": "Cho định nghĩa hàm như sau. Kết quả trả về khi gọi hàm f(1) là:",
        "code": "int f(int a) {\n    static int t;\n    t = a + 2;\n    return t;\n}",
        "image": null,
        "options": [
          "Trị rác",
          "3",
          "2",
          "1"
        ],
        "answer": 1,
        "explanation": "Khi gọi f(1), tham số a = 1. Biến tĩnh t được gán giá trị trực tiếp t = a + 2 = 1 + 2 = 3 rồi trả về. Kết quả trả về là 3."
      },
      {
        "num": 25,
        "lo": "L.O.5.2",
        "question": "Cho đoạn chương trình sau. Biến a và b có giá trị lần lượt là:",
        "code": "char a, b;\na = 10;\nb = a <<= 2;",
        "image": null,
        "options": [
          "10 và 20",
          "10 và 40",
          "20 và 20",
          "40 và 40"
        ],
        "answer": 3,
        "explanation": "Toán tử dịch trái kết hợp gán (<<=) thực hiện a = a << 2 = 10 × 2² = 40, làm thay đổi trực tiếp giá trị của a thành 40. Giá trị của biểu thức gán (40) tiếp tục được gán cho b. Do đó a = 40 và b = 40."
      },
      {
        "num": 26,
        "lo": "L.O.6.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "int a = 0x2812;\nchar *pchar;\npchar = (char *)&a;\nprintf(\"\\n %d\\n\", *pchar);",
        "image": null,
        "options": [
          "4",
          "12",
          "18",
          "28"
        ],
        "answer": 2,
        "explanation": "Trên kiến trúc x86/PC dùng thứ tự byte Little-Endian, byte có trọng số thấp nhất của số nguyên a = 0x00002812 là 0x12 được lưu ở địa chỉ bộ nhớ thấp nhất (&a). Con trỏ char *pchar trỏ đúng vào byte đầu tiên này nên *pchar = 0x12 = 1 × 16 + 2 = 18."
      },
      {
        "num": 27,
        "lo": "L.O.5.3",
        "question": "Cho chương trình sau (dùng cho câu 27 và 28). Biến a[5] có giá trị là:",
        "code": "int i, a[15];\na[0] = 0; a[1] = 1;\nfor (i = 2; i < 15; i++)\n    a[i] = a[i - 1] + a[i - 2];",
        "image": null,
        "options": [
          "2",
          "3",
          "5",
          "13"
        ],
        "answer": 2,
        "explanation": "Đây là dãy Fibonacci: a[0] = 0, a[1] = 1, a[2] = 1, a[3] = 2, a[4] = 3, a[5] = 5."
      },
      {
        "num": 28,
        "lo": "L.O.5.3",
        "question": "Với đoạn chương trình ở câu 27, biến a[13] có giá trị là:",
        "code": "int i, a[15];\na[0] = 0; a[1] = 1;\nfor (i = 2; i < 15; i++)\n    a[i] = a[i - 1] + a[i - 2];",
        "image": null,
        "options": [
          "144",
          "89",
          "-23",
          "233"
        ],
        "answer": 3,
        "explanation": "Mảng khai báo kiểu int (không bị tràn 8 bit như kiểu char). Tiếp tục tính dãy Fibonacci: a[6] = 8, a[7] = 13, a[8] = 21, a[9] = 34, a[10] = 55, a[11] = 89, a[12] = 144, a[13] = 89 + 144 = 233."
      },
      {
        "num": 29,
        "lo": "L.O.6.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "char s[40];\nstrcpy(s, \"Chao mung hoc ky 231!\");\nprintf(\"%d\", strlen(s));",
        "image": null,
        "options": [
          "22",
          "21",
          "20",
          "19"
        ],
        "answer": 1,
        "explanation": "Hàm strlen(s) đếm số ký tự của chuỗi (tính cả khoảng trắng và dấu chấm than, không tính ký tự kết thúc '\\0'): \"Chao\" (4) + \" \" (1) + \"mung\" (4) + \" \" (1) + \"hoc\" (3) + \" \" (1) + \"ky\" (2) + \" \" (1) + \"231!\" (4) = 21 ký tự."
      },
      {
        "num": 30,
        "lo": "L.O.6.2",
        "question": "Cho đoạn chương trình sau. Mảng g chứa chuỗi ký tự:",
        "code": "char s[20], g[20], i;\nstrcpy(s, \"BLKW\");\nstrcpy(g, s);\nfor (i = 0; i < strlen(s); i++)\n    g[i] = s[i] - i;",
        "image": null,
        "options": [
          "\"BKIT\"",
          "\"BKHC\"",
          "\"BKHCM\"",
          "\"CKIT\""
        ],
        "answer": 0,
        "explanation": "Tính từng ký tự theo bảng mã ASCII:\n- i = 0: g[0] = 'B' - 0 = 'B'\n- i = 1: g[1] = 'L' - 1 = 'K'\n- i = 2: g[2] = 'K' - 2 = 'I'\n- i = 3: g[3] = 'W' - 3 = 'T'\nKý tự '\\0' ở cuối g[4] giữ nguyên từ strcpy(g, s). Vậy g chứa chuỗi \"BKIT\"."
      },
      {
        "num": 31,
        "lo": "L.O.6.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "char s = 'a';\nprintf(\"\\n%d\\n\", s);",
        "image": null,
        "options": [
          "a",
          "65",
          "97",
          "'a'"
        ],
        "answer": 2,
        "explanation": "Định dạng %d in giá trị số nguyên (mã ASCII thập phân) của ký tự. Trong bảng mã ASCII, 'A' = 65 còn 'a' = 97 (0x61). Do đó màn hình in ra 97."
      },
      {
        "num": 32,
        "lo": "L.O.6.1",
        "question": "Cho đoạn chương trình sau. Các phần tử được gán cho mảng s lần lượt là:",
        "code": "char i, s[4];\nfor (i = 0; i <= 4; i++)\n    s[i] = i % 2 ? (i * i) : (i + i);",
        "image": null,
        "options": [
          "0, 1, 4, 9, 8",
          "0, 1, 4, 6, 16",
          "0, 2, 4, 9, 16",
          "0, 2, 4, 6, 16"
        ],
        "answer": 0,
        "explanation": "Toán tử ba ngôi chọn (i * i) nếu i lẻ (i % 2 == 1) và chọn (i + i) nếu i chẵn (i % 2 == 0):\n- i = 0 (chẵn): 0 + 0 = 0\n- i = 1 (lẻ): 1 × 1 = 1\n- i = 2 (chẵn): 2 + 2 = 4\n- i = 3 (lẻ): 3 × 3 = 9\n- i = 4 (chẵn): 4 + 4 = 8\nVậy dãy giá trị là 0, 1, 4, 9, 8. (Lưu ý: đề gốc khai báo s[4] nhưng vòng lặp chạy i <= 4 là lỗi biên nhỏ của đề; xét 5 giá trị tính được ta chọn đáp án a.)"
      },
      {
        "num": 33,
        "lo": "L.O.5.3",
        "question": "Cho đoạn chương trình sau. Biến xn có giá trị là:",
        "code": "int i, x = 2, n = 5, xn;\nfor (i = 1, xn = 1; i <= n; i++)\n    xn *= x;",
        "image": null,
        "options": [
          "Đoạn chương trình bị lỗi",
          "2",
          "32",
          "64"
        ],
        "answer": 2,
        "explanation": "Vòng lặp chạy 5 lần (i = 1, 2, 3, 4, 5), mỗi lần nhân xn với x = 2. Kết quả xn = 1 × 2⁵ = 32."
      },
      {
        "num": 34,
        "lo": "L.O.4.1",
        "question": "Trong các loại lệnh LC-3 dưới đây, lệnh nào không lấy dữ liệu từ bộ nhớ máy tính?",
        "code": null,
        "image": null,
        "options": [
          "Lệnh LD",
          "Lệnh LDI",
          "Lệnh LDR",
          "Lệnh LEA"
        ],
        "answer": 3,
        "explanation": "Các lệnh LD, LDI, LDR đều truy cập bộ nhớ để đọc dữ liệu nạp vào thanh ghi đích DR. Riêng lệnh LEA (Load Effective Address) chỉ tính địa chỉ PC + SEXT(PCoffset9) rồi nạp trực tiếp địa chỉ đó vào DR mà không hề đọc bộ nhớ."
      },
      {
        "num": 35,
        "lo": "L.O.4.1",
        "question": "Nhược điểm của nhóm lệnh di chuyển dữ liệu dạng PC-relative (LD/ST) so với các lệnh di chuyển dữ liệu gián tiếp (LDI/STI) là gì?",
        "code": null,
        "image": null,
        "options": [
          "Chỉ tác động được đến 128 ô nhớ xung quanh ô nhớ có địa chỉ là giá trị thanh ghi PC.",
          "Chỉ tác động được đến 256 ô nhớ xung quanh ô nhớ có địa chỉ là giá trị thanh ghi PC.",
          "Chỉ tác động được đến 512 ô nhớ xung quanh ô nhớ có địa chỉ là giá trị thanh ghi PC.",
          "Có thể tác động được đến toàn bộ vùng bộ nhớ."
        ],
        "answer": 2,
        "explanation": "Lệnh LD và ST dùng trường PCoffset9 (số bù 2 có dấu 9 bit) nên độ dời so với PC đã tăng chỉ nằm trong đoạn [-256, +255], tương ứng phạm vi 2⁹ = 512 ô nhớ xung quanh PC. Trong khi đó LDI/STI đọc một địa chỉ 16 bit từ bộ nhớ nên có thể truy xuất toàn bộ 2¹⁶ = 65536 ô nhớ."
      },
      {
        "num": 36,
        "lo": "L.O.4.1",
        "question": "LC-3 hỗ trợ trực tiếp các phép tính số học nào?",
        "code": null,
        "image": null,
        "options": [
          "Phép cộng",
          "Phép cộng, phép trừ",
          "Phép cộng, phép nhân",
          "Phép cộng, phép trừ, phép nhân"
        ],
        "answer": 0,
        "explanation": "Khối ALU trong kiến trúc LC-3 chỉ hỗ trợ trực tiếp 3 lệnh: ADD (cộng), AND và NOT (logic). Phép cộng là phép tính số học duy nhất được hỗ trợ trực tiếp; phép trừ hay nhân phải tổng hợp gián tiếp từ NOT, ADD và vòng lặp."
      },
      {
        "num": 37,
        "lo": "L.O.4.1",
        "question": "Cho đoạn chương trình hợp ngữ LC-3 sau (dùng cho 4 câu từ 37 đến 40). Có thể thay câu lệnh LD R1, MB bởi câu lệnh nào sau đây để ý nghĩa vẫn không đổi?",
        "code": "    .ORIG x3000\n    LD   R1, MB      ; x3000\n    IN               ; x3001\n    ADD  R2, R1, R0  ; x3002\n    LEA  R1, MC      ; x3003\n    STR  R2, R1, #0  ; x3004\n    HALT             ; x3005\nMA  .FILL x30        ; x3006\nMB  .FILL x-30       ; x3007\nMC  .FILL x20        ; x3008\n    .END",
        "image": null,
        "options": [
          "LD R1, MA",
          "LD R1, x6",
          "LD R1, MC",
          "Cả 3 câu còn lại đều sai"
        ],
        "answer": 1,
        "explanation": "Lệnh LD R1, MB đặt ở địa chỉ x3000. Khi thực thi lệnh này, PC đã tự động tăng lên x3001. Địa chỉ của nhãn MB là x3007. Độ dời tương đối so với PC là PCoffset9 = x3007 - x3001 = 6 = x6. Do đó có thể thay nhãn MB bằng độ dời trực tiếp x6: LD R1, x6."
      },
      {
        "num": 38,
        "lo": "L.O.4.1",
        "question": "Sau khi chạy hết chương trình LC-3 ở câu 37, giá trị của ô nhớ có địa chỉ x3007 là bao nhiêu?",
        "code": "    .ORIG x3000\n    LD   R1, MB      ; x3000\n    IN               ; x3001\n    ADD  R2, R1, R0  ; x3002\n    LEA  R1, MC      ; x3003\n    STR  R2, R1, #0  ; x3004\n    HALT             ; x3005\nMA  .FILL x30        ; x3006\nMB  .FILL x-30       ; x3007\nMC  .FILL x20        ; x3008\n    .END",
        "image": null,
        "options": [
          "32",
          "48",
          "-48",
          "Cả 3 câu còn lại đều sai"
        ],
        "answer": 2,
        "explanation": "Liệt kê địa chỉ các dòng lệnh từ x3000: x3000 (LD), x3001 (IN), x3002 (ADD), x3003 (LEA), x3004 (STR), x3005 (HALT), x3006 (MA), x3007 (MB), x3008 (MC). Chương trình chỉ ghi đè vào MC (x3008), không thay đổi ô nhớ MB (x3007). Giá trị tại x3007 là x-30 = -(3 × 16 + 0) = -48."
      },
      {
        "num": 39,
        "lo": "L.O.4.1",
        "question": "Trong chương trình LC-3 ở câu 37, lệnh LEA R1, MC có mã máy là gì?",
        "code": "    .ORIG x3000\n    LD   R1, MB      ; x3000\n    IN               ; x3001\n    ADD  R2, R1, R0  ; x3002\n    LEA  R1, MC      ; x3003\n    STR  R2, R1, #0  ; x3004\n    HALT             ; x3005\nMA  .FILL x30        ; x3006\nMB  .FILL x-30       ; x3007\nMC  .FILL x20        ; x3008\n    .END",
        "image": null,
        "options": [
          "1110 0000 0000 0101",
          "1110 0001 0000 0100",
          "1110 0001 0000 0101",
          "1110 0010 0000 0100"
        ],
        "answer": 3,
        "explanation": "Mã hóa lệnh LEA R1, MC (đặt tại x3003):\n- Opcode LEA (bit 15..12) = 1110\n- DR = R1 (bit 11..9) = 001\n- PC sau khi nạp lệnh = x3004; địa chỉ MC = x3008 → PCoffset9 = x3008 - x3004 = 4 = 000000100₂ (bit 8..0).\nGhép 16 bit: 1110 | 001 | 000000100 = 1110 0010 0000 0100."
      },
      {
        "num": 40,
        "lo": "L.O.4.1",
        "question": "Có thể mô tả ý nghĩa của chương trình LC-3 ở câu 37 bằng câu nào sau đây?",
        "code": "    .ORIG x3000\n    LD   R1, MB      ; x3000\n    IN               ; x3001\n    ADD  R2, R1, R0  ; x3002\n    LEA  R1, MC      ; x3003\n    STR  R2, R1, #0  ; x3004\n    HALT             ; x3005\nMA  .FILL x30        ; x3006\nMB  .FILL x-30       ; x3007\nMC  .FILL x20        ; x3008\n    .END",
        "image": null,
        "options": [
          "Nhập một số từ bàn phím, chuyển từ mã ASCII thành giá trị và lưu vào bộ nhớ.",
          "Nhập một số từ bàn phím, chuyển từ giá trị thành mã ASCII và lưu vào bộ nhớ.",
          "Nhập một kí tự in thường từ bàn phím, chuyển thành kí tự in hoa và lưu vào bộ nhớ.",
          "Nhập một kí tự in hoa từ bàn phím, chuyển thành kí tự in thường và lưu vào bộ nhớ."
        ],
        "answer": 0,
        "explanation": "Lệnh LD R1, MB nạp -x30 (-48) vào R1. Lệnh IN nhận 1 ký tự chữ số ('0'..'9', mã ASCII x30..x39) từ bàn phím vào R0. Lệnh ADD R2, R1, R0 tính R0 - x30 để chuyển từ mã ASCII sang giá trị số học (0..9). Cuối cùng LEA + STR lưu giá trị số này vào ô nhớ MC."
      }
    ],
    "essays": [
      {
        "num": 1,
        "points": "1,0 điểm",
        "title": "Hợp ngữ LC-3: Nhập 2 ký tự, tính AND và OR bit rồi lưu vào bộ nhớ (L.O.4.1)",
        "prompt": "Viết chương trình hợp ngữ LC-3 thực hiện yêu cầu sau:\na) Cho phép nhập lần lượt 2 ký tự từ bàn phím, lưu mã ASCII của 2 ký tự này vào các ô nhớ x5000, x5001. (0,5đ)\nb) Tính AND và OR bit 2 mã ASCII vừa nhập và lưu kết quả vào các ô nhớ x5002 và x5003. (0,5đ)",
        "approach": "1. Vì địa chỉ x5000 nằm ngoài tầm với PC-relative (±256 ô nhớ) của vùng mã lệnh x3000, ta khai báo hằng địa chỉ BASE .FILL x5000 rồi nạp vào thanh ghi nền R5 bằng LD R5, BASE để truy xuất x5000..x5003 thông qua STR với độ dời #0, #1, #2, #3.\n2. Dùng lệnh IN (TRAP x23) nhập lần lượt hai ký tự vào R0, sao chép sang R1, R2 và lưu vào x5000 (offset #0), x5001 (offset #1).\n3. Tính AND trực tiếp bằng lệnh AND R3, R1, R2 rồi lưu vào x5002.\n4. LC-3 không có lệnh OR trực tiếp, áp dụng định luật De Morgan: A OR B = NOT(NOT(A) AND NOT(B)) rồi lưu kết quả vào x5003.",
        "solutionCode": "        .ORIG x3000\n\n        LD   R5, BASE       ; R5 = x5000 (dia chi nen)\n\n        ; a) Nhap 2 ky tu va luu ma ASCII vao x5000, x5001\n        IN                  ; Nhap ky tu 1 -> R0\n        ADD  R1, R0, #0     ; R1 = ma ASCII ky tu 1\n        STR  R1, R5, #0     ; Luu R1 vao M[x5000]\n\n        IN                  ; Nhap ky tu 2 -> R0\n        ADD  R2, R0, #0     ; R2 = ma ASCII ky tu 2\n        STR  R2, R5, #1     ; Luu R2 vao M[x5001]\n\n        ; b) Tinh AND bit va luu vao x5002\n        AND  R3, R1, R2     ; R3 = R1 AND R2\n        STR  R3, R5, #2     ; Luu ket qua AND vao M[x5002]\n\n        ; Tinh OR bit theo dinh luat De Morgan: A | B = ~((~A) & (~B))\n        NOT  R1, R1         ; R1 = ~A\n        NOT  R2, R2         ; R2 = ~B\n        AND  R4, R1, R2     ; R4 = (~A) & (~B)\n        NOT  R4, R4         ; R4 = ~((~A) & (~B)) = A | B\n        STR  R4, R5, #3     ; Luu ket qua OR vao M[x5003]\n\n        HALT\n\nBASE    .FILL x5000\n        .END"
      },
      {
        "num": 2,
        "points": "1,5 điểm",
        "title": "Ngôn ngữ C: Nhập dãy n > 10 số nguyên và viết hàm tìm Min/Max (L.O.6.1, L.O.5.3)",
        "prompt": "Viết chương trình C thực hiện lần lượt các yêu cầu sau:\na) (L.O.6.1) Cho phép người dùng nhập lần lượt n số nguyên, với n là số nguyên dương lớn hơn 10 (yêu cầu người dùng nhập lại trị n nếu nhập sai). (0,5đ)\nb) (L.O.5.3) Thiết kế hàm tìm và in ra màn hình số lớn nhất và nhỏ nhất trong dãy số vừa nhập. (1,0đ)",
        "approach": "1. Dùng vòng lặp do-while kiểm tra điều kiện n <= 10 để bắt người dùng nhập lại đến khi n > 10.\n2. Cấp phát mảng động bằng malloc (hoặc mảng kích thước đủ lớn) để lưu n phần tử nguyên nhập từ bàn phím.\n3. Viết hàm timVaInMinMax(const int a[], int n): khởi tạo min = max = a[0], duyệt i từ 1 đến n - 1 để cập nhật min, max và in kết quả ra màn hình.",
        "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid timVaInMinMax(const int a[], int n) {\n    int minVal = a[0];\n    int maxVal = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] < minVal) minVal = a[i];\n        if (a[i] > maxVal) maxVal = a[i];\n    }\n    printf(\"So lon nhat trong day: %d\\n\", maxVal);\n    printf(\"So nho nhat trong day: %d\\n\", minVal);\n}\n\nint main(void) {\n    int n;\n    do {\n        printf(\"Nhap so nguyen duong n (n > 10): \");\n        scanf(\"%d\", &n);\n        if (n <= 10) {\n            printf(\"Gia tri khong hop le! Vui long nhap lai n > 10.\\n\");\n        }\n    } while (n <= 10);\n\n    int *a = (int *)malloc((size_t)n * sizeof(int));\n    if (a == NULL) {\n        printf(\"Khong du bo nho!\\n\");\n        return 1;\n    }\n\n    for (int i = 0; i < n; i++) {\n        printf(\"a[%d] = \", i);\n        scanf(\"%d\", &a[i]);\n    }\n\n    timVaInMinMax(a, n);\n\n    free(a);\n    return 0;\n}"
      },
      {
        "num": 3,
        "points": "1,5 điểm",
        "title": "Ngôn ngữ C: Kiểm tra số nguyên tố và hàm đệ quy in mã nhị phân (L.O.6.1, L.O.5.4)",
        "prompt": "Viết chương trình C thực hiện lần lượt các yêu cầu sau:\na) (L.O.6.1) Cho phép người dùng nhập vào một số nguyên dương (yêu cầu nhập lại nếu nhập sai trị) và kiểm tra xem số đó có phải là số nguyên tố không. (0,5đ)\nb) (L.O.5.4) Thiết kế hàm đệ quy để in ra mã nhị phân của số nguyên dương vừa nhập. (1,0đ)",
        "approach": "1. Dùng vòng lặp do-while bắt nhập lại nếu n <= 0.\n2. Hàm laSoNguyenTo(int n): trả về 0 nếu n < 2; duyệt i từ 2 đến căn bậc hai của n (điều kiện i <= n / i để tránh tràn số), nếu n % i == 0 trả về 0; ngược lại trả về 1.\n3. Hàm đệ quy inNhiPhan(int n): nếu n > 1 thì gọi đệ quy inNhiPhan(n / 2) trước, sau đó in phần dư n % 2. Nhờ tính chất ngăn xếp lời gọi hàm, các bit được in theo đúng thứ tự từ MSB đến LSB.",
        "solutionCode": "#include <stdio.h>\n\nint laSoNguyenTo(int n) {\n    if (n < 2) return 0;\n    for (int i = 2; i <= n / i; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}\n\nvoid inNhiPhan(int n) {\n    if (n > 1) {\n        inNhiPhan(n / 2);\n    }\n    printf(\"%d\", n % 2);\n}\n\nint main(void) {\n    int n;\n    do {\n        printf(\"Nhap mot so nguyen duong n: \");\n        scanf(\"%d\", &n);\n        if (n <= 0) {\n            printf(\"Gia tri khong hop le! Vui long nhap lai n > 0.\\n\");\n        }\n    } while (n <= 0);\n\n    if (laSoNguyenTo(n)) {\n        printf(\"%d la so nguyen to.\\n\", n);\n    } else {\n        printf(\"%d khong phai la so nguyen to.\\n\", n);\n    }\n\n    printf(\"Ma nhi phan cua %d la: \", n);\n    inNhiPhan(n);\n    printf(\"\\n\");\n\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ee2122",
    "title": "Đề thi Cuối kỳ HK1 2021–2022 – EE2009 (Mã đề 01)",
    "courseCode": "EE2009",
    "year": "HK1 2021–2022 (24/12/2021)",
    "durationMinutes": 60,
    "description": "Đề thi cuối kỳ trực tuyến môn Hệ thống máy tính và Ngôn ngữ lập trình (Khoa Điện – Điện tử, ĐH Bách khoa TP.HCM), gồm 4 câu tự luận (10 điểm): 1 câu hợp ngữ LC-3 và 3 câu lập trình C. Kèm Phụ lục 1 (Bảng mã ASCII) và Phụ lục 2 (Bảng mã lệnh LC-3).",
    "sourceFile": "exam_ee2122.txt",
    "mcqs": [],
    "essays": [
      {
        "num": 1,
        "points": "2,0 điểm",
        "title": "Hợp ngữ LC-3: Tính trung bình nguyên của 2 số tại x4000 và x4001 lưu vào x4002 (L.O.4.1)",
        "prompt": "Viết chương trình hợp ngữ LC-3 thực hiện đọc 2 số nguyên được lưu ở 2 ô nhớ có địa chỉ x4000 và x4001, tính trị trung bình (là giá trị nguyên) của 2 số này và lưu vào ô nhớ x4002.",
        "approach": "1. Nạp địa chỉ nền x4000 vào thanh ghi R5 (dùng LD R5, BASE), sau đó đọc 2 số nguyên vào R1 = M[x4000] và R2 = M[x4001] bằng lệnh LDR.\n2. Tính tổng R3 = R1 + R2. Vì 2 số nguyên có thể âm hoặc dương, ta cần xử lý dấu trước khi chia nguyên cho 2:\n   - Nếu R3 == 0: kết quả R4 = 0, lưu ngay.\n   - Nếu R3 < 0: đánh dấu cờ âm R6 = 1 và lấy trị tuyệt đối R3 = -R3 (dùng bù 2: NOT + ADD #1).\n3. Chia nguyên R3 cho 2 bằng vòng lặp trừ liên tiếp 2: mỗi lần trừ 2 mà kết quả >= 0 thì tăng thương R4 lên 1.\n4. Nếu cờ âm R6 == 1 thì đổi dấu kết quả R4 = -R4. Cuối cùng lưu R4 vào x4002 bằng STR R4, R5, #2.",
        "solutionCode": "        .ORIG x3000\n\n        LD   R5, BASE       ; R5 = x4000\n        LDR  R1, R5, #0     ; R1 = M[x4000]\n        LDR  R2, R5, #1     ; R2 = M[x4001]\n\n        AND  R4, R4, #0     ; R4 = thuong (ket qua trung binh) = 0\n        AND  R6, R6, #0     ; R6 = co dau (0: duong, 1: am)\n\n        ADD  R3, R1, R2     ; R3 = R1 + R2 (cap nhat co N, Z, P)\n        BRz  STORE          ; Neu tong = 0 -> trung binh = 0\n        BRp  DIV_LOOP       ; Neu tong > 0 -> chia truc tiep\n\n        ; Tong am: dat co R6 = 1 va lay tri tuyet doi |R3|\n        ADD  R6, R6, #1\n        NOT  R3, R3\n        ADD  R3, R3, #1\n\nDIV_LOOP\n        ADD  R3, R3, #-2    ; Tru dan 2 de tinh chia nguyen cho 2\n        BRn  FIX_SIGN       ; Neu < 0 thi dung chia\n        ADD  R4, R4, #1     ; Tang thuong len 1\n        BRnzp DIV_LOOP\n\nFIX_SIGN\n        ADD  R6, R6, #0     ; Kiem tra co dau\n        BRz  STORE          ; Neu duong thi giu nguyen R4\n        NOT  R4, R4         ; Neu am thi doi dau R4 = -R4\n        ADD  R4, R4, #1\n\nSTORE\n        STR  R4, R5, #2     ; Luu ket qua vao M[x4002]\n        HALT\n\nBASE    .FILL x4000\n        .END"
      },
      {
        "num": 2,
        "points": "3,0 điểm",
        "title": "Ngôn ngữ C: Đếm số lượng thừa số 2 trong phân tích thừa số nguyên tố (L.O.5.3)",
        "prompt": "Viết chương trình C cho phép người dùng nhập một số nguyên dương (yêu cầu có kiểm tra điều kiện và bắt nhập lại khi nhập sai trị). Kiểm tra số đó là chẵn hay lẻ, nếu là số chẵn thì tìm và in ra số lượng thừa số 2 trong phân tích thừa số nguyên tố của số đó, nếu là lẻ thì in ra số lượng thừa số 2 là 0.\nVí dụ:\nMoi nhap mot so nguyen duong 24\nCo 3 thua so 2 trong so 24. (Giải thích: 24 = 2³ × 3)",
        "approach": "1. Dùng vòng lặp do-while để kiểm tra và yêu cầu nhập lại nếu n <= 0.\n2. Khởi tạo biến đếm dem = 0. Kiểm tra tính chẵn lẻ bằng n % 2:\n   - Nếu n % 2 != 0 (số lẻ): giữ nguyên dem = 0.\n   - Nếu n % 2 == 0 (số chẵn): sao chép temp = n, lặp while (temp % 2 == 0) tăng dem++ và chia temp /= 2.\n3. In ra màn hình theo đúng định dạng ví dụ của đề bài.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    do {\n        printf(\"Moi nhap mot so nguyen duong \");\n        scanf(\"%d\", &n);\n        if (n <= 0) {\n            printf(\"So khong hop le! Vui long nhap lai so nguyen duong.\\n\");\n        }\n    } while (n <= 0);\n\n    int dem = 0;\n    if (n % 2 == 0) {\n        int temp = n;\n        while (temp % 2 == 0) {\n            dem++;\n            temp /= 2;\n        }\n    }\n\n    printf(\"Co %d thua so 2 trong so %d.\\n\", dem, n);\n    return 0;\n}"
      },
      {
        "num": 3,
        "points": "3,0 điểm",
        "title": "Ngôn ngữ C: Thao tác mảng 1 chiều bằng hàm (Nhập, Min/Max, Tính biểu thức T) (L.O.5.4)",
        "prompt": "Viết chương trình C lần lượt thực hiện các yêu cầu sau (mỗi yêu cầu phải sử dụng một hàm):\na) Nhập dãy số nguyên vào một mảng a một chiều với tối đa 500 phần tử. (1đ)\nb) Xuất giá trị lớn nhất và nhỏ nhất trong mảng vừa nhập ra màn hình. (1đ)\nc) Tính trị của biểu thức T = a[0]/1 - a[1]²/(1 + 2) + a[2]³/(1 + 2 + 3) - a[3]⁴/(1 + 2 + 3 + 4) + ... ± (a[n-1])ⁿ/(1 + 2 + ... + n) và xuất ra màn hình. (1đ)",
        "approach": "1. Tổ chức chương trình thành 3 hàm rõ ràng theo từng câu:\n   - nhapMang(int a[], int maxSize): nhập số phần tử n (kiểm tra 1 <= n <= 500) và nhập từng phần tử a[0..n-1], trả về n.\n   - xuatMinMax(const int a[], int n): duyệt mảng tìm max và min rồi in ra màn hình.\n   - tinhBieuThucT(const int a[], int n): với chỉ số i chạy từ 0 đến n - 1, bậc k = i + 1:\n     + Tử số: pow((double)a[i], k) (dùng double để tránh tràn số nguyên).\n     + Mẫu số: cộng dồn mau += k (bằng 1 + 2 + ... + k).\n     + Dấu xen kẽ: +1 khi i chẵn, -1 khi i lẻ.\n     + Cộng dồn T += dau * tu / mau và trả về kiểu double.",
        "solutionCode": "#include <stdio.h>\n#include <math.h>\n\n#define MAX_SIZE 500\n\nint nhapMang(int a[], int maxSize) {\n    int n;\n    do {\n        printf(\"Nhap so phan tu n (1 <= n <= %d): \", maxSize);\n        scanf(\"%d\", &n);\n        if (n < 1 || n > maxSize) {\n            printf(\"So phan tu khong hop le! Vui long nhap lai.\\n\");\n        }\n    } while (n < 1 || n > maxSize);\n\n    for (int i = 0; i < n; i++) {\n        printf(\"a[%d] = \", i);\n        scanf(\"%d\", &a[i]);\n    }\n    return n;\n}\n\nvoid xuatMinMax(const int a[], int n) {\n    int maxVal = a[0];\n    int minVal = a[0];\n    for (int i = 1; i < n; i++) {\n        if (a[i] > maxVal) maxVal = a[i];\n        if (a[i] < minVal) minVal = a[i];\n    }\n    printf(\"Gia tri lon nhat: %d\\n\", maxVal);\n    printf(\"Gia tri nho nhat: %d\\n\", minVal);\n}\n\ndouble tinhBieuThucT(const int a[], int n) {\n    double T = 0.0;\n    double mau = 0.0;\n    double dau = 1.0;\n    for (int i = 0; i < n; i++) {\n        int k = i + 1;\n        mau += k;\n        double tu = pow((double)a[i], k);\n        T += dau * (tu / mau);\n        dau = -dau;\n    }\n    return T;\n}\n\nint main(void) {\n    int a[MAX_SIZE];\n    int n = nhapMang(a, MAX_SIZE);\n    xuatMinMax(a, n);\n    double T = tinhBieuThucT(a, n);\n    printf(\"Gia tri bieu thuc T = %.4lf\\n\", T);\n    return 0;\n}"
      },
      {
        "num": 4,
        "points": "2,0 điểm",
        "title": "Ngôn ngữ C: Nhập 2 chuỗi cùng chiều dài và viết hàm lai ghép xen kẽ (L.O.6.1)",
        "prompt": "Viết chương trình C cho phép nhập vào 2 chuỗi ký tự có cùng chiều dài (nếu khác chiều dài yêu cầu nhập lại chuỗi 2 đến khi nào chuỗi 2 có cùng chiều dài với chuỗi 1). Sau đó, thiết kế một hàm thực hiện lai ghép 2 chuỗi theo nguyên tắc xen kẽ để tạo thành một chuỗi.\nVí dụ:\nMoi nhap chuoi 1: Abcd\nMoi nhap chuoi 2: mgKh\nChuoi tao thanh la: AmbgcKdh",
        "approach": "1. Dùng fgets để đọc chuỗi an toàn (hỗ trợ cả khoảng trắng) và xóa ký tự xuống dòng '\\n' bằng strcspn.\n2. Dùng vòng lặp do-while nhập chuỗi 2 đến khi strlen(s2) == strlen(s1).\n3. Thiết kế hàm laiGhepChuoi(const char s1[], const char s2[], char kq[]): với mỗi i từ 0 đến len - 1, đặt kq[2*i] = s1[i] và kq[2*i + 1] = s2[i], sau cùng gắn ký tự kết thúc chuỗi kq[2*len] = '\\0'.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\n#define MAX_LEN 256\n\nvoid xoaXuongDong(char s[]) {\n    s[strcspn(s, \"\\r\\n\")] = '\\0';\n}\n\nvoid laiGhepChuoi(const char s1[], const char s2[], char kq[]) {\n    size_t len = strlen(s1);\n    for (size_t i = 0; i < len; i++) {\n        kq[2 * i] = s1[i];\n        kq[2 * i + 1] = s2[i];\n    }\n    kq[2 * len] = '\\0';\n}\n\nint main(void) {\n    char s1[MAX_LEN], s2[MAX_LEN], kq[2 * MAX_LEN];\n\n    printf(\"Moi nhap chuoi 1: \");\n    fgets(s1, sizeof(s1), stdin);\n    xoaXuongDong(s1);\n\n    do {\n        printf(\"Moi nhap chuoi 2: \");\n        fgets(s2, sizeof(s2), stdin);\n        xoaXuongDong(s2);\n        if (strlen(s2) != strlen(s1)) {\n            printf(\"Chuoi 2 khong cung chieu dai voi chuoi 1 (%zu ky tu). Vui long nhap lai!\\n\", strlen(s1));\n        }\n    } while (strlen(s2) != strlen(s1));\n\n    laiGhepChuoi(s1, s2, kq);\n    printf(\"Chuoi tao thanh la: %s\\n\", kq);\n\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "exam2018",
    "title": "Đề Thi Thử Cuối Kỳ HTMT & NNLT 2018 – Đề Số 01",
    "courseCode": "EE2009",
    "year": "2018",
    "durationMinutes": 90,
    "description": "Đề thi thử cuối kỳ môn Hệ thống máy tính và Ngôn ngữ lập trình năm 2018 (ĐH Bách khoa TP.HCM), gồm 40 câu trắc nghiệm (6 điểm, đánh giá chuẩn ABET b4 và j3) và 2 câu tự luận LC-3 & C (4 điểm).",
    "sourceFile": "exam_2018.txt",
    "mcqs": [
      {
        "num": 1,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến c có giá trị là:",
        "code": "int a, b, c;\nc = (a = 1, b = 2);",
        "image": null,
        "options": [
          "1",
          "2",
          "Trị rác",
          "0"
        ],
        "answer": 1,
        "explanation": "Toán tử dấu phẩy (,) đánh giá các biểu thức từ trái sang phải (a = 1, sau đó b = 2) và trả về giá trị của biểu thức cuối cùng (2). Do đó c = 2."
      },
      {
        "num": 2,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến z có giá trị là:",
        "code": "int x = 1, y = 2, z;\nif (x % 2) z = x + y;\nelse if (y > x) z = y;\nelse z = x; z++;",
        "image": null,
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 3,
        "explanation": "Điều kiện x % 2 = 1 (đúng) nên nhánh if chạy: z = x + y = 1 + 2 = 3. Chú ý nhánh else không có dấu ngoặc nhọn {} nên chỉ bao gồm lệnh z = x;. Lệnh z++; nằm ngoài khối if-else và luôn được thực thi sau đó, khiến z tăng từ 3 lên 4."
      },
      {
        "num": 3,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến c có giá trị là:",
        "code": "char a = 1, b = 2, c = 5;\nswitch (a + b++) {\n    case 1:\n    case 2:\n    case 3: c = a + b; break;\n    case 4: c++; break;\n}",
        "image": null,
        "options": [
          "3",
          "4",
          "5",
          "6"
        ],
        "answer": 1,
        "explanation": "Trong switch (a + b++), toán tử hậu tố b++ dùng giá trị cũ của b (là 2) để tính a + 2 = 3, sau đó lập tức tăng b lên 3. Chương trình nhảy vào case 3 và thực hiện c = a + b = 1 + 3 = 4, rồi gặp break thoát khỏi switch."
      },
      {
        "num": 4,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến x có giá trị là:",
        "code": "int x = 0, i = 5;\nwhile (i > 0) {\n    x += 2 * i--;\n}",
        "image": null,
        "options": [
          "10",
          "20",
          "30",
          "42"
        ],
        "answer": 2,
        "explanation": "Vòng while chạy với các giá trị i = 5, 4, 3, 2, 1 (dùng i rồi mới giảm nhờ hậu tố i--). Do đó x = 2 × (5 + 4 + 3 + 2 + 1) = 2 × 15 = 30."
      },
      {
        "num": 5,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến x có giá trị là:",
        "code": "int x = 0, i = 0;\ndo {\n    i++;\n    x += 2 * i;\n} while (i <= 5);",
        "image": null,
        "options": [
          "42",
          "30",
          "20",
          "10"
        ],
        "answer": 0,
        "explanation": "Vòng do-while kiểm tra điều kiện i <= 5 ở cuối mỗi lượt:\n- Lượt 1..5: i lần lượt là 1, 2, 3, 4, 5 → x = 2×(1+2+3+4+5) = 30. Sau lượt 5, i = 5 thỏa mãn i <= 5 nên lặp thêm 1 lượt nữa!\n- Lượt 6: i++ thành 6, x = 30 + 2×6 = 42. Kiểm tra 6 <= 5 sai → dừng. Kết quả x = 42."
      },
      {
        "num": 6,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến x có giá trị là:",
        "code": "int i; double x;\nfor (i = 1, x = 0; i <= 6; i++)\n    x += i / 2;",
        "image": null,
        "options": [
          "9.0",
          "9.5",
          "10.0",
          "10.5"
        ],
        "answer": 0,
        "explanation": "Cả i và 2 đều là kiểu int nên i / 2 là phép chia lấy phần nguyên:\n- i = 1 → 0; i = 2 → 1; i = 3 → 1; i = 4 → 2; i = 5 → 2; i = 6 → 3.\nTổng x = 0 + 1 + 1 + 2 + 2 + 3 = 9.0."
      },
      {
        "num": 7,
        "lo": "b4",
        "question": "Cho chương trình sau (dùng cho câu 7 và câu 8). Biến c có giá trị là:",
        "code": "char a = 11, b = 29, c, d;\nc = a && b;\nd = a | b;",
        "image": null,
        "options": [
          "0",
          "1",
          "11",
          "29"
        ],
        "answer": 1,
        "explanation": "Toán tử && là phép AND logic: cả a = 11 (khác 0 → đúng) và b = 29 (khác 0 → đúng), nên a && b trả về giá trị logic đúng là 1."
      },
      {
        "num": 8,
        "lo": "b4",
        "question": "Với chương trình ở câu 7, biến d có giá trị là:",
        "code": "char a = 11, b = 29, c, d;\nc = a && b;\nd = a | b;",
        "image": null,
        "options": [
          "0",
          "1",
          "31",
          "40"
        ],
        "answer": 2,
        "explanation": "Toán tử | là phép OR từng bit:\n- a = 11 = 00001011₂\n- b = 29 = 00011101₂\n- d = a | b = 00011111₂ = 16 + 8 + 4 + 2 + 1 = 31."
      },
      {
        "num": 9,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến b có giá trị là:",
        "code": "char a, b;\na = 128.5;\nb = a * 2;",
        "image": null,
        "options": [
          "0",
          "256",
          "1",
          "257"
        ],
        "answer": 0,
        "explanation": "Khi gán a = 128.5 cho biến char 8 bit, phần thập phân bị cắt còn 128 = 10000000₂ (theo signed char là -128). Nhân đôi: a * 2 = -256 (hay 256 nếu không dấu), có 8 bit thấp đều bằng 00000000₂. Gán lại vào char b chỉ giữ 8 bit thấp nên b = 0."
      },
      {
        "num": 10,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến a và b có giá trị lần lượt là:",
        "code": "char a, b;\na = 10;\nb = a << 2;",
        "image": null,
        "options": [
          "10 và 20",
          "10 và 40",
          "20 và 20",
          "40 và 40"
        ],
        "answer": 1,
        "explanation": "Phép dịch trái b = a << 2 tính 10 × 2² = 40 rồi gán cho b mà KHÔNG làm thay đổi giá trị của a. Do đó a = 10 và b = 40."
      },
      {
        "num": 11,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "int a = 0x2812;\nchar *pchar;\npchar = (char *)&a;\na >>= 2;\nprintf(\"\\n %d\\n\", *pchar);",
        "image": null,
        "options": [
          "4",
          "12",
          "18",
          "28"
        ],
        "answer": 0,
        "explanation": "a = 0x2812 = 0010 1000 0001 0010₂. Lệnh a >>= 2 dịch phải a đi 2 bit thành 0000 1010 0000 0100₂ = 0x0A04 (kiểm tra: 10258 / 4 = 2564 = 0x0A04). Trên kiến trúc Little-Endian, con trỏ pchar trỏ vào byte thấp nhất của a là 0x04 = 4."
      },
      {
        "num": 12,
        "lo": "b4",
        "question": "Cho chương trình sau (dùng cho câu 12 và câu 13). Biến a[6] có giá trị là:",
        "code": "char i, a[15];\na[0] = 0; a[1] = 1;\nfor (i = 2; i < 15; i++)\n    a[i] = a[i - 1] + a[i - 2];",
        "image": null,
        "options": [
          "3",
          "5",
          "8",
          "13"
        ],
        "answer": 2,
        "explanation": "Dãy Fibonacci: a[0] = 0, a[1] = 1, a[2] = 1, a[3] = 2, a[4] = 3, a[5] = 5, a[6] = 8."
      },
      {
        "num": 13,
        "lo": "b4",
        "question": "Với chương trình ở câu 12, biến a[12] có giá trị là:",
        "code": "char i, a[15];\na[0] = 0; a[1] = 1;\nfor (i = 2; i < 15; i++)\n    a[i] = a[i - 1] + a[i - 2];",
        "image": null,
        "options": [
          "144",
          "89",
          "-23",
          "-112"
        ],
        "answer": 3,
        "explanation": "Lưu ý mảng a khai báo kiểu char có dấu (8 bit, phạm vi [-128, 127]). Ta có a[7]=13, a[8]=21, a[9]=34, a[10]=55, a[11]=89. Đến a[12] = 89 + 55 = 144 vượt quá 127 nên bị tràn số bù 2 8 bit: 144 - 256 = -112."
      },
      {
        "num": 14,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "char s[40];\nstrcpy(s, \"Chao mung Bach Khoa 60 nam!\");\nprintf(\"\\n%d\\n\", strlen(s));",
        "image": null,
        "options": [
          "23",
          "27",
          "28",
          "40"
        ],
        "answer": 1,
        "explanation": "Đếm tổng số ký tự của chuỗi \"Chao mung Bach Khoa 60 nam!\" (không tính '\\0'): \"Chao\"(4) + \" \"(1) + \"mung\"(4) + \" \"(1) + \"Bach\"(4) + \" \"(1) + \"Khoa\"(4) + \" \"(1) + \"60\"(2) + \" \"(1) + \"nam!\"(4) = 27."
      },
      {
        "num": 15,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Mảng g chứa chuỗi ký tự:",
        "code": "char s[20], g[20], i;\nstrcpy(s, \"BLJFQ\");\nstrcpy(g, s);\nfor (i = 0; i < strlen(s); i++)\n    g[i] = s[i] - i;",
        "image": null,
        "options": [
          "\"BKHCM\"",
          "\"BLJFQ\"",
          "\"MCHKB\"",
          "\"QFJLB\""
        ],
        "answer": 0,
        "explanation": "Tính từng ký tự:\n- i = 0: 'B' - 0 = 'B'\n- i = 1: 'L' - 1 = 'K'\n- i = 2: 'J' - 2 = 'H'\n- i = 3: 'F' - 3 = 'C'\n- i = 4: 'Q' - 4 = 'M'\nVậy mảng g chứa chuỗi \"BKHCM\"."
      },
      {
        "num": 16,
        "lo": "j3",
        "question": "Cho mạch được ghép từ các transistor MOS như hình bên dưới. Mạch trên thực hiện chức năng của cổng logic nào?",
        "code": null,
        "image": "assets/exam-images/exam_2018_p3_x95.png",
        "options": [
          "OR",
          "NOR",
          "AND",
          "NAND"
        ],
        "answer": 3,
        "explanation": "Mạng kéo lên gồm 2 transistor PMOS mắc song song: chỉ cần A = 0 HOẶC B = 0 thì C = 1. Mạng kéo xuống gồm 2 transistor NMOS mắc nối tiếp: ngõ ra C chỉ bằng 0 khi cả A = 1 VÀ B = 1. Vậy C = NOT(A · B), đây là cổng NAND."
      },
      {
        "num": 17,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Các phần tử được gán cho mảng s lần lượt là:",
        "code": "char i, s[4];\nfor (i = 0; i <= 4; i++)\n    s[i] = i % 2 ? (i + i) : (i * i);",
        "image": null,
        "options": [
          "0, 1, 4, 9, 8",
          "0, 1, 4, 6, 16",
          "0, 2, 4, 9, 16",
          "0, 2, 4, 6, 16"
        ],
        "answer": 3,
        "explanation": "Nếu i lẻ (i % 2 == 1) thì chọn (i + i), nếu i chẵn (i % 2 == 0) thì chọn (i * i):\n- i = 0 (chẵn): 0 × 0 = 0\n- i = 1 (lẻ): 1 + 1 = 2\n- i = 2 (chẵn): 2 × 2 = 4\n- i = 3 (lẻ): 3 + 3 = 6\n- i = 4 (chẵn): 4 × 4 = 16\nDãy giá trị là 0, 2, 4, 6, 16. (Lưu ý: đề gốc khai báo s[4] nhưng lặp i <= 4 tương tự đề EE; xét 5 giá trị tính được ta chọn d.)"
      },
      {
        "num": 18,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến xn có giá trị là:",
        "code": "int i, x = 2, n = 5, xn;\nfor (i = 1, xn = 1; i <= n; )\n    i++;\n    xn *= x;",
        "image": null,
        "options": [
          "Đoạn chương trình bị lỗi",
          "2",
          "32",
          "64"
        ],
        "answer": 1,
        "explanation": "Cẩn thận bẫy thiếu ngoặc nhọn {}! Thân vòng for chỉ gồm duy nhất lệnh i++; (tăng i từ 1 đến 6 rồi thoát vòng lặp). Lệnh xn *= x; nằm ngoài vòng lặp và chỉ chạy đúng 1 lần sau khi thoát for: xn = 1 × 2 = 2."
      },
      {
        "num": 19,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến gt có giá trị là:",
        "code": "int i, n = 4, gt;\nfor (i = 1, gt = 1; i <= n; i++)\n    if (gt > 10) break;\n    gt *= (2 * i - 1);",
        "image": null,
        "options": [
          "9",
          "15",
          "105",
          "735"
        ],
        "answer": 0,
        "explanation": "Vòng for không có dấu ngoặc nhọn {}, nên thân vòng lặp chỉ gồm lệnh if (gt > 10) break;. Trong cả 4 lượt i = 1, 2, 3, 4 thì gt vẫn bằng 1 (không > 10), sau đó i tăng lên 5 và vòng lặp kết thúc. Lệnh gt *= (2 * i - 1); nằm ngoài vòng for mới chạy 1 lần với i = 5: gt = 1 × (2 × 5 - 1) = 9."
      },
      {
        "num": 20,
        "lo": "b4",
        "question": "Cho chương trình sau (dùng cho câu 20 và câu 21). Biến c có giá trị là:",
        "code": "int a = 5, b = 3.2;\ndouble c;\nc = a / 2.0;\nb = (double)b * c;",
        "image": null,
        "options": [
          "2.0",
          "2.5",
          "1.5",
          "1.6"
        ],
        "answer": 1,
        "explanation": "Vì 2.0 là số thực kiểu double, phép chia a / 2.0 = 5 / 2.0 được thực hiện theo kiểu số thực và cho kết quả c = 2.5."
      },
      {
        "num": 21,
        "lo": "b4",
        "question": "Với chương trình ở câu 20, biến b có giá trị là:",
        "code": "int a = 5, b = 3.2;\ndouble c;\nc = a / 2.0;\nb = (double)b * c;",
        "image": null,
        "options": [
          "6",
          "6.5",
          "7",
          "7.5"
        ],
        "answer": 2,
        "explanation": "Khởi tạo int b = 3.2 làm cắt phần thập phân nên b = 3. Biểu thức (double)b * c = 3.0 × 2.5 = 7.5. Khi gán kết quả 7.5 trở lại cho biến nguyên int b, phần thập phân bị cắt bỏ còn b = 7."
      },
      {
        "num": 22,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Biến b có:",
        "code": "float b = 3.3;\nb = (char)b;",
        "image": null,
        "options": [
          "kiểu dữ liệu char và trị 3",
          "kiểu dữ liệu char và trị 3.3",
          "kiểu dữ liệu float và trị 3.0",
          "kiểu dữ liệu float và trị 3.3"
        ],
        "answer": 2,
        "explanation": "Phép ép kiểu tường minh (char)b chỉ tạo ra giá trị tạm kiểu char là 3 (cắt phần thập phân), không hề làm thay đổi kiểu dữ liệu khai báo của biến b. Khi gán lại vào b, biến b vẫn có kiểu float và mang giá trị 3.0."
      },
      {
        "num": 23,
        "lo": "b4",
        "question": "Cho chương trình sau (dùng cho câu 23 và câu 24). Biến c có giá trị là:",
        "code": "char a = 1, b = 15, c;\nwhile (c = 0, a < b) {\n    a *= 2.5;\n    if (a % 2 == 0) continue;\n    c += a * b;\n    b--;\n}",
        "image": null,
        "options": [
          "156",
          "75",
          "-100",
          "0"
        ],
        "answer": 3,
        "explanation": "Chú ý điều kiện while (c = 0, a < b): mỗi lần kiểm tra điều kiện lặp, toán tử phẩy đều gán lại c = 0 trước khi so sánh a < b!\n- Lượt 1: c = 0, 1 < 15 → a = (char)(1×2.5) = 2 (chẵn) → continue.\n- Lượt 2: c = 0, 2 < 15 → a = (char)(2×2.5) = 5 (lẻ) → c = 75, b = 14.\n- Lượt 3: c = 0 (bị reset!), 5 < 14 → a = (char)(5×2.5) = 12 (chẵn) → continue.\n- Lượt 4: c = 0, 12 < 14 → a = (char)(12×2.5) = 30 (chẵn) → continue.\n- Kiểm tra cuối: c = 0, 30 < 14 (sai) → thoát vòng lặp.\nVậy sau vòng lặp c = 0."
      },
      {
        "num": 24,
        "lo": "b4",
        "question": "Với chương trình ở câu 23, biến a có giá trị là:",
        "code": "char a = 1, b = 15, c;\nwhile (c = 0, a < b) {\n    a *= 2.5;\n    if (a % 2 == 0) continue;\n    c += a * b;\n    b--;\n}",
        "image": null,
        "options": [
          "30",
          "15",
          "12",
          "5"
        ],
        "answer": 0,
        "explanation": "Theo vết ở câu 23, biến a biến thiên qua các giá trị: 1 → 2 → 5 → 12 → 30. Khi a = 30 và b = 14 thì điều kiện a < b sai nên vòng lặp kết thúc với a = 30."
      },
      {
        "num": 25,
        "lo": "b4",
        "question": "Cho định nghĩa kiểu struct và kiểu union như sau. Kết quả trả về của sizeof(struct abc) và sizeof(union xyz) lần lượt là:",
        "code": "struct abc {\n    char a;\n    double b;\n};\nunion xyz {\n    char x;\n    double y;\n};",
        "image": null,
        "options": [
          "8 và 8",
          "8 và 9",
          "9 và 8",
          "9 và 9"
        ],
        "answer": 2,
        "explanation": "Theo quy ước giáo trình C cơ bản (không xét căn biên bộ nhớ/padding, như trên Turbo C hoặc pack 1 byte): sizeof(struct abc) = sizeof(char) + sizeof(double) = 1 + 8 = 9 byte; sizeof(union xyz) = max(sizeof(char), sizeof(double)) = max(1, 8) = 8 byte. (Lưu ý mở rộng: trên trình biên dịch 32/64-bit hiện đại mặc định có structure padding 8 byte, sizeof(struct abc) thực tế là 16 byte.)"
      },
      {
        "num": 26,
        "lo": "b4",
        "question": "Cho định nghĩa hàm sau (dùng cho các câu từ 26 đến 28). Hàm funbk có:",
        "code": "int funbk(float a) {\n    int tam;\n    tam = a;\n    while (tam != a) {\n        a *= 10;\n        tam = a;\n    }\n    return tam;\n}",
        "image": null,
        "options": [
          "dạng tham số trị, đối số kiểu int và trả về trị kiểu float",
          "dạng tham số biến, đối số kiểu int và trả về trị kiểu float",
          "dạng tham số trị, đối số kiểu float và trả về trị kiểu int",
          "dạng tham số biến, đối số kiểu float và trả về trị kiểu int"
        ],
        "answer": 2,
        "explanation": "Từ nguyên mẫu int funbk(float a): hàm nhận đối số dạng tham số trị (float a, không phải con trỏ) kiểu float và trả về giá trị kiểu int."
      },
      {
        "num": 27,
        "lo": "b4",
        "question": "Kết quả trả về khi gọi hàm funbk(28) là:",
        "code": "int funbk(float a) {\n    int tam;\n    tam = a;\n    while (tam != a) {\n        a *= 10;\n        tam = a;\n    }\n    return tam;\n}",
        "image": null,
        "options": [
          "28",
          "280",
          "2800",
          "28000"
        ],
        "answer": 0,
        "explanation": "Khi gọi funbk(28), a = 28.0 và tam = 28. Điều kiện while (tam != a) cho kết quả sai ngay từ đầu (28 == 28.0), nên hàm không vào vòng lặp và trả về tam = 28."
      },
      {
        "num": 28,
        "lo": "b4",
        "question": "Kết quả trả về khi gọi hàm funbk(28.12) là:",
        "code": "int funbk(float a) {\n    int tam;\n    tam = a;\n    while (tam != a) {\n        a *= 10;\n        tam = a;\n    }\n    return tam;\n}",
        "image": null,
        "options": [
          "28",
          "281.2",
          "2812",
          "28120"
        ],
        "answer": 2,
        "explanation": "Hàm nhân a với 10 lặp lại cho đến khi phần nguyên tam bằng đúng a (hết phần thập phân):\n- Ban đầu: a = 28.12, tam = 28 (28 != 28.12).\n- Lần 1: a = 281.2, tam = 281 (281 != 281.2).\n- Lần 2: a = 2812.0, tam = 2812 (2812 == 2812.0 → dừng).\nHàm trả về 2812. (Lưu ý thực tế: do sai số làm tròn số dấu chấm động IEEE 754 của 28.12f, máy tính có thể lặp thêm khi chạy thực, nhưng theo ý nghĩa thuật toán lý thuyết của bài thi thì kết quả là 2812.)"
      },
      {
        "num": 29,
        "lo": "b4",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "char s = '9';\nprintf(\"\\n%d\\n\", s);",
        "image": null,
        "options": [
          "9",
          "39",
          "57",
          "'9'"
        ],
        "answer": 2,
        "explanation": "Định dạng %d in mã ASCII thập phân của ký tự '9'. Vì '0' có mã ASCII là 48 (0x30), nên '9' có mã ASCII là 48 + 9 = 57 (0x39)."
      },
      {
        "num": 30,
        "lo": "j3",
        "question": "Cho mạch được ghép từ các transistor MOS như hình bên dưới. Mạch trên thực hiện chức năng của cổng logic nào?",
        "code": null,
        "image": "assets/exam-images/exam_2018_p4_x107.png",
        "options": [
          "OR",
          "NOR",
          "AND",
          "NAND"
        ],
        "answer": 0,
        "explanation": "Mạch gồm 2 tầng nối tiếp: Tầng 1 có 2 PMOS mắc nối tiếp và 2 NMOS mắc song song, tạo cổng NOR: NOT(A + B). Tầng 2 gồm 1 PMOS và 1 NMOS tạo cổng đảo NOT. Kết hợp hai tầng cho ngõ ra C = NOT(NOT(A + B)) = A + B, tức là cổng OR."
      },
      {
        "num": 31,
        "lo": "",
        "question": "Cho chương trình sau (dùng cho câu 31 và câu 32). Biến a[0] có giá trị là:",
        "code": "float *gt(float a);\nint main() {\n    int i;\n    float a[100], *p;\n    for (i = 0; i < 10; i++) {\n        p = gt(i + 1.5);\n        a[i] = *p;\n    }\n    return 0;\n}\nfloat *gt(float a) {\n    static float tam;\n    tam += a / 2;\n    return (&tam);\n}",
        "image": null,
        "options": [
          "0.00",
          "0.75",
          "1.00",
          "Trị rác"
        ],
        "answer": 1,
        "explanation": "Biến cục bộ tĩnh static float tam mặc định được khởi tạo bằng 0.0 và tồn tại suốt chương trình. Ở lượt i = 0, gọi gt(0 + 1.5): tam = 0.0 + 1.5 / 2 = 0.75. Hàm trả về địa chỉ &tam, nên a[0] = *p = 0.75."
      },
      {
        "num": 32,
        "lo": "",
        "question": "Với chương trình ở câu 31, biến a[9] có giá trị là:",
        "code": "float *gt(float a);\nint main() {\n    int i;\n    float a[100], *p;\n    for (i = 0; i < 10; i++) {\n        p = gt(i + 1.5);\n        a[i] = *p;\n    }\n    return 0;\n}\nfloat *gt(float a) {\n    static float tam;\n    tam += a / 2;\n    return (&tam);\n}",
        "image": null,
        "options": [
          "22.50",
          "32.500",
          "20.00",
          "30.00"
        ],
        "answer": 3,
        "explanation": "Vì biến tam là static nên nó cộng dồn giá trị qua tất cả 10 lần gọi (i = 0..9):\na[9] = tổng (i + 1.5) / 2 với i từ 0 đến 9\n= [(0 + 1 + 2 + ... + 9) + 10 × 1.5] / 2\n= (45 + 15) / 2 = 60 / 2 = 30.00."
      },
      {
        "num": 33,
        "lo": "",
        "question": "Số -9 được biểu diễn theo kiểu số nguyên có dấu bù 2 dùng 8 bit là:",
        "code": null,
        "image": null,
        "options": [
          "10001001",
          "11110111",
          "10001000",
          "11110110"
        ],
        "answer": 1,
        "explanation": "Biểu diễn +9 trên 8 bit: 00001001₂. Đảo bit (bù 1): 11110110₂. Cộng thêm 1 (bù 2): 11110111₂. Kiểm tra: -128 + 64 + 32 + 16 + 4 + 2 + 1 = -9."
      },
      {
        "num": 34,
        "lo": "",
        "question": "Chuỗi kí tự \"Hello\" có thể nhập vào mảng char s[20] bằng lệnh:",
        "code": null,
        "image": null,
        "options": [
          "gets(s);",
          "scanf(\"%d\", s);",
          "scanf(\"%s\", s);",
          "Cả hai lệnh câu a và c"
        ],
        "answer": 3,
        "explanation": "Chuỗi \"Hello\" không chứa khoảng trắng, do đó cả gets(s); và scanf(\"%s\", s); đều nhập đúng chuỗi \"Hello\" vào mảng s. (Lệnh scanf(\"%d\", s); sai vì %d dùng để đọc số nguyên int.)"
      },
      {
        "num": 35,
        "lo": "",
        "question": "Cho mã lệnh LC-3 như sau: 0001010001100011. Mã lệnh trên là lệnh:",
        "code": null,
        "image": null,
        "options": [
          "ADD R2, R1, #3",
          "ADD R2, R1, R3",
          "ADD R3, R2, R1",
          "ADD R3, R2, #1"
        ],
        "answer": 0,
        "explanation": "Tách 16 bit của lệnh 0001 010 001 1 00011:\n- Bit 15..12 = 0001 → opcode ADD\n- Bit 11..9 = 010 → DR = R2\n- Bit 8..6 = 001 → SR1 = R1\n- Bit 5 = 1 → chế độ hằng tức thời (imm5)\n- Bit 4..0 = 00011 → imm5 = +3 (#3).\nVậy lệnh là ADD R2, R1, #3."
      },
      {
        "num": 36,
        "lo": "",
        "question": "Cho đoạn chương trình hợp ngữ LC-3 sau (dùng cho các câu từ 36 tới 40). Mã lệnh bằng ngôn ngữ máy (nhị phân) của lệnh AND R1, R1, #0 ở ô nhớ có địa chỉ x3000 là:",
        "code": "        .ORIG x3000      ; DIA CHI\n        AND  R1, R1, #0  ; x3000\n        ADD  R2, R1, #10 ; x3001\n        LD   R3, NUM     ; x3002\n        IN               ; x3003\n        ADD  R3, R3, R0  ; x3004\nLOOP    ADD  R1, R1, R3  ; x3005\n        ADD  R2, R2, #-1 ; x3006\n        BRp  LOOP        ; x3007\n        STI  R1, DC      ; x3008\n        HALT             ; x3009\nNUM     .FILL #-40       ; x300A\nDC      .FILL x4001      ; x300B\n        .END",
        "image": null,
        "options": [
          "0001001001100000",
          "0001001001000000",
          "0101001001100000",
          "0101001001000000"
        ],
        "answer": 2,
        "explanation": "Mã hóa lệnh AND R1, R1, #0:\n- Opcode AND = 0101\n- DR = R1 = 001\n- SR1 = R1 = 001\n- Bit 5 = 1 (chế độ imm5)\n- imm5 = #0 = 00000\nGhép lại: 0101 001 001 1 00000 = 0101001001100000."
      },
      {
        "num": 37,
        "lo": "",
        "question": "Mã lệnh bằng ngôn ngữ máy (nhị phân) của lệnh ADD R1, R1, R3 ở ô nhớ có địa chỉ x3005 là:",
        "code": "        .ORIG x3000      ; DIA CHI\n        AND  R1, R1, #0  ; x3000\n        ADD  R2, R1, #10 ; x3001\n        LD   R3, NUM     ; x3002\n        IN               ; x3003\n        ADD  R3, R3, R0  ; x3004\nLOOP    ADD  R1, R1, R3  ; x3005\n        ADD  R2, R2, #-1 ; x3006\n        BRp  LOOP        ; x3007\n        STI  R1, DC      ; x3008\n        HALT             ; x3009\nNUM     .FILL #-40       ; x300A\nDC      .FILL x4001      ; x300B\n        .END",
        "image": null,
        "options": [
          "0001001001100011",
          "0001001001000011",
          "0101001001100011",
          "0101001001000011"
        ],
        "answer": 1,
        "explanation": "Mã hóa lệnh ADD R1, R1, R3 (dạng 3 thanh ghi):\n- Opcode ADD = 0001\n- DR = R1 = 001\n- SR1 = R1 = 001\n- Bit 5..3 = 000 (chế độ thanh ghi)\n- SR2 = R3 = 011\nGhép lại: 0001 001 001 000 011 = 0001001001000011."
      },
      {
        "num": 38,
        "lo": "",
        "question": "Khi chạy chương trình LC-3 ở câu 36, nếu người dùng ấn phím 5 thì nội dung của thanh ghi R0 sẽ là:",
        "code": "        .ORIG x3000      ; DIA CHI\n        AND  R1, R1, #0  ; x3000\n        ADD  R2, R1, #10 ; x3001\n        LD   R3, NUM     ; x3002\n        IN               ; x3003\n        ADD  R3, R3, R0  ; x3004\nLOOP    ADD  R1, R1, R3  ; x3005\n        ADD  R2, R2, #-1 ; x3006\n        BRp  LOOP        ; x3007\n        STI  R1, DC      ; x3008\n        HALT             ; x3009\nNUM     .FILL #-40       ; x300A\nDC      .FILL x4001      ; x300B\n        .END",
        "image": null,
        "options": [
          "x0035",
          "x0053",
          "x0005",
          "x0003"
        ],
        "answer": 0,
        "explanation": "Lệnh IN đọc 1 ký tự từ bàn phím và lưu mã ASCII của ký tự đó vào thanh ghi R0. Ký tự '5' có mã ASCII là 53 (thập phân) = 0x35 (hệ 16). Do đó R0 = x0035."
      },
      {
        "num": 39,
        "lo": "",
        "question": "Khi chạy chương trình LC-3 ở câu 36, nếu người dùng ấn phím 5 thì sau khi kết thúc vòng lặp, nội dung của thanh ghi R1 sẽ là:",
        "code": "        .ORIG x3000      ; DIA CHI\n        AND  R1, R1, #0  ; x3000\n        ADD  R2, R1, #10 ; x3001\n        LD   R3, NUM     ; x3002\n        IN               ; x3003\n        ADD  R3, R3, R0  ; x3004\nLOOP    ADD  R1, R1, R3  ; x3005\n        ADD  R2, R2, #-1 ; x3006\n        BRp  LOOP        ; x3007\n        STI  R1, DC      ; x3008\n        HALT             ; x3009\nNUM     .FILL #-40       ; x300A\nDC      .FILL x4001      ; x300B\n        .END",
        "image": null,
        "options": [
          "x0050",
          "x0032",
          "x0130",
          "x0082"
        ],
        "answer": 3,
        "explanation": "Chú ý giá trị của NUM là #-40 (thập phân -40, không phải -48!):\n- R1 = 0, R2 = 10.\n- R3 = NUM = -40; R0 = '5' = 53.\n- ADD R3, R3, R0 → R3 = -40 + 53 = 13.\n- Vòng LOOP cộng R3 vào R1 đúng R2 = 10 lần → R1 = 10 × 13 = 130 (thập phân).\n- Đổi 130 sang hệ 16: 130 = 8 × 16 + 2 = x0082."
      },
      {
        "num": 40,
        "lo": "",
        "question": "Trong chương trình LC-3 ở câu 36, lệnh STI R1, DC ở địa chỉ x3008 sẽ:",
        "code": "        .ORIG x3000      ; DIA CHI\n        AND  R1, R1, #0  ; x3000\n        ADD  R2, R1, #10 ; x3001\n        LD   R3, NUM     ; x3002\n        IN               ; x3003\n        ADD  R3, R3, R0  ; x3004\nLOOP    ADD  R1, R1, R3  ; x3005\n        ADD  R2, R2, #-1 ; x3006\n        BRp  LOOP        ; x3007\n        STI  R1, DC      ; x3008\n        HALT             ; x3009\nNUM     .FILL #-40       ; x300A\nDC      .FILL x4001      ; x300B\n        .END",
        "image": null,
        "options": [
          "lưu nội dung thanh ghi R1 vào ô nhớ x300B",
          "lưu nội dung thanh ghi R1 vào ô nhớ x4001",
          "lưu nội dung thanh ghi R1 vào ô nhớ DC",
          "cả a và c đều đúng"
        ],
        "answer": 1,
        "explanation": "STI (Store Indirect) là lệnh lưu gián tiếp: CPU đọc nội dung tại ô nhớ DC (x300B) để lấy địa chỉ đích thực sự là x4001, sau đó lưu giá trị thanh ghi R1 vào ô nhớ có địa chỉ x4001."
      }
    ],
    "essays": [
      {
        "num": 1,
        "points": "1,5 điểm",
        "title": "Hợp ngữ LC-3: Ghép 2 ký tự nhập từ bàn phím vào byte cao và byte thấp của R1 (b4)",
        "prompt": "Viết chương trình bằng hợp ngữ LC-3 cho phép nhập 2 ký tự từ bàn phím, lưu mã ASCII của ký tự đầu vào byte cao (trọng số từ 8 đến 15) của R1 và ký tự thứ 2 vào byte thấp (trọng số từ 0 đến 7) của R1.\nGợi ý: Sử dụng phép cộng để dịch trái bit.",
        "approach": "1. Dùng lệnh IN để nhập ký tự thứ nhất vào R0 (mã ASCII nằm ở 8 bit thấp, 8 bit cao bằng 0) rồi chuyển sang R1.\n2. Để đưa mã ASCII này từ byte thấp (bit 7..0) lên byte cao (bit 15..8), ta dịch trái R1 đúng 8 bit. Trong LC-3, dịch trái 1 bit tương đương lệnh cộng chính nó: ADD R1, R1, R1. Dùng bộ đếm R2 = 8 lặp 8 lần.\n3. Sau vòng lặp, 8 bit thấp của R1 đều bằng 0 và 8 bit cao chứa mã ASCII ký tự thứ nhất.\n4. Dùng lệnh IN nhập ký tự thứ hai vào R0 (nằm ở 8 bit thấp) rồi cộng ADD R1, R1, R0 để ghép ký tự thứ hai vào byte thấp của R1.",
        "solutionCode": "        .ORIG x3000\n\n        IN                  ; Nhap ky tu thu nhat -> R0\n        ADD  R1, R0, #0     ; R1 = ma ASCII ky tu 1 (dang o bit 7..0)\n\n        ; Dich trai R1 8 bit bang cach cong chinh no 8 lan\n        AND  R2, R2, #0\n        ADD  R2, R2, #8     ; Bo dem R2 = 8\nSHIFT   ADD  R1, R1, R1     ; R1 = R1 * 2 (dich trai 1 bit)\n        ADD  R2, R2, #-1    ; Giam bo dem\n        BRp  SHIFT          ; Lap lai neu R2 > 0\n\n        ; Luc nay ky tu 1 o bit 15..8, bit 7..0 cua R1 bang 0\n        IN                  ; Nhap ky tu thu hai -> R0 (o bit 7..0)\n        ADD  R1, R1, R0     ; Ghep ky tu 2 vao byte thap cua R1\n\n        HALT\n        .END"
      },
      {
        "num": 2,
        "points": "2,5 điểm",
        "title": "Ngôn ngữ C: Tính tổng các số lẻ 1 + 3 + ... + n và hàm tính tổ hợp C(n, k) (b4)",
        "prompt": "a) Viết chương trình bằng ngôn ngữ lập trình C tính S = 1 + 3 + 5 + 7 + ... + n với n là số nguyên dương lẻ và in kết quả tính được ra màn hình. Chương trình có khả năng kiểm tra giá trị n do người dùng nhập vào và yêu cầu nhập lại trong trường hợp trị n không thích hợp. (1,5 điểm)\nb) Viết hàm bằng ngôn ngữ lập trình C dùng để tính tổ hợp chập k của n phần tử: C(n, k) = n! / (k! · (n - k)!), trong đó n là số nguyên dương và k là số nguyên không âm. (1,0 điểm)",
        "approach": "1. Phần (a): Dùng vòng lặp do-while bắt người dùng nhập lại khi n <= 0 hoặc n % 2 == 0 (chẵn). Sau đó dùng vòng lặp for (i = 1; i <= n; i += 2) cộng dồn vào biến long long S.\n2. Phần (b): Thiết kế hàm toHop(int n, int k):\n   - Kiểm tra điều kiện hợp lệ: nếu n <= 0 hoặc k < 0 hoặc k > n thì trả về 0.\n   - Dùng tính đối xứng C(n, k) = C(n, n - k) chọn k nhỏ hơn, sau đó tính theo công thức nhân chia xen kẽ res = res * (n - k + i) / i với i = 1..k. Cách này tương đương hoàn toàn với n! / (k! · (n - k)!) nhưng hạn chế tối đa tràn số trung gian khi n lớn.",
        "solutionCode": "#include <stdio.h>\n\n/* Cau 2b: Ham tinh to hop chap k cua n phan tu: C(n, k) = n! / (k! * (n - k)!) */\nunsigned long long toHop(int n, int k) {\n    if (n <= 0 || k < 0 || k > n) {\n        return 0;\n    }\n    if (k > n - k) {\n        k = n - k;\n    }\n    unsigned long long ketQua = 1;\n    for (int i = 1; i <= k; i++) {\n        ketQua = ketQua * (unsigned long long)(n - k + i) / (unsigned long long)i;\n    }\n    return ketQua;\n}\n\nint main(void) {\n    /* Cau 2a: Nhap n nguyen duong le va tinh S = 1 + 3 + 5 + ... + n */\n    int n;\n    do {\n        printf(\"Nhap so nguyen duong le n: \");\n        scanf(\"%d\", &n);\n        if (n <= 0 || n % 2 == 0) {\n            printf(\"Gia tri n khong hop le! Vui long nhap lai so nguyen duong le.\\n\");\n        }\n    } while (n <= 0 || n % 2 == 0);\n\n    long long S = 0;\n    for (int i = 1; i <= n; i += 2) {\n        S += i;\n    }\n    printf(\"Tong S = 1 + 3 + ... + %d = %lld\\n\", n, S);\n\n    /* Minh hoa goi ham toHop o cau 2b */\n    int k;\n    printf(\"Nhap so nguyen khong am k (0 <= k <= %d) de tinh C(n, k): \", n);\n    scanf(\"%d\", &k);\n    printf(\"C(%d, %d) = %llu\\n\", n, k, toHop(n, k));\n\n    return 0;\n}"
      }
    ]
  }
];
