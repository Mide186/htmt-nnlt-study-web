window.EXAMS_PART1 = [
  {
    "id": "ck2512",
    "title": "Đề Cuối Kỳ HK1 2025–2026 (Mã đề 2512)",
    "courseCode": "EE2081 – Ngôn ngữ lập trình",
    "year": "2025–2026",
    "durationMinutes": 90,
    "description": "40 câu trắc nghiệm (6,0 điểm) + 2 câu tự luận (4,0 điểm)",
    "sourceFile": "Ck2512_Khoet_lo-1_goc.pdf",
    "mcqs": [
      {
        "num": 1,
        "lo": "L.O.5.2",
        "question": "Cho đoạn chương trình sau. Giá trị của y sau khi đoạn chương trình thực thi là bao nhiêu?",
        "code": "int x = 5;\nint y = x++ + ++x;",
        "image": "",
        "options": [
          "10",
          "11",
          "12",
          "13"
        ],
        "answer": 2,
        "explanation": "Tính từ trái sang phải (như GCC/Clang): x++ lấy giá trị cũ là 5 rồi tăng x lên 6; tiếp theo ++x tăng x lên 7 và lấy giá trị 7; suy ra y = 5 + 7 = 12. (Lưu ý chuẩn C coi việc sửa biến x hai lần trong cùng biểu thức không có điểm tuần tự là Undefined Behavior, nhưng cả GCC/Clang lẫn MSVC đều ra 12)."
      },
      {
        "num": 2,
        "lo": "L.O.6.1",
        "question": "Sự khác biệt giữa truyền tham trị và truyền tham biến khi truyền đối số cho hàm là gì?",
        "code": "",
        "image": "",
        "options": [
          "Truyền tham trị truyền giá trị của đối số, truyền tham biến truyền địa chỉ của đối số.",
          "Truyền tham biến nhanh hơn truyền tham trị.",
          "Truyền tham trị nhanh hơn truyền tham biến.",
          "Không có sự khác biệt."
        ],
        "answer": 0,
        "explanation": "Truyền tham trị (pass by value) sao chép giá trị đối số vào tham số hình thức nên thay đổi trong hàm không ảnh hưởng biến gốc; truyền tham biến (pass by reference/pointer trong C) truyền địa chỉ của đối số để hàm có thể truy cập và thay đổi trực tiếp biến gốc."
      },
      {
        "num": 3,
        "lo": "L.O.3.2",
        "question": "Chọn phát biểu đúng về độ ưu tiên của các toán tử trong C.",
        "code": "",
        "image": "",
        "options": [
          "+ cao hơn *",
          "* cao hơn +",
          "== cao hơn >>",
          "|| cao hơn &&"
        ],
        "answer": 1,
        "explanation": "Trong bảng độ ưu tiên toán tử C: phép nhân/chia (*, /, %) cao hơn cộng/trừ (+, -); phép dịch bit (<<, >>) cao hơn so sánh bằng (==); phép AND logic (&&) cao hơn OR logic (||). Do đó chỉ có '* cao hơn +' là đúng."
      },
      {
        "num": 4,
        "lo": "L.O.3.2",
        "question": "Sau khi chạy đoạn chương trình sau, các biến x và y lần lượt có giá trị bao nhiêu?",
        "code": "int main(void) {\n    int x, y, p, q;\n    p = q = 3;\n    x = (p % 2) ? 5 : 4;\n    y = (--q % 2) ? 6 : 7;\n}",
        "image": "",
        "options": [
          "x = 5, y = 6",
          "x = 5, y = 7",
          "x = 4, y = 6",
          "x = 4, y = 7"
        ],
        "answer": 1,
        "explanation": "Ban đầu p = q = 3. Với x: p % 2 = 3 % 2 = 1 (đúng) nên x = 5. Với y: --q giảm q từ 3 xuống 2 trước khi chia lấy dư; 2 % 2 = 0 (sai) nên y = 7. Vậy x = 5, y = 7."
      },
      {
        "num": 5,
        "lo": "L.O.3.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "int a = 3;\na += (a *= 2) + 1;\nprintf(\"%d\", a);",
        "image": "",
        "options": [
          "10",
          "13",
          "7",
          "3"
        ],
        "answer": 1,
        "explanation": "Thực hiện biểu thức vế phải trước: (a *= 2) nhân a với 2 làm a = 6 và trả về 6, cộng 1 được 7. Sau đó phép a += 7 lấy giá trị hiện tại của a là 6 cộng thêm 7 được 13. (Lưu ý: theo chuẩn C nghiêm ngặt không nên sửa cùng một biến hai lần trong một biểu thức, nhưng trên GCC/MSVC kết quả đều là 13)."
      },
      {
        "num": 6,
        "lo": "L.O.3.3",
        "question": "Sau khi chạy đoạn chương trình sau, giá trị trong biến s là bao nhiêu?",
        "code": "int s = 0;\nfor (int i = 2; i < 17; i += 3) {\n    if (i % 5)\n        s += (i % 4) ? 3 : 6;\n}",
        "image": "",
        "options": [
          "12",
          "15",
          "9",
          "Tất cả đều sai"
        ],
        "answer": 1,
        "explanation": "Vòng lặp chạy với i = 2, 5, 8, 11, 14:\n• i = 2: 2 % 5 ≠ 0, 2 % 4 ≠ 0 → s += 3 (s = 3)\n• i = 5: 5 % 5 == 0 → bỏ qua\n• i = 8: 8 % 5 ≠ 0, 8 % 4 == 0 → s += 6 (s = 9)\n• i = 11: 11 % 5 ≠ 0, 11 % 4 ≠ 0 → s += 3 (s = 12)\n• i = 14: 14 % 5 ≠ 0, 14 % 4 ≠ 0 → s += 3 (s = 15).\nVậy s = 15."
      },
      {
        "num": 7,
        "lo": "L.O.3.3",
        "question": "Với đoạn chương trình trên, nếu bỏ dòng if (i % 5) thì giá trị trong biến s là bao nhiêu?",
        "code": "int s = 0;\nfor (int i = 2; i < 17; i += 3) {\n    if (i % 5)\n        s += (i % 4) ? 3 : 6;\n}",
        "image": "",
        "options": [
          "15",
          "18",
          "21",
          "Tất cả đều sai"
        ],
        "answer": 1,
        "explanation": "Khi bỏ điều kiện if (i % 5), lần lặp i = 5 không còn bị bỏ qua nữa. Với i = 5: 5 % 4 = 1 (khác 0) nên s được cộng thêm 3. Tổng s mới = 15 + 3 = 18."
      },
      {
        "num": 8,
        "lo": "L.O.3.3",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là bao nhiêu?",
        "code": "int s = 0;\nfor (int i = 0; i < 5; i++) {\n    if (i == 2) continue;\n    s += i;\n}\nprintf(\"%d\", s);",
        "image": "",
        "options": [
          "6",
          "7",
          "8",
          "9"
        ],
        "answer": 2,
        "explanation": "Vòng lặp chạy i từ 0 đến 4; khi i == 2 gặp lệnh continue nên bỏ qua bước cộng s += 2. Do đó s = 0 + 1 + 3 + 4 = 8."
      },
      {
        "num": 9,
        "lo": "L.O.3.4",
        "question": "Cho đoạn chương trình sau. Hàm compute() thực hiện chức năng nào dưới đây?",
        "code": "int compute(int a, int b, int c) {\n    return a * b + c;\n}",
        "image": "",
        "options": [
          "Tính (a + b) × c",
          "Tính a × (b + c)",
          "Tính a × b + c",
          "Tính a + b + c"
        ],
        "answer": 2,
        "explanation": "Phép nhân (*) có độ ưu tiên cao hơn phép cộng (+) nên biểu thức a * b + c được tính là (a × b) + c."
      },
      {
        "num": 10,
        "lo": "L.O.3.4",
        "question": "Chương trình trên in ra màn hình kết quả nào?",
        "code": "#include <stdio.h>\nint eval(int a, int b, int c);\nint eval(int a, int b, int c) {\n    return a * b + c;\n}\nint main(void) {\n    int r = eval(3, 4, 5) - eval(2, 5, 1);\n    printf(\"%d\", r);\n    return 0;\n}",
        "image": "",
        "options": [
          "4",
          "5",
          "6",
          "7"
        ],
        "answer": 2,
        "explanation": "eval(3, 4, 5) = 3 * 4 + 5 = 17; eval(2, 5, 1) = 2 * 5 + 1 = 11. Do đó r = 17 - 11 = 6."
      },
      {
        "num": 11,
        "lo": "L.O.3.5",
        "question": "Cho định nghĩa hàm g() như sau. Ba lệnh printf(\"%d \", g()); printf(\"%d \", g()); printf(\"%d \", g()); liên tục trong hàm main sẽ in ra màn hình kết quả nào?",
        "code": "int g(void) {\n    static int t;\n    t += 2;\n    return t;\n}",
        "image": "",
        "options": [
          "2 4 6",
          "0 2 4",
          "2 2 2",
          "1 2 3"
        ],
        "answer": 0,
        "explanation": "Biến cục bộ tĩnh static int t tự động khởi tạo bằng 0 ở lần đầu và giữ nguyên giá trị qua các lần gọi hàm. Ba lần gọi g() lần lượt làm t thành 2, 4, 6 và in ra '2 4 6'."
      },
      {
        "num": 12,
        "lo": "L.O.3.5",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
        "code": "#include <stdio.h>\nvoid f(void) {\n    static int c;\n    printf(\"%d \", ++c);\n}\nvoid g(void) {\n    static int c;\n    printf(\"%d \", ++c);\n}\nint main(void) {\n    f();\n    f();\n    g();\n    f();\n    g();\n    return 0;\n}",
        "image": "",
        "options": [
          "1 2 3 4 5",
          "1 1 1 1 1",
          "1 2 1 3 2",
          "0 1 0 2 0"
        ],
        "answer": 2,
        "explanation": "Biến static int c trong f() và static int c trong g() là hai biến độc lập nhau (phạm vi cục bộ riêng trong từng hàm), đều tự động khởi tạo bằng 0. Thứ tự gọi:\n• f() lần 1 → 1\n• f() lần 2 → 2\n• g() lần 1 → 1\n• f() lần 3 → 3\n• g() lần 2 → 2\nKết quả in ra: '1 2 1 3 2'."
      },
      {
        "num": 13,
        "lo": "L.O.4.1",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "int a[5] = {1, 3, 5, 7, 9};\nint *p = a;\nprintf(\"%d\", *(p + 3));",
        "image": "",
        "options": [
          "3",
          "5",
          "7",
          "9"
        ],
        "answer": 2,
        "explanation": "Con trỏ p trỏ tới phần tử đầu mảng a[0]. Khi đó *(p + 3) tương đương a[3] = 7."
      },
      {
        "num": 14,
        "lo": "L.O.4.1",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "int a[6] = {1, 2, 3, 4, 5, 6}, s = 0;\nfor (int i = 5; i >= 0; i -= 2)\n    s += a[i];\nprintf(\"%d\", s);",
        "image": "",
        "options": [
          "9",
          "12",
          "15",
          "18"
        ],
        "answer": 1,
        "explanation": "Vòng lặp duyệt chỉ số i = 5, 3, 1. Do đó s = a[5] + a[3] + a[1] = 6 + 4 + 2 = 12."
      },
      {
        "num": 15,
        "lo": "L.O.4.2",
        "question": "Cho đoạn chương trình sau. Giá trị của *pchar1 là bao nhiêu?",
        "code": "char s[10] = {6, 1, 4, 2, 5, 0, 9, 8}, a;\nchar *pchar1, *pchar2;\npchar1 = s;\npchar1 += 3;\na = *pchar1;\npchar2 = pchar1 + 3;\n*pchar2 += a >> 1;\nprintf(\"%d\", *pchar2);",
        "image": "",
        "options": [
          "2",
          "1",
          "4",
          "5"
        ],
        "answer": 0,
        "explanation": "pchar1 ban đầu trỏ tới s[0]. Sau lệnh pchar1 += 3, pchar1 trỏ tới s[3]. Vì mảng s = {6, 1, 4, 2, 5, 0, 9, 8, 0, 0} nên *pchar1 = s[3] = 2."
      },
      {
        "num": 16,
        "lo": "L.O.4.2",
        "question": "Cho đoạn chương trình trên. Kết quả in ra màn hình là bao nhiêu?",
        "code": "char s[10] = {6, 1, 4, 2, 5, 0, 9, 8}, a;\nchar *pchar1, *pchar2;\npchar1 = s;\npchar1 += 3;\na = *pchar1;\npchar2 = pchar1 + 3;\n*pchar2 += a >> 1;\nprintf(\"%d\", *pchar2);",
        "image": "",
        "options": [
          "9",
          "10",
          "8",
          "11"
        ],
        "answer": 1,
        "explanation": "Ta có a = *pchar1 = s[3] = 2. Con trỏ pchar2 = pchar1 + 3 trỏ tới s[6] = 9. Phép dịch phải a >> 1 = 2 >> 1 = 1. Lệnh *pchar2 += a >> 1 làm s[6] = 9 + 1 = 10. Vậy màn hình in ra 10."
      },
      {
        "num": 17,
        "lo": "L.O.4.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "char s[40];\nstrcpy(s, \"Chao mung HK251\");\nprintf(\"%d\\n\", (int)strlen(s));",
        "image": "",
        "options": [
          "14",
          "15",
          "16",
          "Tất cả đều sai"
        ],
        "answer": 1,
        "explanation": "Hàm strlen() đếm số ký tự trong chuỗi (không tính ký tự kết thúc '\\0'). Chuỗi \"Chao mung HK251\" gồm: \"Chao\" (4) + dấu cách (1) + \"mung\" (4) + dấu cách (1) + \"HK251\" (5) = 15 ký tự."
      },
      {
        "num": 18,
        "lo": "L.O.4.4",
        "question": "Cho định nghĩa hàm f(int n) như sau. Lệnh printf(\"%d\", f(4)); sẽ in ra màn hình giá trị nào?",
        "code": "int f(int n) {\n    return (n <= 1) ? 1 : n * f(n - 1);\n}",
        "image": "",
        "options": [
          "4",
          "6",
          "24",
          "120"
        ],
        "answer": 2,
        "explanation": "Hàm đệ quy f(n) tính giai thừa n!. Do đó f(4) = 4 × 3 × 2 × 1 = 24."
      },
      {
        "num": 19,
        "lo": "L.O.3.2",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
        "code": "int a = 5, b = 2;\nfloat c;\nc = a / b;\nprintf(\"%.2f\", c);",
        "image": "",
        "options": [
          "2.50",
          "2.00",
          "2.5",
          "2.0"
        ],
        "answer": 1,
        "explanation": "Vì cả a và b đều là kiểu int nên phép a / b là phép chia lấy phần nguyên: 5 / 2 = 2. Sau đó số 2 được chuyển sang float thành 2.0f và định dạng \"%.2f\" in ra 2.00."
      },
      {
        "num": 20,
        "lo": "L.O.3.3",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là bao nhiêu?",
        "code": "int a = 0;\nwhile (a < 5)\n    if (a == 3)\n        break;\n    else\n        a++;\nprintf(\"%d\", a);",
        "image": "",
        "options": [
          "5",
          "3",
          "4",
          "0"
        ],
        "answer": 1,
        "explanation": "Biến a tăng dần từ 0 → 1 → 2 → 3. Khi a == 3, nhánh if đúng và thực hiện lệnh break thoát khỏi vòng lặp while ngay lập tức. Do đó màn hình in ra 3."
      },
      {
        "num": 21,
        "lo": "L.O.3.4",
        "question": "Khi truyền tham trị trong C, điều gì xảy ra?",
        "code": "",
        "image": "",
        "options": [
          "Biến trong hàm bị thay đổi giá trị thật ngoài main()",
          "Giá trị của biến được sao chép vào tham số hàm",
          "Địa chỉ của biến được truyền vào hàm",
          "Biến toàn cục bị ghi đè"
        ],
        "answer": 1,
        "explanation": "Trong cơ chế truyền tham trị (pass by value), giá trị của đối số được sao chép vào biến tham số cục bộ của hàm; mọi thay đổi trên tham số không làm thay đổi biến gốc bên ngoài."
      },
      {
        "num": 22,
        "lo": "L.O.3.5",
        "question": "Khi nào nên dùng từ khóa register?",
        "code": "",
        "image": "",
        "options": [
          "Khi cần lưu trữ dữ liệu lớn",
          "Khi cần lưu trữ biến dùng nhiều lần trong vòng lặp",
          "Khi cần truy cập biến toàn cục",
          "Khi cần giữ giá trị giữa các lần gọi hàm"
        ],
        "answer": 1,
        "explanation": "Từ khóa register gợi ý trình biên dịch lưu biến cục bộ vào thanh ghi CPU để tăng tốc độ truy cập, thường dùng cho các biến đếm hoặc biến truy xuất thường xuyên bên trong vòng lặp."
      },
      {
        "num": 23,
        "lo": "L.O.4.1",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
        "code": "char str1[] = \"abc\";\nchar str2[10];\nstrcpy(str2, str1);\nstr2[1] = 'z';\nprintf(\"%s %s\", str1, str2);",
        "image": "",
        "options": [
          "abc azc",
          "abc abc",
          "azc abc",
          "azc azc"
        ],
        "answer": 0,
        "explanation": "strcpy sao chép nội dung \"abc\" từ str1 sang vùng nhớ riêng str2. Sửa str2[1] = 'z' chỉ đổi str2 thành \"azc\", còn str1 vẫn là \"abc\". Do đó in ra 'abc azc'."
      },
      {
        "num": 24,
        "lo": "L.O.4.3",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "int arr[] = {10, 20, 30, 40};\nint *p = arr + 1;\nprintf(\"%d\", *(p + 2));",
        "image": "",
        "options": [
          "10",
          "20",
          "30",
          "40"
        ],
        "answer": 3,
        "explanation": "p = arr + 1 trỏ tới arr[1] (20). Khi đó p + 2 trỏ tới arr[1 + 2] = arr[3] = 40. Vậy *(p + 2) in ra 40."
      },
      {
        "num": 25,
        "lo": "L.O.4.3",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
        "code": "union data {\n    int i;\n    char c;\n};\nunion data x;\nx.i = 65;\nprintf(\"%d\", x.c);",
        "image": "",
        "options": [
          "A",
          "65",
          "Lỗi",
          "Không xác định"
        ],
        "answer": 1,
        "explanation": "Các thành phần của union dùng chung một vùng nhớ bắt đầu từ cùng địa chỉ. Khi gán x.i = 65 (0x00000041 trên hệ Little-Endian), byte thấp nhất x.c có giá trị 65. Vì lệnh printf dùng đặc tả \"%d\" (số nguyên, không phải \"%c\") nên màn hình in ra 65."
      },
      {
        "num": 26,
        "lo": "L.O.4.4",
        "question": "Cho đoạn chương trình sau. Kết quả in ra là bao nhiêu?",
        "code": "int func(int n) {\n    if (n <= 1) return 1;\n    else return n + func(n - 2);\n}\nint main() {\n    printf(\"%d\", func(7));\n    return 0;\n}",
        "image": "",
        "options": [
          "7",
          "13",
          "16",
          "25"
        ],
        "answer": 2,
        "explanation": "Truy hồi đệ quy: func(7) = 7 + func(5) = 7 + 5 + func(3) = 7 + 5 + 3 + func(1) = 7 + 5 + 3 + 1 = 16."
      },
      {
        "num": 27,
        "lo": "L.O.3.2",
        "question": "Kết quả của đoạn chương trình sau là bao nhiêu?",
        "code": "#include <stdio.h>\nint main() {\n    int x = 1, y = 0, z = 5;\n    int a = x && y || z++;\n    printf(\"%d\", z);\n}",
        "image": "",
        "options": [
          "0",
          "5",
          "6",
          "7"
        ],
        "answer": 2,
        "explanation": "Toán tử && ưu tiên hơn || nên biểu thức tương đương (x && y) || z++. Ta có x && y = 1 && 0 = 0 (sai), nên không bị ngắn mạch ở toán tử ||; vế phải z++ bắt buộc được thực thi, làm z tăng từ 5 lên 6. Do đó in ra 6."
      },
      {
        "num": 28,
        "lo": "L.O.3.3",
        "question": "Kết quả của đoạn chương trình sau là gì?",
        "code": "#include <stdio.h>\nint main() {\n    int i = 0, j = 0;\n    while (i < 5, j < 10) {\n        i++;\n        j++;\n    }\n    printf(\"%d, %d\\n\", i, j);\n}",
        "image": "",
        "options": [
          "5, 5",
          "5, 10",
          "10, 5",
          "10, 10"
        ],
        "answer": 3,
        "explanation": "Trong C, toán tử dấu phẩy (,) đánh giá các biểu thức từ trái sang phải nhưng chỉ lấy giá trị của biểu thức cuối cùng (j < 10) làm điều kiện lặp. Do đó vòng while chạy 10 lần cho tới khi j == 10, lúc này cả i và j đều bằng 10."
      },
      {
        "num": 29,
        "lo": "L.O.3.4",
        "question": "Phát biểu nào sau đây về khai báo hàm trong C là sai?",
        "code": "",
        "image": "",
        "options": [
          "Hàm phải có kiểu trả về hoặc void",
          "Tên hàm có thể bắt đầu bằng số",
          "Tham số hàm có thể không có",
          "Hàm có thể không trả về giá trị"
        ],
        "answer": 1,
        "explanation": "Theo quy tắc đặt tên định danh (identifier) trong C, tên hàm chỉ được bắt đầu bằng chữ cái (a–z, A–Z) hoặc dấu gạch dưới (_), tuyệt đối không được bắt đầu bằng chữ số."
      },
      {
        "num": 30,
        "lo": "L.O.3.5",
        "question": "Cho đoạn code sau, kết quả in ra là gì?",
        "code": "#include <stdio.h>\nint main() {\n    int x = 10;\n    {\n        int x = 20;\n        printf(\"%d \", x);\n    }\n    printf(\"%d\", x);\n    return 0;\n}",
        "image": "",
        "options": [
          "10 10",
          "20 10",
          "20 20",
          "10 20"
        ],
        "answer": 1,
        "explanation": "Biến x = 20 được khai báo cục bộ bên trong khối lệnh { ... } sẽ che khuất biến x = 10 bên ngoài nên lệnh printf đầu tiên in 20. Khi thoát khỏi khối lệnh, biến x = 20 bị hủy, lệnh printf thứ hai in biến x bên ngoài là 10. Kết quả: '20 10'."
      },
      {
        "num": 31,
        "lo": "L.O.4.1",
        "question": "Kết quả của đoạn chương trình sau là gì?",
        "code": "#include <stdio.h>\nint arr[3] = {1, 2, 3};\nvoid modifyArray() {\n    for (int i = 0; i < 3; i++) {\n        arr[i] *= 2;\n    }\n}\nint main() {\n    printf(\"%d \", arr[1]);\n    modifyArray();\n    printf(\"%d \", arr[1]);\n    arr[1] = 10;\n    printf(\"%d\", arr[1]);\n    return 0;\n}",
        "image": "",
        "options": [
          "2 2 10",
          "2 4 10",
          "2 4 4",
          "1 2 10"
        ],
        "answer": 1,
        "explanation": "Mảng arr là biến toàn cục. Lần 1 in arr[1] = 2. Sau modifyArray(), mảng thành {2, 4, 6} nên lần 2 in arr[1] = 4. Sau khi gán arr[1] = 10, lần 3 in 10. Kết quả: '2 4 10'."
      },
      {
        "num": 32,
        "lo": "L.O.4.2",
        "question": "Cho đoạn code sau, kết quả in ra là gì?",
        "code": "#include <stdio.h>\nint main() {\n    int arr[] = {10, 20, 30, 40, 50};\n    int *ptr = arr;\n    printf(\"%d \", *ptr);\n    printf(\"%d \", *(ptr + 2));\n    printf(\"%d \", ptr[3]);\n    ptr++;\n    printf(\"%d\", *ptr);\n    return 0;\n}",
        "image": "",
        "options": [
          "10 30 40 20",
          "10 20 30 40",
          "10 30 40 10",
          "10 30 30 20"
        ],
        "answer": 0,
        "explanation": "Ban đầu ptr trỏ tới arr[0]:\n• *ptr = arr[0] = 10\n• *(ptr + 2) = arr[2] = 30\n• ptr[3] = arr[3] = 40\n• ptr++ dịch ptr sang arr[1], nên *ptr = 20.\nKết quả: '10 30 40 20'."
      },
      {
        "num": 33,
        "lo": "L.O.4.3",
        "question": "Kết quả của đoạn chương trình sau là gì?",
        "code": "#include <stdio.h>\nstruct Point {\n    int x;\n    int y;\n};\nint main() {\n    struct Point p = {5, 10};\n    struct Point *ptr = &p;\n    ptr->x = 20;\n    printf(\"%d %d\", p.x, ptr->y);\n    return 0;\n}",
        "image": "",
        "options": [
          "5 10",
          "20 10",
          "5 20",
          "20 20"
        ],
        "answer": 1,
        "explanation": "Con trỏ ptr trỏ trực tiếp đến cấu trúc p. Lệnh ptr->x = 20 sửa p.x từ 5 thành 20, còn ptr->y (tức p.y) vẫn là 10. Kết quả in ra: '20 10'."
      },
      {
        "num": 34,
        "lo": "L.O.4.4",
        "question": "Kết quả của đoạn chương trình sau là bao nhiêu?",
        "code": "#include <stdio.h>\nint recursive(int n) {\n    if (n <= 1) return n;\n    return n + recursive(n - 1);\n}\nint main() {\n    printf(\"%d\", recursive(4));\n    return 0;\n}",
        "image": "",
        "options": [
          "10",
          "6",
          "4",
          "24"
        ],
        "answer": 0,
        "explanation": "recursive(4) = 4 + recursive(3) = 4 + 3 + recursive(2) = 4 + 3 + 2 + recursive(1) = 4 + 3 + 2 + 1 = 10."
      },
      {
        "num": 35,
        "lo": "L.O.4.3",
        "question": "Cho khai báo kiểu dữ liệu phức hợp như sau. Kết quả trả về của sizeof(struct def) là bao nhiêu?",
        "code": "struct def {\n    float x[7];\n    float y;\n};",
        "image": "",
        "options": [
          "28",
          "30",
          "32",
          "Không có đáp án đúng"
        ],
        "answer": 2,
        "explanation": "Mỗi phần tử float chiếm 4 byte. Thành phần float x[7] chiếm 7 × 4 = 28 byte, thành phần float y chiếm 4 byte (không cần byte đệm vì cùng căn chỉnh 4 byte). Tổng cộng sizeof(struct def) = 28 + 4 = 32 byte."
      },
      {
        "num": 36,
        "lo": "L.O.3.1",
        "question": "Sau khi chạy đoạn chương trình sau, các biến x và y lần lượt có giá trị bao nhiêu?",
        "code": "void main() {\n    int x, y, p, q;\n    p = q = 3;\n    x = (p % 2) ? 5 : 4;\n    y = (--q % 2) ? 7 : 6;\n}",
        "image": "",
        "options": [
          "x = 5, y = 6",
          "x = 4, y = 7",
          "x = 5, y = 7",
          "Tất cả đều sai"
        ],
        "answer": 0,
        "explanation": "p = q = 3. Biểu thức p % 2 = 3 % 2 = 1 (đúng) nên x = 5. Biểu thức --q giảm q xuống 2 rồi tính 2 % 2 = 0 (sai) nên y = 6. Vậy x = 5, y = 6."
      },
      {
        "num": 37,
        "lo": "L.O.5.2",
        "question": "Cho đoạn chương trình sau. Biến a và b có giá trị lần lượt là bao nhiêu?",
        "code": "char a, b;\na = 5;\nb = a << 3;",
        "image": "",
        "options": [
          "5 và 20",
          "5 và 40",
          "8 và 40",
          "40 và 40"
        ],
        "answer": 1,
        "explanation": "Phép dịch trái a << 3 tính 5 × 2³ = 5 × 8 = 40 và gán vào b, không làm thay đổi giá trị của a. Do đó a = 5 và b = 40."
      },
      {
        "num": 38,
        "lo": "L.O.6.3",
        "question": "Để truy cập biến thành phần của biến có kiểu dữ liệu phức hợp (struct) bằng con trỏ, ta sử dụng toán tử nào?",
        "code": "",
        "image": "",
        "options": [
          ".",
          "->",
          "*",
          "&"
        ],
        "answer": 1,
        "explanation": "Dùng toán tử mũi tên (->) để truy cập thành phần struct thông qua con trỏ (ptr->field tương đương (*ptr).field). Toán tử dấu chấm (.) dùng cho biến struct trực tiếp."
      },
      {
        "num": 39,
        "lo": "L.O.5.4",
        "question": "Điều gì xảy ra nếu bạn cố gắng truy cập một phần tử mảng vượt quá kích thước đã khai báo?",
        "code": "",
        "image": "",
        "options": [
          "Chương trình có thể tiếp tục chạy với kết quả không xác định.",
          "Chương trình sẽ báo lỗi runtime và dừng.",
          "Chương trình sẽ báo lỗi biên dịch.",
          "Phần tử đó sẽ tự động được gán giá trị 0."
        ],
        "answer": 0,
        "explanation": "Ngôn ngữ C không tự động kiểm tra giới hạn chỉ số mảng (bounds checking) khi biên dịch hay khi chạy. Truy cập ngoài phạm vi mảng gây ra Undefined Behavior (hành vi không xác định): chương trình có thể tiếp tục chạy với dữ liệu rác, làm hỏng vùng nhớ khác hoặc bị crash tùy trường hợp."
      },
      {
        "num": 40,
        "lo": "L.O.5.2",
        "question": "Phát biểu if (x = 5); sẽ thực hiện điều gì?",
        "code": "",
        "image": "",
        "options": [
          "Kiểm tra xem x có bằng 5 hay không.",
          "Gán giá trị 5 cho x và luôn coi điều kiện là đúng (khác 0).",
          "Gán giá trị 5 cho x và luôn coi điều kiện là sai (0).",
          "Gây ra lỗi biên dịch."
        ],
        "answer": 1,
        "explanation": "Dấu '=' là toán tử gán (không phải so sánh '=='). Biểu thức (x = 5) gán 5 cho x và trả về giá trị 5; vì 5 khác 0 nên điều kiện if luôn được coi là đúng (true). Dấu ';' theo sau là câu lệnh rỗng hợp lệ."
      }
    ],
    "essays": [
      {
        "num": 1,
        "points": "2,0 điểm",
        "title": "Xử lý mảng số nguyên: nhập mảng, giới hạn tần suất xuất hiện và tìm phần tử chung",
        "prompt": "<p>Viết chương trình bằng ngôn ngữ C thực hiện lần lượt các yêu cầu sau (mỗi yêu cầu ứng với một hàm):</p><ol type=\"a\"><li><strong>(L.O.4.1 – 0,5 điểm)</strong> Nhập mảng số nguyên <code>a</code> gồm <code>n</code> phần tử (1 ≤ n ≤ 100). Hàm nhận vào tham số là mảng và số phần tử, yêu cầu nhập lần lượt từng phần tử, sau khi nhập xong thì in lại mảng vừa nhập để kiểm tra.<br><em>Ví dụ nguyên mẫu:</em> <code>void nhapMang(int a[], int n);</code></li><li><strong>(L.O.3.4 – 0,5 điểm)</strong> Nhập mảng số nguyên <code>b</code> gồm <code>m</code> phần tử (1 ≤ m ≤ 100). Yêu cầu trong mảng <code>b</code> không được có một giá trị nào xuất hiện quá 2 lần. Khi nhập từng phần tử, nếu phát hiện phần tử đó đã xuất hiện 2 lần trước đó trong mảng <code>b</code> thì bắt nhập lại giá trị khác cho tới khi số lần xuất hiện không vượt quá 2.<br><em>Ví dụ nguyên mẫu:</em> <code>void nhapMangKhongQua2Lan(int b[], int m);</code></li><li><strong>(L.O.3.4 – 1,0 điểm)</strong> Tìm và in ra các phần tử xuất hiện ở cả hai mảng <code>a</code> và <code>b</code> đã nhập (mỗi phần tử chung chỉ in một lần). Nếu không có phần tử chung, in thông báo phù hợp. Viết hàm <code>main()</code> nhập <code>n, m</code> và gọi lần lượt các hàm ở ý (a), (b), (c).<br><em>Ví dụ nguyên mẫu:</em> <code>void inPhanTuChung(int a[], int n, int b[], int m);</code></li></ol>",
        "approach": "1. Hàm nhapMang(a, n): dùng vòng for từ 0 đến n - 1 nhập từng a[i] bằng scanf, sau đó dùng vòng for thứ hai in lại toàn bộ mảng.\n2. Hàm nhapMangKhongQua2Lan(b, m): tại mỗi vị trí i, dùng vòng do-while để nhập giá trị x, đếm số lần x đã xuất hiện trong đoạn b[0..i-1]; nếu đếm >= 2 thì báo lỗi và bắt nhập lại; ngược lại gán b[i] = x.\n3. Hàm inPhanTuChung(a, n, b, m): duyệt từng phần tử a[i]:\n   - Kiểm tra xem a[i] đã từng xuất hiện trước đó trong a[0..i-1] chưa; nếu rồi thì bỏ qua để tránh in trùng.\n   - Kiểm tra xem a[i] có tồn tại trong mảng b[0..m-1] hay không; nếu có thì in a[i] và bật cờ coChung = 1.\n   - Sau vòng lặp, nếu coChung == 0 thì in thông báo không có phần tử chung.\n4. Hàm main(): nhập và kiểm tra hợp lệ 1 <= n, m <= 100, sau đó lần lượt gọi 3 hàm trên.",
        "solutionCode": "#include <stdio.h>\n\n/* a) Nhap mang a gom n phan tu va in lai mang vua nhap */\nvoid nhapMang(int a[], int n) {\n    for (int i = 0; i < n; i++) {\n        printf(\"a[%d] = \", i);\n        scanf(\"%d\", &a[i]);\n    }\n    printf(\"Mang a vua nhap: \");\n    for (int i = 0; i < n; i++) {\n        printf(\"%d \", a[i]);\n    }\n    printf(\"\\n\");\n}\n\n/* b) Nhap mang b gom m phan tu, moi gia tri khong qua 2 lan */\nvoid nhapMangKhongQua2Lan(int b[], int m) {\n    for (int i = 0; i < m; i++) {\n        int x, dem;\n        do {\n            printf(\"b[%d] = \", i);\n            scanf(\"%d\", &x);\n            dem = 0;\n            for (int j = 0; j < i; j++) {\n                if (b[j] == x) dem++;\n            }\n            if (dem >= 2) {\n                printf(\"Gia tri %d da xuat hien 2 lan! Vui long nhap lai.\\n\", x);\n            }\n        } while (dem >= 2);\n        b[i] = x;\n    }\n}\n\n/* c) Tim va in cac phan tu chung (moi phan tu chung chi in 1 lan) */\nvoid inPhanTuChung(int a[], int n, int b[], int m) {\n    int coChung = 0;\n    printf(\"Cac phan tu chung cua a va b: \");\n    for (int i = 0; i < n; i++) {\n        /* Bo qua neu a[i] da duoc xet truoc do trong mang a */\n        int daXet = 0;\n        for (int k = 0; k < i; k++) {\n            if (a[k] == a[i]) {\n                daXet = 1;\n                break;\n            }\n        }\n        if (daXet) continue;\n\n        /* Kiem tra a[i] co xuat hien trong mang b hay khong */\n        int tonTaiTrongB = 0;\n        for (int j = 0; j < m; j++) {\n            if (b[j] == a[i]) {\n                tonTaiTrongB = 1;\n                break;\n            }\n        }\n        if (tonTaiTrongB) {\n            printf(\"%d \", a[i]);\n            coChung = 1;\n        }\n    }\n    if (!coChung) {\n        printf(\"Khong co phan tu chung nao!\");\n    }\n    printf(\"\\n\");\n}\n\nint main(void) {\n    int a[100], b[100];\n    int n, m;\n\n    do {\n        printf(\"Nhap so phan tu n cua mang a (1 <= n <= 100): \");\n        scanf(\"%d\", &n);\n    } while (n < 1 || n > 100);\n\n    do {\n        printf(\"Nhap so phan tu m cua mang b (1 <= m <= 100): \");\n        scanf(\"%d\", &m);\n    } while (m < 1 || m > 100);\n\n    nhapMang(a, n);\n    nhapMangKhongQua2Lan(b, m);\n    inPhanTuChung(a, n, b, m);\n\n    return 0;\n}"
      },
      {
        "num": 2,
        "points": "2,0 điểm",
        "title": "Nhập chuỗi và đếm số lượng chữ cái, chữ số, ký tự khác",
        "prompt": "<p>Viết chương trình bằng ngôn ngữ C lần lượt thực hiện các yêu cầu sau:</p><ol type=\"a\"><li><strong>(L.O.4.2 – 1,0 điểm)</strong> Nhập vào một chuỗi ký tự từ bàn phím (độ dài không quá 100 ký tự).</li><li><strong>(L.O.3.4 – 1,0 điểm)</strong> Đếm số lượng chữ cái (<code>a–z</code>, <code>A–Z</code>), số lượng chữ số (<code>0–9</code>), và số lượng ký tự khác (dấu cách, dấu chấm, dấu phẩy, ký tự đặc biệt, …) trong chuỗi vừa nhập. In ra màn hình ba số lượng trên.</li></ol><p><em>Gợi ý:</em> Chữ cái hoa nếu <code>'A' &lt;= c &amp;&amp; c &lt;= 'Z'</code>; chữ cái thường nếu <code>'a' &lt;= c &amp;&amp; c &lt;= 'z'</code>; chữ số nếu <code>'0' &lt;= c &amp;&amp; c &lt;= '9'</code>; còn lại đếm vào “ký tự khác”.</p><p><em>Ví dụ chạy chương trình:</em></p><pre>Moi nhap chuoi: _Xin_chao_tan_sinh_vien_2025_!\nSo luong chu cai: 18\nSo luong chu so: 4\nSo luong ky tu khac: 8</pre>",
        "approach": "1. Khai báo mảng char s[102] (chứa tối đa 100 ký tự + ký tự '\\n' từ fgets + ký tự kết thúc '\\0').\n2. Dùng fgets(s, sizeof(s), stdin) để nhập chuỗi có chứa khoảng trắng an toàn; sau đó xóa ký tự xuống dòng '\\n' ở cuối chuỗi nếu có (bằng strcspn hoặc kiểm tra s[len - 1] == '\\n') để không đếm nhầm '\\n' vào nhóm 'ký tự khác'.\n3. Duyệt từng ký tự c = s[i] cho tới khi gặp '\\0':\n   - Nếu ('A' <= c && c <= 'Z') || ('a' <= c && c <= 'z') → tăng demChuCai.\n   - Ngược lại nếu ('0' <= c && c <= '9') → tăng demChuSo.\n   - Ngược lại → tăng demKhac.\n4. In kết quả đúng định dạng ví dụ.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\n/* a) Ham nhap chuoi co do dai khong qua 100 ky tu */\nvoid nhapChuoi(char s[], int maxSize) {\n    printf(\"Moi nhap chuoi: \");\n    if (fgets(s, maxSize, stdin) != NULL) {\n        /* Loai bo ky tu xuong dong '\\n' neu co */\n        size_t len = strlen(s);\n        if (len > 0 && s[len - 1] == '\\n') {\n            s[len - 1] = '\\0';\n        }\n    }\n}\n\n/* b) Ham dem va in so luong chu cai, chu so, ky tu khac */\nvoid demKyTu(const char s[]) {\n    int chuCai = 0, chuSo = 0, kyTuKhac = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        char c = s[i];\n        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z')) {\n            chuCai++;\n        } else if (c >= '0' && c <= '9') {\n            chuSo++;\n        } else {\n            kyTuKhac++;\n        }\n    }\n    printf(\"So luong chu cai: %d\\n\", chuCai);\n    printf(\"So luong chu so: %d\\n\", chuSo);\n    printf(\"So luong ky tu khac: %d\\n\", kyTuKhac);\n}\n\nint main(void) {\n    char s[102]; /* 100 ky tu + '\\n' + '\\0' */\n    nhapChuoi(s, sizeof(s));\n    demKyTu(s);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "htmt2",
    "title": "Đề Cuối Kỳ Hệ Thống Máy Tính (HTMT-2)",
    "courseCode": "Hệ thống máy tính và Ngôn ngữ lập trình",
    "year": "Ôn tập Cuối kỳ",
    "durationMinutes": 90,
    "description": "40 câu trắc nghiệm tổng hợp: IEEE 754, Cổng logic CMOS, Hợp ngữ LC-3 và Ngôn ngữ C",
    "sourceFile": "Đề thi Cuối Học Kỳ Hệ Thống Máy Tính - HTMT-2.pdf",
    "mcqs": [
      {
        "num": 1,
        "lo": "HTMT",
        "question": "Biểu diễn dấu chấm động 32 bit chuẩn IEEE 754 sau đây tương ứng với số thực nào?\n01000000 00000000 00000000 00000000",
        "code": "",
        "image": "",
        "options": [
          "0.0",
          "0.5",
          "1.0",
          "2.0"
        ],
        "answer": 3,
        "explanation": "Tách 32 bit theo IEEE 754: bit dấu S = 0 (+); phần mũ E = 10000000₂ = 128 → số mũ thực e = 128 - 127 = 1; phần định trị M = 0. Giá trị = (-1)⁰ × (1.0)₂ × 2¹ = 2.0."
      },
      {
        "num": 2,
        "lo": "HTMT",
        "question": "Chọn biểu diễn đúng của số 7.25 dưới dạng dấu chấm động 32 bit theo chuẩn IEEE 754:",
        "code": "",
        "image": "",
        "options": [
          "0x40e80000",
          "0x41d80000",
          "01000000 11101100 00000000 00000000",
          "11000001 11001000 00000000 00000000"
        ],
        "answer": 0,
        "explanation": "Đổi 7.25 sang nhị phân: 7 = 111₂, 0.25 = 0.01₂ → 7.25 = 111.01₂ = 1.1101₂ × 2². Do đó S = 0; E = 2 + 127 = 129 = 10000001₂; M = 1101000...0. Ghép 32 bit: 0100 0000 1110 1000 0000 0000 0000 0000₂ = 0x40e80000."
      },
      {
        "num": 3,
        "lo": "HTMT",
        "question": "Xét khối mở rộng dấu SEXT từ 9 bit (đầu vào) thành 16 bit (đầu ra). Nếu đầu vào SEXT là 000000111 thì đầu ra sẽ là:",
        "code": "",
        "image": "",
        "options": [
          "0000000000000111",
          "1111111000000111",
          "1000000000000111",
          "0000000000001110"
        ],
        "answer": 0,
        "explanation": "Khối mở rộng dấu SEXT (Sign Extension) lặp lại bit dấu (MSB) của đầu vào cho các bit mở rộng phía bên trái. Vì đầu vào 000000111 có MSB = 0 nên ta chèn thêm 7 bit 0 vào bên trái, được 0000000000000111."
      },
      {
        "num": 4,
        "lo": "HTMT",
        "question": "Số được biểu diễn dưới dạng dấu chấm động 32 bit theo chuẩn IEEE 754 tương ứng với kiểu dữ liệu nào trong ngôn ngữ C?",
        "code": "",
        "image": "",
        "options": [
          "Kiểu double",
          "Kiểu long float",
          "Kiểu float",
          "Cả a và b đều đúng."
        ],
        "answer": 2,
        "explanation": "Trong ngôn ngữ C, kiểu float tương ứng với số thực dấu chấm động độ chính xác đơn 32 bit (IEEE 754 single precision), còn double là độ chính xác kép 64 bit."
      },
      {
        "num": 5,
        "lo": "NNLT",
        "question": "Trong các dòng khai báo biến sau, có bao nhiêu biến đặt tên không hợp lệ theo quy tắc danh hiệu (identifier) của ngôn ngữ C?",
        "code": "int while, -htmt, _htmt;\nlong 27thang12, may tinh;",
        "image": "",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ],
        "answer": 2,
        "explanation": "Xét từng tên biến:\n• while: KHÔNG hợp lệ (trùng từ khóa C)\n• -htmt: KHÔNG hợp lệ (chứa ký tự '-')\n• _htmt: HỢP LỆ (bắt đầu bằng dấu gạch dưới '_')\n• 27thang12: KHÔNG hợp lệ (bắt đầu bằng chữ số)\n• may tinh: KHÔNG hợp lệ (chứa khoảng trắng)\nTổng cộng có 4 tên biến không hợp lệ."
      },
      {
        "num": 6,
        "lo": "HTMT",
        "question": "Số 16 được biểu diễn theo kiểu số nguyên có dấu bù 2 dùng 5 bit là:",
        "code": "",
        "image": "",
        "options": [
          "10000",
          "00001",
          "11111",
          "Các câu trên đều sai"
        ],
        "answer": 3,
        "explanation": "Dải biểu diễn của số nguyên có dấu bù 2 dùng 5 bit là [-2⁴, 2⁴ - 1] = [-16, +15]. Số +16 vượt quá giá trị lớn nhất (+15) nên không thể biểu diễn bằng 5 bit bù 2 (mẫu 10000 là -16)."
      },
      {
        "num": 7,
        "lo": "HTMT",
        "question": "Mạch transistor CMOS để thực hiện cổng NOR 2 ngõ vào có bao nhiêu transistor?",
        "code": "",
        "image": "",
        "options": [
          "2",
          "4",
          "6",
          "8"
        ],
        "answer": 1,
        "explanation": "Cổng NOR 2 ngõ vào trong công nghệ CMOS gồm 2 transistor pMOS mắc nối tiếp ở mạng kéo lên (pull-up) và 2 transistor nMOS mắc song song ở mạng kéo xuống (pull-down), tổng cộng 4 transistor."
      },
      {
        "num": 8,
        "lo": "HTMT",
        "question": "Cho mạch được ghép từ các transistor MOS như hình vẽ. Mạch trên thực hiện chức năng của cổng logic nào?",
        "code": "",
        "image": "assets/exam-images/exam_htmt2_q8_mos.png",
        "options": [
          "OR",
          "NOT",
          "AND",
          "Các câu trên đều sai"
        ],
        "answer": 2,
        "explanation": "Tầng thứ nhất gồm 2 pMOS mắc song song nối lên nguồn và 2 nMOS mắc nối tiếp nối xuống mass tạo thành cổng NAND (ngõ ra trung gian bằng NOT(A·B)). Tầng thứ hai gồm 1 pMOS và 1 nMOS tạo thành cổng đảo NOT. Kết hợp hai tầng: NOT(NAND(A, B)) = A · B, chính là cổng AND."
      },
      {
        "num": 9,
        "lo": "LC-3",
        "question": "Cho đoạn chương trình hợp ngữ LC-3 sau. Có thể thay câu lệnh LD R1, NUM1 bởi câu lệnh nào sau đây để ý nghĩa vẫn không đổi?",
        "code": "     .ORIG x3000\n     LD   R1, NUM1\n     LD   R2, NUM2\n     AND  R0, R0, #0\nLOOP ADD  R0, R0, R1\n     ADD  R2, R2, #-1\n     BRp  LOOP\n     OUT\n     HALT\nNUM1 .BLKW 1\nNUM2 .FILL x0003\n     .END",
        "image": "",
        "options": [
          "LD R1, x6",
          "LD R1, x7",
          "LD R1, x8",
          "Các câu còn lại đều sai"
        ],
        "answer": 1,
        "explanation": "Liệt kê địa chỉ các lệnh bắt đầu từ .ORIG x3000:\n• x3000: LD R1, NUM1\n• x3001: LD R2, NUM2\n• x3002: AND R0, R0, #0\n• x3003: LOOP ADD R0, R0, R1\n• x3004: ADD R2, R2, #-1\n• x3005: BRp LOOP\n• x3006: OUT\n• x3007: HALT\n• x3008: NUM1 .BLKW 1\nKhi thực thi lệnh tại x3000, thanh ghi PC đã tăng lên x3001. Do đó PCoffset9 = x3008 - x3001 = x7 → LD R1, x7."
      },
      {
        "num": 10,
        "lo": "LC-3",
        "question": "Đoạn chương trình hợp ngữ LC-3 trên thực hiện chức năng gì?",
        "code": "     .ORIG x3000\n     LD   R1, NUM1\n     LD   R2, NUM2\n     AND  R0, R0, #0\nLOOP ADD  R0, R0, R1\n     ADD  R2, R2, #-1\n     BRp  LOOP\n     OUT\n     HALT\nNUM1 .BLKW 1\nNUM2 .FILL x0003\n     .END",
        "image": "",
        "options": [
          "Chia số nguyên với hằng số 3",
          "Trừ số nguyên với hằng số 3",
          "Cộng số nguyên với hằng số 3",
          "Nhân số nguyên với hằng số 3"
        ],
        "answer": 3,
        "explanation": "Chương trình nạp R1 = NUM1, R2 = NUM2 = 3, đặt R0 = 0. Vòng lặp LOOP cộng R1 vào R0 và giảm R2 đi 1 cho tới khi R2 = 0 (chạy đúng 3 lần). Kết quả R0 = 3 × NUM1, tức là nhân số nguyên với hằng số 3."
      },
      {
        "num": 11,
        "lo": "LC-3",
        "question": "Mã nhị phân của câu lệnh ADD R2, R2, #-1 trong LC-3 là:",
        "code": "     .ORIG x3000\n     LD   R1, NUM1\n     LD   R2, NUM2\n     AND  R0, R0, #0\nLOOP ADD  R0, R0, R1\n     ADD  R2, R2, #-1\n     BRp  LOOP\n     OUT\n     HALT\nNUM1 .BLKW 1\nNUM2 .FILL x0003\n     .END",
        "image": "",
        "options": [
          "0001 010 010 111 111",
          "0001 010 010 001111",
          "0101 010 010 111 111",
          "0101 010 010 001111"
        ],
        "answer": 0,
        "explanation": "Định dạng lệnh ADD chế độ tức thời (immediate) của LC-3:\n• Opcode ADD = 0001\n• DR = R2 = 010\n• SR1 = R2 = 010\n• Bit[5] = 1 (chế độ imm5)\n• imm5 = -1 biểu diễn bù 2 5-bit = 11111\nGhép lại: 0001 010 010 1 11111 = 0001 010 010 111 111."
      },
      {
        "num": 12,
        "lo": "LC-3",
        "question": "Biết trước khi thực hiện chương trình LC-3 trên, ô nhớ có nhãn NUM1 được gán giá trị là 22. Kết quả in ra màn hình là:",
        "code": "     .ORIG x3000\n     LD   R1, NUM1\n     LD   R2, NUM2\n     AND  R0, R0, #0\nLOOP ADD  R0, R0, R1\n     ADD  R2, R2, #-1\n     BRp  LOOP\n     OUT\n     HALT\nNUM1 .BLKW 1\nNUM2 .FILL x0003\n     .END",
        "image": "",
        "options": [
          "114",
          "22",
          "66",
          "B"
        ],
        "answer": 3,
        "explanation": "Sau vòng lặp, R0 = 22 × 3 = 66. Lệnh OUT (TRAP x21) in ra màn hình ký tự có mã ASCII chứa trong R0[7:0]. Vì mã ASCII 65 là 'A' nên 66 là ký tự 'B'."
      },
      {
        "num": 13,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "int main(void) {\n    double S = 0.0;\n    for (int k = 1; k < 4; k++)\n        S += 1 / (k * k);\n    printf(\"%4.2lf\", S);\n}",
        "image": "",
        "options": [
          "0.00",
          "1.00",
          "1.36",
          "1.37"
        ],
        "answer": 1,
        "explanation": "Biểu thức 1 / (k * k) thực hiện phép chia hai số nguyên int:\n• k = 1: 1 / 1 = 1 → S = 1.0\n• k = 2: 1 / 4 = 0 → S = 1.0\n• k = 3: 1 / 9 = 0 → S = 1.0\nĐịnh dạng \"%4.2lf\" in ra 1.00."
      },
      {
        "num": 14,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình như sau. Chọn dòng lệnh mà trình biên dịch báo lỗi:",
        "code": "1: int a, b;\n2: int * const pint = &a;\n3: pint = &b;",
        "image": "",
        "options": [
          "Dòng 1",
          "Dòng 2",
          "Dòng 3",
          "Không báo lỗi"
        ],
        "answer": 2,
        "explanation": "Khai báo int * const pint = &a; định nghĩa pint là con trỏ hằng (constant pointer) – luôn cố định trỏ tới địa chỉ của a. Do đó dòng 3 gán lại pint = &b; sẽ bị trình biên dịch báo lỗi."
      },
      {
        "num": 15,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là:",
        "code": "int a[10] = {1, 3, 5, 7, 9, 11};\nint main(void) {\n    for (int i = 0; i < 10; i++)\n        printf(\"%d \", a[i]);\n}",
        "image": "",
        "options": [
          "1 3 5 7 9 11 0 0 0 0",
          "1 3 5 7 9 11 1 3 5 7",
          "1 3 5 7 9 11 và 4 giá trị rác",
          "Trình biên dịch báo lỗi khai báo thiếu giá trị"
        ],
        "answer": 0,
        "explanation": "Trong C, khi mảng được khởi tạo một phần danh sách giá trị (đồng thời mảng a còn là biến toàn cục), tất cả các phần tử còn lại chưa liệt kê sẽ tự động được gán bằng 0. Do đó in ra '1 3 5 7 9 11 0 0 0 0'."
      },
      {
        "num": 16,
        "lo": "NNLT",
        "question": "Cho khai báo biến cục bộ char s[20];. Nếu muốn biến s lưu giá trị là chuỗi ký tự \"ABC\" thì phải thực hiện như thế nào?",
        "code": "char s[20];",
        "image": "",
        "options": [
          "s[0] = 'A'; s[1] = 'B'; s[2] = 'C';",
          "s = \"ABC\";",
          "strcpy(s, \"ABC\");",
          "Câu a và c đều đúng."
        ],
        "answer": 2,
        "explanation": "Phương án a sai vì s là biến cục bộ chứa dữ liệu rác, gán 3 ký tự mà thiếu ký tự kết thúc chuỗi '\\0' tại s[3] nên không tạo thành chuỗi hợp lệ. Phương án b sai vì không thể dùng toán tử '=' gán chuỗi cho tên mảng. Phương án c dùng strcpy(s, \"ABC\") sao chép đầy đủ cả 'A', 'B', 'C' và '\\0'."
      },
      {
        "num": 17,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Giá trị in ra sau khi chương trình chạy xong là:",
        "code": "int swap(int a, int b) {\n    int temp = a;\n    a = b;\n    b = temp;\n    printf(\"%d %d \", a, b);\n}\nint main(void) {\n    int a = 3, b = 8;\n    swap(a, b);\n    printf(\"%d %d \", a, b);\n}",
        "image": "",
        "options": [
          "8 3 3 8",
          "3 8 3 8",
          "8 3 8 3",
          "3 8 8 3"
        ],
        "answer": 0,
        "explanation": "Hàm swap nhận đối số theo cơ chế truyền tham trị. Bên trong swap, bản sao a và b được hoán đổi nên in ra '8 3 '. Ra ngoài main(), hai biến gốc a = 3 và b = 8 không thay đổi nên in tiếp '3 8 '. Kết quả tổng cộng: '8 3 3 8'."
      },
      {
        "num": 18,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Chuỗi ký tự được in ra màn hình là:",
        "code": "int main(void) {\n    int a = 2, b;\n    if (a = 1, b = --a)\n        printf(\"a = %d\", a << 1);\n    else\n        printf(\"b = %d\", b);\n}",
        "image": "",
        "options": [
          "a = 2",
          "a = 1",
          "b = 0",
          "b = 1"
        ],
        "answer": 2,
        "explanation": "Trong điều kiện if dùng toán tử dấu phẩy (,): trước tiên a = 1; sau đó --a giảm a từ 1 xuống 0 và gán b = 0. Giá trị biểu thức dấu phẩy là giá trị vế phải = 0 (sai), nên chương trình chạy nhánh else và in 'b = 0'."
      },
      {
        "num": 19,
        "lo": "NNLT",
        "question": "Loại biến nào khi không được khởi động giá trị sẽ được trình biên dịch tự động khởi động giá trị bằng 0?",
        "code": "",
        "image": "",
        "options": [
          "Biến toàn cục",
          "Biến cục bộ tĩnh",
          "Biến cục bộ tự động",
          "Cả a và b đều đúng."
        ],
        "answer": 3,
        "explanation": "Cả biến toàn cục (global) và biến cục bộ tĩnh (static local) đều có vùng nhớ tĩnh (static storage duration), luôn được tự động khởi tạo bằng 0 nếu lập trình viên không gán giá trị ban đầu. Biến cục bộ tự động (auto) mang giá trị rác."
      },
      {
        "num": 20,
        "lo": "NNLT",
        "question": "Chương trình sau in ra kết quả bao nhiêu?",
        "code": "int main(void) {\n    int m = 1, n = 0;\n    char ch = 'A';\n    while (m) {\n        n += ((ch & m) != 0);\n        m <<= 1;\n    }\n    printf(\"%d\", n);\n}",
        "image": "",
        "options": [
          "0",
          "2",
          "6",
          "Lỗi lặp vô hạn"
        ],
        "answer": 1,
        "explanation": "Ký tự 'A' có mã ASCII là 65 = 0100 0001₂ (có đúng 2 bit bằng 1 tại vị trí bit 0 và bit 6). Vòng lặp dịch bit 1 của mặt nạ m qua toàn bộ các bit của biến int cho tới khi m bằng 0 để đếm số bit 1 trong ch. Kết quả n = 2."
      },
      {
        "num": 21,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Chương trình trên thực hiện chức năng gì?",
        "code": "int main(void) {\n    int sum = 0, x;\n    double tb;\n    int num[4];\n    for (x = 0; x < 4; ) {\n        printf(\"Nhap so %d \\n\", (x + 1));\n        scanf(\"%d\", &num[x]);\n        sum += num[x++];\n    }\n    tb = (double)sum / 4;\n    printf(\"Ket qua la: %lf\", tb);\n}",
        "image": "",
        "options": [
          "Người dùng nhập 4 số và chương trình nhân 4 số đó cho nhau",
          "Người dùng nhập 4 số và chương trình tính trung bình cộng của 4 số đó",
          "Người dùng nhập 4 số và chương trình nhân các số đó cho 4",
          "Các câu còn lại đều sai"
        ],
        "answer": 1,
        "explanation": "Vòng lặp chạy 4 lần (x = 0, 1, 2, 3), đọc 4 số nguyên vào mảng num[x], cộng dồn vào sum (và tăng x nhờ num[x++]), sau đó tính tb = (double)sum / 4 rồi in ra – tức là tính trung bình cộng của 4 số."
      },
      {
        "num": 22,
        "lo": "NNLT",
        "question": "Trong chương trình trên, có thể thay khai báo int num[4]; bằng câu lệnh nào dưới đây mà kết quả chương trình không đổi và không lỗi?",
        "code": "int main(void) {\n    int sum = 0, x;\n    double tb;\n    int num[4];\n    for (x = 0; x < 4; ) {\n        printf(\"Nhap so %d \\n\", (x + 1));\n        scanf(\"%d\", &num[x]);\n        sum += num[x++];\n    }\n    tb = (double)sum / 4;\n    printf(\"Ket qua la: %lf\", tb);\n}",
        "image": "",
        "options": [
          "int num[5];",
          "int *num[];",
          "int num[2];",
          "Các câu còn lại đều sai"
        ],
        "answer": 0,
        "explanation": "Mảng int num[5]; có 5 phần tử (đủ sức chứa num[0..3] dùng trong vòng lặp) nên chương trình chạy hoàn toàn giống hệt và không lỗi. int *num[]; thiếu kích thước và sai kiểu con trỏ; int num[2]; gây tràn mảng khi truy cập num[2], num[3]."
      },
      {
        "num": 23,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Giá trị của c được in ra màn hình là bao nhiêu?",
        "code": "int main(void) {\n    unsigned char c = -1;\n    char d = 2, e;\n    printf(\"c = %d\", c);\n    e = (c < d) ? c : d;\n}",
        "image": "",
        "options": [
          "255",
          "-1",
          "32767",
          "65535"
        ],
        "answer": 0,
        "explanation": "Biến c có kiểu unsigned char (8 bit không dấu, miền 0..255). Khi gán -1, giá trị lưu trong c là 256 - 1 = 255 (0xFF). Khi in với %d, c được nâng kiểu sang int thành 255."
      },
      {
        "num": 24,
        "lo": "NNLT",
        "question": "Trong chương trình trên, giá trị của biến e là bao nhiêu?",
        "code": "int main(void) {\n    unsigned char c = -1;\n    char d = 2, e;\n    printf(\"c = %d\", c);\n    e = (c < d) ? c : d;\n}",
        "image": "",
        "options": [
          "-1",
          "1",
          "2",
          "255"
        ],
        "answer": 2,
        "explanation": "Khi so sánh c < d, cả hai được nâng kiểu sang int: c = 255, d = 2. Phép so sánh 255 < 2 là sai (false), nên toán tử ba ngôi chọn d = 2 gán cho e."
      },
      {
        "num": 25,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Sau khi thực hiện chương trình, giá trị của biến S là bao nhiêu?",
        "code": "int main(void) {\n    int S = 0;\n    for (int i = 2; i < 10; i++) {\n        S += i;\n        if (i % 3) continue;\n        i++;\n        S++;\n    }\n}",
        "image": "",
        "options": [
          "44",
          "36",
          "24",
          "Các câu trên đều sai"
        ],
        "answer": 1,
        "explanation": "Theo dõi từng vòng lặp:\n• i = 2: S = 2; 2 % 3 ≠ 0 → continue (cuối vòng i → 3)\n• i = 3: S = 5; 3 % 3 == 0 → i++ (4), S++ (6) (cuối vòng i → 5)\n• i = 5: S = 11; 5 % 3 ≠ 0 → continue (cuối vòng i → 6)\n• i = 6: S = 17; 6 % 3 == 0 → i++ (7), S++ (18) (cuối vòng i → 8)\n• i = 8: S = 26; 8 % 3 ≠ 0 → continue (cuối vòng i → 9)\n• i = 9: S = 35; 9 % 3 == 0 → i++ (10), S++ (36) (cuối vòng i → 11, dừng).\nVậy S = 36."
      },
      {
        "num": 26,
        "lo": "NNLT",
        "question": "Trong chương trình trên, nếu thay lệnh continue bằng break thì giá trị của biến S là bao nhiêu?",
        "code": "int main(void) {\n    int S = 0;\n    for (int i = 2; i < 10; i++) {\n        S += i;\n        if (i % 3) continue;\n        i++;\n        S++;\n    }\n}",
        "image": "",
        "options": [
          "3",
          "4",
          "10",
          "Các câu trên đều sai"
        ],
        "answer": 3,
        "explanation": "Ngay ở vòng đầu tiên i = 2: S += 2 làm S = 2; sau đó kiểm tra (2 % 3) bằng 2 (đúng) nên gặp lệnh break thoát khỏi vòng lặp ngay lập tức. Giá trị S = 2 không có trong các đáp án a, b, c nên chọn 'Các câu trên đều sai'."
      },
      {
        "num": 27,
        "lo": "NNLT",
        "question": "Trong chương trình trên, nếu bỏ câu lệnh \"continue;\" (xóa cả dấu chấm phẩy) thì giá trị của biến S là bao nhiêu?",
        "code": "int main(void) {\n    int S = 0;\n    for (int i = 2; i < 10; i++) {\n        S += i;\n        if (i % 3) continue;\n        i++;\n        S++;\n    }\n}",
        "image": "",
        "options": [
          "33",
          "24",
          "10",
          "Trình biên dịch báo lỗi"
        ],
        "answer": 0,
        "explanation": "Khi xóa 'continue;', câu lệnh 'i++;' trở thành thân của 'if (i % 3)', còn 'S++;' nằm ngoài if (luôn thực thi mỗi vòng):\n• i = 2: S = 2; 2 % 3 ≠ 0 → i++ (3); S++ (3); cuối vòng i → 4\n• i = 4: S = 7; 4 % 3 ≠ 0 → i++ (5); S++ (8); cuối vòng i → 6\n• i = 6: S = 14; 6 % 3 == 0 (không tăng i); S++ (15); cuối vòng i → 7\n• i = 7: S = 22; 7 % 3 ≠ 0 → i++ (8); S++ (23); cuối vòng i → 9\n• i = 9: S = 32; 9 % 3 == 0; S++ (33); cuối vòng i → 10 (dừng).\nVậy S = 33."
      },
      {
        "num": 28,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Chức năng của hàm func1 là gì?",
        "code": "int dem = 0, S = 0;\nint func1(int a) {\n    dem++;\n    if (a == 0) return 0;\n    else return (a + func1(a - 1));\n}\nint main(void) {\n    for (int i = 0; i < 3; i++)\n        S += func1(i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "Tính tổng các số tự nhiên từ 1 đến (a - 1).",
          "Tính tổng các số tự nhiên từ 1 đến a.",
          "Tính tổng của a và số liền trước nó.",
          "Tính tổng của a và số liền sau nó."
        ],
        "answer": 1,
        "explanation": "Hàm đệ quy func1(a) trả về 0 khi a == 0, và trả về a + func1(a - 1) khi a > 0, tức là tính tổng 1 + 2 + ... + a."
      },
      {
        "num": 29,
        "lo": "NNLT",
        "question": "Trong chương trình trên, nếu bỏ từ khóa else ở hàm func1 thì điều gì xảy ra?",
        "code": "int dem = 0, S = 0;\nint func1(int a) {\n    dem++;\n    if (a == 0) return 0;\n    else return (a + func1(a - 1));\n}\nint main(void) {\n    for (int i = 0; i < 3; i++)\n        S += func1(i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "Trình biên dịch luôn báo lỗi",
          "Trình biên dịch báo lỗi trong một số trường hợp",
          "Trình biên dịch không báo lỗi, nhưng ý nghĩa của hàm bị thay đổi",
          "Ý nghĩa của hàm không đổi"
        ],
        "answer": 3,
        "explanation": "Vì nhánh if (a == 0) đã kết thúc bằng lệnh return 0; (thoát ngay khỏi hàm), nên dòng return (a + func1(a - 1)); phía sau chỉ chạy khi a != 0 bất kể có từ khóa else hay không. Do đó ý nghĩa của hàm hoàn toàn không đổi."
      },
      {
        "num": 30,
        "lo": "NNLT",
        "question": "Trong chương trình trên, giá trị in ra màn hình là bao nhiêu?",
        "code": "int dem = 0, S = 0;\nint func1(int a) {\n    dem++;\n    if (a == 0) return 0;\n    else return (a + func1(a - 1));\n}\nint main(void) {\n    for (int i = 0; i < 3; i++)\n        S += func1(i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "3",
          "4",
          "6",
          "Các câu còn lại đều sai"
        ],
        "answer": 1,
        "explanation": "Vòng lặp chạy với i = 0, 1, 2:\n• func1(0) = 0\n• func1(1) = 1\n• func1(2) = 2 + 1 = 3\nTổng S = 0 + 1 + 3 = 4."
      },
      {
        "num": 31,
        "lo": "NNLT",
        "question": "Sau khi chạy chương trình trên, giá trị của biến dem là bao nhiêu?",
        "code": "int dem = 0, S = 0;\nint func1(int a) {\n    dem++;\n    if (a == 0) return 0;\n    else return (a + func1(a - 1));\n}\nint main(void) {\n    for (int i = 0; i < 3; i++)\n        S += func1(i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "3",
          "4",
          "6",
          "Các câu còn lại đều sai"
        ],
        "answer": 2,
        "explanation": "Biến toàn cục dem đếm tổng số lần hàm func1 được gọi (kể cả gọi đệ quy):\n• func1(0): gọi 1 lần (a = 0)\n• func1(1): gọi 2 lần (a = 1, 0)\n• func1(2): gọi 3 lần (a = 2, 1, 0)\nTổng dem = 1 + 2 + 3 = 6."
      },
      {
        "num": 32,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Kích thước của biến union u là bao nhiêu byte?",
        "code": "union {\n    int i;\n    char ch[2];\n} u;\nint main(void) {\n    u.i = 1025;\n    printf(\"%d %d\", u.ch[0], u.ch[1]);\n}",
        "image": "",
        "options": [
          "1",
          "2",
          "4",
          "Các câu trên đều sai"
        ],
        "answer": 2,
        "explanation": "Kích thước của một union bằng kích thước của thành phần lớn nhất: max(sizeof(int), sizeof(char[2])). Trên hệ thống 32-bit/64-bit hiện đại (chuẩn C99/C11 như GCC/MinGW/MSVC, tương thích với cú pháp for(int i = ...) trong đề), sizeof(int) = 4 byte nên sizeof(u) = max(4, 2) = 4 byte. (Lưu ý: file đáp án tham khảo cũ đánh dấu 2 byte theo chuẩn Turbo C 16-bit cổ điển nơi int chỉ có 2 byte)."
      },
      {
        "num": 33,
        "lo": "NNLT",
        "question": "Trong chương trình trên, tìm các giá trị được in ra màn hình:",
        "code": "union {\n    int i;\n    char ch[2];\n} u;\nint main(void) {\n    u.i = 1025;\n    printf(\"%d %d\", u.ch[0], u.ch[1]);\n}",
        "image": "",
        "options": [
          "10 25",
          "4 1",
          "1 4",
          "Các câu trên đều sai"
        ],
        "answer": 2,
        "explanation": "Số 1025 = 4 × 256 + 1 = 0x0401. Trên kiến trúc Little-Endian (x86/x64), byte thấp nhất nằm ở địa chỉ nhỏ nhất: u.ch[0] = 0x01 = 1 và byte kế tiếp u.ch[1] = 0x04 = 4. Do đó màn hình in ra '1 4'."
      },
      {
        "num": 34,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Trình biên dịch sẽ báo lỗi câu lệnh nào trong chương trình trên?",
        "code": "int main(void) {\n    int S = 0;\n    for (int i = 0; i < 10; i++) {\n        switch (i % 3) {\n            case 0: S += 3;\n            case 1: i++;\n                    break;\n            case 2: S += (S % 2) ? 1 : 2;\n            default: S--;\n        }\n    }\n    printf(\"%d \", i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "printf(\"%d\", S);",
          "case 0: S += 3;",
          "printf(\"%d \", i);",
          "case 2: S += (S % 2) ? 1 : 2;"
        ],
        "answer": 2,
        "explanation": "Biến i được khai báo ngay trong đầu vòng for (for (int i = 0; ...)) nên phạm vi tồn tại của i chỉ giới hạn bên trong vòng lặp for. Khi ra khỏi vòng for, câu lệnh printf(\"%d \", i); sử dụng biến i chưa được khai báo nên trình biên dịch báo lỗi."
      },
      {
        "num": 35,
        "lo": "NNLT",
        "question": "Sau khi bỏ câu lệnh bị lỗi ở câu 34 đi, chương trình sẽ in ra kết quả bao nhiêu?",
        "code": "int main(void) {\n    int S = 0;\n    for (int i = 0; i < 10; i++) {\n        switch (i % 3) {\n            case 0: S += 3;\n            case 1: i++;\n                    break;\n            case 2: S += (S % 2) ? 1 : 2;\n            default: S--;\n        }\n    }\n    printf(\"%d \", i);\n    printf(\"%d\", S);\n}",
        "image": "",
        "options": [
          "10 12",
          "10",
          "14",
          "Các câu trên đều sai"
        ],
        "answer": 2,
        "explanation": "Chú ý fall-through (thiếu break ở case 0 và case 2):\n• i = 0 (0%3=0): case 0 (S=3) → case 1 (i=1, break) → cuối vòng i = 2\n• i = 2 (2%3=2): case 2 (S lẻ nên S += 1 → 4) → default (S-- → 3) → cuối vòng i = 3\n• i = 3 (3%3=0): case 0 (S=6) → case 1 (i=4, break) → cuối vòng i = 5\n• i = 5 (5%3=2): case 2 (S chẵn nên S += 2 → 8) → default (S-- → 7) → cuối vòng i = 6\n• i = 6 (6%3=0): case 0 (S=10) → case 1 (i=7, break) → cuối vòng i = 8\n• i = 8 (8%3=2): case 2 (S chẵn nên S += 2 → 12) → default (S-- → 11) → cuối vòng i = 9\n• i = 9 (9%3=0): case 0 (S=14) → case 1 (i=10, break) → cuối vòng i = 11 (dừng).\nKết quả in ra S = 14."
      },
      {
        "num": 36,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Giá trị trong biến len là bao nhiêu?",
        "code": "char s[20] = \"HTMTC\";\nint main(void) {\n    int len = strlen(s);\n    int siz = sizeof(s);\n    for (int i = len; i; i--)\n        s[i + 1] = s[i];\n    puts(s);\n}",
        "image": "",
        "options": [
          "5",
          "6",
          "20",
          "Các câu trên đều sai."
        ],
        "answer": 0,
        "explanation": "Chuỗi \"HTMTC\" có 5 ký tự (không tính ký tự kết thúc '\\0'), nên strlen(s) trả về 5."
      },
      {
        "num": 37,
        "lo": "NNLT",
        "question": "Trong chương trình trên, giá trị trong biến siz là bao nhiêu?",
        "code": "char s[20] = \"HTMTC\";\nint main(void) {\n    int len = strlen(s);\n    int siz = sizeof(s);\n    for (int i = len; i; i--)\n        s[i + 1] = s[i];\n    puts(s);\n}",
        "image": "",
        "options": [
          "5",
          "6",
          "20",
          "Các câu trên đều sai."
        ],
        "answer": 2,
        "explanation": "Mảng s được khai báo char s[20]; nên toán tử sizeof(s) trả về toàn bộ kích thước cấp phát của mảng là 20 byte."
      },
      {
        "num": 38,
        "lo": "NNLT",
        "question": "Trong chương trình trên, chuỗi in ra màn hình là:",
        "code": "char s[20] = \"HTMTC\";\nint main(void) {\n    int len = strlen(s);\n    int siz = sizeof(s);\n    for (int i = len; i; i--)\n        s[i + 1] = s[i];\n    puts(s);\n}",
        "image": "",
        "options": [
          "HTMTC",
          "HTMTCC",
          "HHTMTC",
          "Các câu trên đều sai."
        ],
        "answer": 3,
        "explanation": "Theo dõi từng bước vòng lặp for (int i = 5; i; i--) s[i + 1] = s[i]; (lưu ý điều kiện dừng là i == 0 nên i chỉ chạy từ 5 xuống 1):\n• Ban đầu: s[0..5] = 'H', 'T', 'M', 'T', 'C', '\\0'\n• i = 5: s[6] = '\\0'; i = 4: s[5] = 'C'; i = 3: s[4] = 'T'; i = 2: s[3] = 'M'; i = 1: s[2] = 'T'\n• Dừng tại i = 0 (KHÔNG gán s[1] = s[0]).\nChuỗi kết quả thực tế là \"HTTMTC\" (không phải \"HHTMTC\" như tài liệu cũ ghi nhầm). Vì không có phương án \"HTTMTC\" nên đáp án đúng là 'Các câu trên đều sai.'."
      },
      {
        "num": 39,
        "lo": "NNLT",
        "question": "Cho chương trình sau. Chức năng của hàm func1 là:",
        "code": "int ar[9] = {3, 6, 7, 2, 5, 8, 4, 9, 1};\nvoid func1(int *a, int m, int n) {\n    int temp = a[m];\n    a[m] = a[n];\n    a[n] = temp;\n}\nint main(void) {\n    int i;\n    for (i = 1; i < 9; i++)\n        if (ar[i - 1] > ar[i]) func1(ar, i - 1, i);\n    for (i = 0; i < 9; i++)\n        printf(\"%d \", ar[i]);\n}",
        "image": "",
        "options": [
          "Đổi giá trị hai biến m và n.",
          "Tính tổng hai số a[m] và a[n], lưu vào biến a.",
          "Đổi giá trị hai ô nhớ a[m] và a[n].",
          "Tính tổng hai số a[m] và a[n], lưu vào biến temp."
        ],
        "answer": 2,
        "explanation": "Hàm func1 dùng biến tạm temp để hoán đổi giá trị giữa hai phần tử a[m] và a[n] trực tiếp trong mảng thông qua con trỏ int *a."
      },
      {
        "num": 40,
        "lo": "NNLT",
        "question": "Kết quả in ra màn hình của chương trình trên là:",
        "code": "int ar[9] = {3, 6, 7, 2, 5, 8, 4, 9, 1};\nvoid func1(int *a, int m, int n) {\n    int temp = a[m];\n    a[m] = a[n];\n    a[n] = temp;\n}\nint main(void) {\n    int i;\n    for (i = 1; i < 9; i++)\n        if (ar[i - 1] > ar[i]) func1(ar, i - 1, i);\n    for (i = 0; i < 9; i++)\n        printf(\"%d \", ar[i]);\n}",
        "image": "",
        "options": [
          "1 2 3 4 5 6 7 8 9",
          "3 6 7 2 5 8 4 1 9",
          "3 6 2 5 7 4 8 1 9",
          "Các câu còn lại đều sai"
        ],
        "answer": 2,
        "explanation": "Vòng lặp thực hiện 1 lượt nổi bọt (bubble pass) từ trái sang phải, hoán đổi ar[i-1] và ar[i] nếu ar[i-1] > ar[i]:\n• Ban đầu: 3 6 7 2 5 8 4 9 1\n• i=3 (7>2): 3 6 2 7 5 8 4 9 1\n• i=4 (7>5): 3 6 2 5 7 8 4 9 1\n• i=6 (8>4): 3 6 2 5 7 4 8 9 1\n• i=8 (9>1): 3 6 2 5 7 4 8 1 9\nKết quả in ra: '3 6 2 5 7 4 8 1 9'."
      }
    ],
    "essays": []
  },
  {
    "id": "exam132",
    "title": "Đề Cuối Kỳ HTMT & Ngôn Ngữ C (Đề 1133 / Exam 132)",
    "courseCode": "Hệ thống máy tính và Ngôn ngữ C",
    "year": "Đề 1133",
    "durationMinutes": 80,
    "description": "40 câu trắc nghiệm chuyên sâu: Biểu diễn số, Toán tử C, Con trỏ, Đệ quy và Hợp ngữ LC-3",
    "sourceFile": "Đề Thi Cuối Học Kỳ Hệ Thống Máy Tính Và Ngôn Ngữ C - Exam 132.pdf",
    "mcqs": [
      {
        "num": 1,
        "lo": "HTMT",
        "question": "Biểu diễn nhị phân của số 5.375 là:",
        "code": "",
        "image": "",
        "options": [
          "101.101110111",
          "101.011",
          "101011",
          "Các câu trên đều sai"
        ],
        "answer": 1,
        "explanation": "Phần nguyên: 5 = 4 + 1 = 101₂. Phần thập phân: 0.375 × 2 = 0.75 (0); 0.75 × 2 = 1.5 (1); 0.5 × 2 = 1.0 (1) → 0.011₂. Ghép lại được 101.011₂."
      },
      {
        "num": 2,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    int x = 10, y = 20;\n    if (!(!x) && x)\n        printf(\"x = %d\\n\", x);\n    else\n        printf(\"y = %d\\n\", y);\n    return 0;\n}",
        "image": "",
        "options": [
          "y = 20",
          "x = 0",
          "x = 10",
          "x = 1"
        ],
        "answer": 2,
        "explanation": "Với x = 10 (khác 0 → đúng): !x = 0, !(!x) = 1. Biểu thức (1 && 10) bằng 1 (đúng), nên thực hiện nhánh if và in ra 'x = 10'."
      },
      {
        "num": 3,
        "lo": "NNLT",
        "question": "Kết quả xuất ra màn hình là bao nhiêu khi đoạn code sau được thực thi?",
        "code": "int n = 92, m = 11, t = --n / m, u = m + n + t;\nprintf(\"%d\", u);",
        "image": "",
        "options": [
          "115",
          "113",
          "111",
          "110"
        ],
        "answer": 3,
        "explanation": "Các biến trong cùng lệnh khai báo được khởi tạo tuần tự từ trái sang phải: n = 92, m = 11. Tiếp theo --n giảm n xuống 91, t = 91 / 11 = 8 (chia nguyên). Cuối cùng u = m + n + t = 11 + 91 + 8 = 110."
      },
      {
        "num": 4,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là bao nhiêu?",
        "code": "int a = 5, b = 9, c;\nint m = a > b ? a++ : b++;\nint n = a < b ? --a : --b;\nc = --n + (++m);\nprintf(\"\\n%d\", c);",
        "image": "",
        "options": [
          "7",
          "11",
          "13",
          "14"
        ],
        "answer": 2,
        "explanation": "• Ban đầu a = 5, b = 9.\n• a > b (5 > 9) sai → chọn b++: m = 9, sau đó b tăng lên 10.\n• a < b (5 < 10) đúng → chọn --a: a giảm xuống 4, n = 4.\n• c = --n + (++m): n giảm từ 4 xuống 3, m tăng từ 9 lên 10 → c = 3 + 10 = 13."
      },
      {
        "num": 5,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là gì?",
        "code": "int i = 1;\nswitch (i) {\n    case 1: printf(\"\\t %d\", i); i += 3;\n    case 2: printf(\"\\t %d\", i); i += 4;\n}\nprintf(\"\\t %d\", i);",
        "image": "",
        "options": [
          "1 4 6",
          "1 4",
          "1 4 8",
          "1 2 6"
        ],
        "answer": 2,
        "explanation": "Do không có lệnh break trong switch nên chương trình thực hiện xuyên qua (fall-through): vào case 1 in 1 rồi tăng i thành 4; rơi xuống case 2 in 4 rồi tăng i thành 8; thoát switch in tiếp 8. Kết quả: '1 4 8'."
      },
      {
        "num": 6,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là gì?",
        "code": "int x = 8, y = 1;\nswitch (x--, y++) {\n    case 1: x *= 8;\n    case 2: y *= x /= 2;\n    case 3:\n    case 4: y--;\n    default: x += 5;\n}\nprintf(\"\\n%d %d\", x, y);",
        "image": "",
        "options": [
          "8 8",
          "12 3",
          "33 55",
          "41 25"
        ],
        "answer": 2,
        "explanation": "Biểu thức switch(x--, y++) dùng toán tử phẩy: x giảm từ 8 xuống 7; y++ trả về 1 cho switch rồi tăng y lên 2. Vào case 1 (không có break nên chạy hết tới default):\n• case 1: x = 7 * 8 = 56\n• case 2: x /= 2 → x = 28; y *= 28 → y = 2 * 28 = 56\n• case 4: y-- → y = 55\n• default: x += 5 → x = 28 + 5 = 33\nKết quả in ra: '33 55'."
      },
      {
        "num": 7,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là gì?",
        "code": "char a[10] = {'a','b','c','d','e','f','g','h','i','j'};\nchar i = 0, x = 0;\nwhile (a[i] & 3)\n    x += a[i++] % 2;\nprintf(\"\\n%d %d\", i, x);",
        "image": "",
        "options": [
          "3 2",
          "4 2",
          "5 2",
          "5 3"
        ],
        "answer": 0,
        "explanation": "Mã ASCII: 'a' = 97, 'b' = 98, 'c' = 99, 'd' = 100. Điều kiện (a[i] & 3) khác 0 khi a[i] không chia hết cho 4:\n• i = 0 ('a'=97): 97 & 3 = 1 ≠ 0 → x += 97 % 2 = 1 (x = 1), i = 1\n• i = 1 ('b'=98): 98 & 3 = 2 ≠ 0 → x += 98 % 2 = 0 (x = 1), i = 2\n• i = 2 ('c'=99): 99 & 3 = 3 ≠ 0 → x += 99 % 2 = 1 (x = 2), i = 3\n• i = 3 ('d'=100): 100 & 3 = 0 → dừng vòng lặp.\nIn ra: '3 2'."
      },
      {
        "num": 8,
        "lo": "NNLT",
        "question": "Nếu đoạn code sau được thực thi, có bao nhiêu chuỗi \"Hello\" được xuất ra màn hình?",
        "code": "for (int i = 1; i <= 5; i++)\n    for (int j = 1; j <= 5; j++)\n        if ((i + j) % 3 == 0)\n            printf(\"Hello\\n\");",
        "image": "",
        "options": [
          "10",
          "9",
          "8",
          "7"
        ],
        "answer": 1,
        "explanation": "Liệt kê các cặp (i, j) với 1 ≤ i, j ≤ 5 sao cho (i + j) chia hết cho 3:\n• i + j = 3: (1,2), (2,1) → 2 cặp\n• i + j = 6: (1,5), (2,4), (3,3), (4,2), (5,1) → 5 cặp\n• i + j = 9: (4,5), (5,4) → 2 cặp\nTổng cộng: 2 + 5 + 2 = 9 lần in \"Hello\"."
      },
      {
        "num": 9,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả của n là gì?",
        "code": "double x = 12.3;\nint n = x % 3;",
        "image": "",
        "options": [
          "0",
          "4",
          "Không xác định",
          "Báo lỗi"
        ],
        "answer": 3,
        "explanation": "Toán tử chia lấy dư (%) trong C chỉ áp dụng được cho hai toán hạng kiểu số nguyên. Vì x có kiểu double nên phép x % 3 gây lỗi biên dịch."
      },
      {
        "num": 10,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả của biến S là bao nhiêu?",
        "code": "int i = 1, S = 1;\nwhile (i <= 20) {\n    S += 2 * i + 2;\n    i += 4;\n}",
        "image": "",
        "options": [
          "102",
          "101",
          "100",
          "99"
        ],
        "answer": 1,
        "explanation": "Vòng lặp chạy với i = 1, 5, 9, 13, 17 (lần sau i = 21 > 20 dừng):\n• i = 1: S = 1 + 4 = 5\n• i = 5: S = 5 + 12 = 17\n• i = 9: S = 17 + 20 = 37\n• i = 13: S = 37 + 28 = 65\n• i = 17: S = 65 + 36 = 101."
      },
      {
        "num": 11,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    int x = 3;\n    float y = 3.0;\n    if (x == y)\n        printf(\"x and y are equal\");\n    else\n        printf(\"x and y are not equal\");\n    return 0;\n}",
        "image": "",
        "options": [
          "x and y are equal",
          "x and y are not equal",
          "Không xác định được.",
          "Không xuất ra màn hình"
        ],
        "answer": 0,
        "explanation": "Khi so sánh int x với float y, C tự động chuyển đổi x sang float (3.0f). Vì 3.0f == 3.0f là đúng nên chương trình in ra 'x and y are equal'."
      },
      {
        "num": 12,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là gì?",
        "code": "#include <stdio.h>\nint main() {\n    int a = 10, b;\n    a >= 5 ? b = 100 : b = 200;\n    printf(\"%d\\n\", b);\n    return 0;\n}",
        "image": "",
        "options": [
          "200",
          "Báo lỗi: L value required for b",
          "100",
          "Giá trị rác"
        ],
        "answer": 1,
        "explanation": "Trong ngôn ngữ C (khác C++), toán tử ba ngôi (?:) có độ ưu tiên cao hơn toán tử gán (=), nên dòng lệnh được phân tích thành: (a >= 5 ? (b = 100) : b) = 200;. Kết quả của toán tử ?: trong C là một rvalue (không phải lvalue) nên không thể gán '= 200', trình biên dịch C báo lỗi 'L value required'. (Muốn đúng phải viết b = (a >= 5) ? 100 : 200; hoặc bọc ngoặc nhánh sau)."
      },
      {
        "num": 13,
        "lo": "NNLT",
        "question": "Cho định nghĩa hàm func1 như sau. Kết quả trả về khi gọi char a = func1('C'); là bao nhiêu?",
        "code": "char func1(char a) {\n    char b, s;\n    for (b = 1, s = 0; b; b <<= 1)\n        if (a & b)\n            s++;\n    return s;\n}",
        "image": "",
        "options": [
          "1",
          "2",
          "3",
          "4"
        ],
        "answer": 2,
        "explanation": "Hàm func1(a) dùng mặt nạ b dịch trái từng bit qua 8 bit của kiểu char để đếm số lượng bit 1 trong a. Ký tự 'C' có mã ASCII = 67 = 64 + 2 + 1 = 0100 0011₂, có đúng 3 bit bằng 1. Vậy func1('C') = 3."
      },
      {
        "num": 14,
        "lo": "NNLT",
        "question": "Với định nghĩa hàm func1 như trên, kết quả trả về khi gọi int b = func1(func1('0')); là bao nhiêu?",
        "code": "char func1(char a) {\n    char b, s;\n    for (b = 1, s = 0; b; b <<= 1)\n        if (a & b)\n            s++;\n    return s;\n}",
        "image": "",
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 1,
        "explanation": "Ký tự '0' có mã ASCII = 48 = 32 + 16 = 0011 0000₂ → có 2 bit 1 nên func1('0') = 2. Tiếp theo, số 2 = 0000 0010₂ → có 1 bit 1 nên func1(2) = 1."
      },
      {
        "num": 15,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau và các phát biểu:\n1. Hàm printf() được thực hiện 10 lần.\n2. Chương trình sẽ xuất ra màn hình x = 10 y = 10.\n3. Dấu \";\" sau lệnh if (x != y) sẽ không báo lỗi.\n4. Chương trình không xuất ra gì cả.\nPhát biểu nào đúng với đoạn chương trình trên?",
        "code": "int main() {\n    int x = 10, y = 100 % 90, i;\n    for (i = 1; i < 10; i++)\n        if (x != y);\n    printf(\"x = %d y = %d\\n\", x, y);\n    return 0;\n}",
        "image": "",
        "options": [
          "Phát biểu 1",
          "Phát biểu 2, 3",
          "Phát biểu 3, 4",
          "Phát biểu 4"
        ],
        "answer": 1,
        "explanation": "Ta có y = 100 % 90 = 10. Dấu ';' ngay sau if (x != y); là câu lệnh rỗng hoàn toàn hợp lệ (phát biểu 3 đúng). Vòng for chỉ bao gồm lệnh if này, nên lệnh printf phía sau nằm ngoài vòng lặp và chạy đúng 1 lần, in ra 'x = 10 y = 10' (phát biểu 2 đúng, phát biểu 1 và 4 sai)."
      },
      {
        "num": 16,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình sau khi chạy đoạn chương trình trên là:",
        "code": "void func2() {\n    static int x = 9;\n    x += 10;\n    printf(\"\\t %d\", x);\n}\nvoid main() {\n    int x = 1;\n    func2();\n    printf(\"\\t %d\", x);\n    func2();\n    getch();\n}",
        "image": "",
        "options": [
          "19 1 19",
          "19 19 19",
          "11 1 11",
          "19 1 29"
        ],
        "answer": 3,
        "explanation": "Biến static int x = 9 trong func2() giữ nguyên giá trị giữa các lần gọi và độc lập với biến cục bộ x = 1 trong main():\n• Gọi func2() lần 1: x thành 19 → in 19\n• printf trong main(): in biến x cục bộ = 1\n• Gọi func2() lần 2: x từ 19 cộng 10 thành 29 → in 29\nKết quả: '19 1 29'."
      },
      {
        "num": 17,
        "lo": "NNLT",
        "question": "Nếu đoạn code sau được thực thi (trên trình biên dịch C 16-bit cổ điển như Turbo C), kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    unsigned int i = 65536;\n    while (i != 0)\n        printf(\"%d\", ++i);\n    printf(\"\\n\");\n    return 0;\n}",
        "image": "",
        "options": [
          "Vòng lặp không xác định.",
          "0 1 2 ... 65535",
          "0 1 2 ... 32767 -32766 -32765 ... -1 0",
          "Không xuất ra màn hình"
        ],
        "answer": 3,
        "explanation": "Trên trình biên dịch 16-bit (như Turbo C mà bộ đề này biên soạn theo), unsigned int chiếm 2 byte (miền 0..65535). Gán 65536 làm giá trị tràn modulo 65536 về 0, khiến điều kiện while (i != 0) sai ngay từ đầu nên không in số nào ra màn hình. (Lưu ý: ngay cả trên hệ 32-bit, unsigned int cũng quay vòng hữu hạn về 0 sau 2³² - 65536 bước, không phải vòng lặp vô hạn)."
      },
      {
        "num": 18,
        "lo": "NNLT",
        "question": "Cho biết ý nghĩa của đoạn chương trình sau:",
        "code": "long fun(int num) {\n    int i;\n    long f = 1;\n    for (i = 1; i <= num; i++)\n        f = f * i;\n    return f;\n}",
        "image": "",
        "options": [
          "Hàm dùng để tăng giá trị từ 1 đến num.",
          "Hàm dùng để tính căn bậc 2 của một số nguyên.",
          "Hàm dùng để tính giai thừa của một số nguyên.",
          "Các đáp án trên đều sai."
        ],
        "answer": 2,
        "explanation": "Biến f khởi tạo bằng 1 rồi nhân dồn với i chạy từ 1 đến num, tính tích 1 × 2 × ... × num = num! (giai thừa của một số nguyên không âm)."
      },
      {
        "num": 19,
        "lo": "NNLT",
        "question": "Theo quy định của ngôn ngữ C, ký hiệu nào sau đây được phép dùng để đặt tên cho các danh hiệu không chuẩn (identifier)?",
        "code": "",
        "image": "",
        "options": [
          "*",
          "_",
          "|",
          "-"
        ],
        "answer": 1,
        "explanation": "Tên định danh (biến, hàm, ...) trong C chỉ được chứa chữ cái (a–z, A–Z), chữ số (0–9) và dấu gạch dưới (_). Các ký hiệu *, |, - đều là toán tử nên không được dùng."
      },
      {
        "num": 20,
        "lo": "HTMT",
        "question": "Cho biết tầm giá trị của kiểu dữ liệu long double (chuẩn 10 byte / 80-bit extended precision):",
        "code": "",
        "image": "",
        "options": [
          "3.4E-4932 to 1.1E+4932",
          "3.4E-4932 to 3.4E+4932",
          "1.1E-4932 to 1.1E+4932",
          "1.7E-4932 to 1.7E+4932"
        ],
        "answer": 0,
        "explanation": "Kiểu long double 80-bit (15 bit mũ với độ lệch 16383) có giá trị dương chuẩn hóa nhỏ nhất ≈ 2⁻¹⁶³⁸² ≈ 3.4 × 10⁻⁴⁹³² và lớn nhất ≈ 2¹⁶³⁸⁴ ≈ 1.1 × 10⁺⁴⁹³² (tức 3.4E-4932 đến 1.1E+4932)."
      },
      {
        "num": 21,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    int i = -3, j = 2, k = 0, m;\n    m = ++i && ++j || ++k;\n    printf(\"%d, %d, %d, %d\\n\", i, j, k, m);\n    return 0;\n}",
        "image": "",
        "options": [
          "1, 2, 0, 1",
          "-3, 2, 0, 1",
          "-2, 3, 0, 1",
          "2, 3, 1, 1"
        ],
        "answer": 2,
        "explanation": "&& có độ ưu tiên cao hơn || nên biểu thức là (++i && ++j) || ++k:\n• ++i làm i = -2 (khác 0 → đúng)\n• ++j làm j = 3 (khác 0 → đúng)\n• Vế trái (++i && ++j) = 1 (đúng) → ngắn mạch toán tử || nên ++k KHÔNG chạy, k vẫn là 0, và m = 1.\nIn ra: '-2, 3, 0, 1'."
      },
      {
        "num": 22,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình như sau. Khi biên dịch, hãy cho biết kết quả nào đúng:",
        "code": "#include <stdio.h>\nint main() {\n    int *x;\n    *x = 100;\n    return 0;\n}",
        "image": "",
        "options": [
          "Báo lỗi: invalid assignment for x",
          "Báo lỗi: suspicious pointer conversion",
          "Không báo lỗi.",
          "Các câu trên đều sai."
        ],
        "answer": 2,
        "explanation": "Về mặt cú pháp và kiểu dữ liệu, x là con trỏ int* nên *x có kiểu int, phép gán *x = 100 hợp lệ khi biên dịch nên trình biên dịch KHÔNG báo lỗi (chỉ có thể cảnh báo). Tuy nhiên khi chạy thực tế sẽ gây lỗi truy cập vùng nhớ (Undefined Behavior / Segmentation Fault) vì x chưa được khởi tạo địa chỉ hợp lệ."
      },
      {
        "num": 23,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là:",
        "code": "int a = 3;\ndouble c = 7.5;\na *= float(c += a);\nprintf(\"\\n%d %5.3lf\", a, c);",
        "image": "",
        "options": [
          "31 10.500",
          "57 11.500",
          "87 12.500",
          "93 13.500"
        ],
        "answer": 0,
        "explanation": "Trước hết c += a làm c = 7.5 + 3 = 10.5. Sau đó a *= 10.5f tính 3 × 10.5 = 31.5 rồi ép về kiểu int của a bị cắt phần thập phân còn 31. Lệnh printf in a = 31 và c với 3 chữ số thập phân là 10.500. (Lưu ý cú pháp ép kiểu float(...) thuộc C++, trong C chuẩn viết (float)(c += a))."
      },
      {
        "num": 24,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    char c = 48;\n    int i, mask = 01;\n    for (i = 1; i <= 5; i++) {\n        printf(\"%c\", c | mask);\n        mask = mask << 1;\n    }\n    return 0;\n}",
        "image": "",
        "options": [
          "12400",
          "12480",
          "12500",
          "12556"
        ],
        "answer": 1,
        "explanation": "c = 48 = 0011 0000₂ (mã ASCII của '0'). Lần lượt tính c | mask:\n• i = 1 (mask = 1): 48 | 1 = 49 → '1'\n• i = 2 (mask = 2): 48 | 2 = 50 → '2'\n• i = 3 (mask = 4): 48 | 4 = 52 → '4'\n• i = 4 (mask = 8): 48 | 8 = 56 → '8'\n• i = 5 (mask = 16 = 0001 0000₂): 48 | 16 = 48 → '0' (vì bit 4 của 48 đã là 1).\nChuỗi in ra là '12480'."
      },
      {
        "num": 25,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả của đoạn chương trình này là:",
        "code": "int main() {\n    int P = 10;\n    switch (P) {\n        case 10:\n            printf(\"Case 1\");\n        case 20:\n            printf(\"Case 2\");\n            break;\n        case P:\n            printf(\"Case 2\");\n            break;\n    }\n    return 0;\n}",
        "image": "",
        "options": [
          "Báo lỗi: Thiếu trường hợp default.",
          "Báo lỗi: Thiếu biểu thức hằng ở dòng case P.",
          "Báo lỗi: Thiếu lệnh break trong trường hợp đầu.",
          "Xuất ra màn hình \"Case 1 Case 2\""
        ],
        "answer": 1,
        "explanation": "Trong câu lệnh switch của C, giá trị sau mỗi nhãn case bắt buộc phải là biểu thức hằng số nguyên (integer constant expression). Vì P là biến nên dòng 'case P:' gây lỗi biên dịch."
      },
      {
        "num": 26,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là bao nhiêu?",
        "code": "int i, s;\nint a[10] = {5, 32, 16, 45, 36, 29, 57, 48, 81, 93};\nfor (i = 0, s = 0; i < 10; i++) {\n    if (a[i] % 3 == 0)\n        continue;\n    s += a[i] % 2;\n}\nprintf(\"\\n%d\", s);",
        "image": "",
        "options": [
          "0",
          "1",
          "2",
          "3"
        ],
        "answer": 2,
        "explanation": "Các phần tử chia hết cho 3 bị bỏ qua: 45, 36, 57, 48, 81, 93. Còn lại 4 phần tử: 5, 32, 16, 29. Cộng a[i] % 2 (đếm số lẻ trong 4 số này): 5 (1) + 32 (0) + 16 (0) + 29 (1) = 2."
      },
      {
        "num": 27,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    char str[] = \"C-program\";\n    int a = 5;\n    printf(a > 10 ? \"Ps\\n\" : \"%s\\n\", str);\n    return 0;\n}",
        "image": "",
        "options": [
          "C-program",
          "Ps",
          "Báo lỗi",
          "Các câu trên đều sai."
        ],
        "answer": 0,
        "explanation": "Điều kiện a > 10 (5 > 10) là sai nên toán tử ba ngôi trả về chuỗi định dạng \"%s\\n\". Câu lệnh trở thành printf(\"%s\\n\", str); và in ra 'C-program'."
      },
      {
        "num": 28,
        "lo": "NNLT",
        "question": "Thư viện hàm nào sau đây chứa các lệnh malloc() và calloc()?",
        "code": "",
        "image": "",
        "options": [
          "stdio.h",
          "string.h",
          "stdlib.h",
          "conio.h"
        ],
        "answer": 2,
        "explanation": "Các hàm cấp phát và giải phóng bộ nhớ động (malloc, calloc, realloc, free) được khai báo trong thư viện chuẩn stdlib.h."
      },
      {
        "num": 29,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình là:",
        "code": "#include <stdio.h>\nint main() {\n    char str1[] = \"Hello\";\n    char str2[] = \"Hello\";\n    if (str1 == str2)\n        printf(\"Equal\\n\");\n    else\n        printf(\"Unequal\\n\");\n    return 0;\n}",
        "image": "",
        "options": [
          "Equal",
          "Unequal",
          "Báo lỗi",
          "Các câu trên đều sai"
        ],
        "answer": 1,
        "explanation": "str1 và str2 là hai mảng độc lập nằm tại hai địa chỉ bộ nhớ khác nhau. Biểu thức str1 == str2 so sánh địa chỉ đầu mảng (không so sánh nội dung chuỗi – muốn so sánh nội dung phải dùng strcmp). Vì hai địa chỉ khác nhau nên điều kiện sai, in ra 'Unequal'."
      },
      {
        "num": 30,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả in ra trên màn hình (theo kiến trúc x86 / Turbo C) là:",
        "code": "int main() {\n    printf(\"%d %d\\n\", 32 << 1, 32 << 0);\n    printf(\"%d %d\\n\", 32 << -1, 32 << -0);\n    printf(\"%d %d\\n\", 32 >> 1, 32 >> 0);\n    printf(\"%d %d\\n\", 32 >> -1, 32 >> -0);\n    return 0;\n}",
        "image": "",
        "options": [
          "Giá trị rác.",
          "64 32 | 0 32 | 16 32 | 0 32 (mỗi cặp một dòng)",
          "Tất cả bằng 0.",
          "8 0 | 0 0 | 32 0 | 0 16 (mỗi cặp một dòng)"
        ],
        "answer": 1,
        "explanation": "• Dòng 1: 32 << 1 = 64; 32 << 0 = 32.\n• Dòng 2: -0 bằng 0 nên 32 << -0 = 32. Với 32 << -1, trên CPU x86 số bit dịch được lấy theo 5 bit thấp (-1 & 31 = 31) nên 32 << 31 = 0 (trên Turbo C 16-bit cũng ra 0).\n• Dòng 3: 32 >> 1 = 16; 32 >> 0 = 32.\n• Dòng 4: 32 >> -1 tương ứng 32 >> 31 = 0; 32 >> -0 = 32.\n(Lưu ý: theo chuẩn ISO C, dịch bit với số lượng âm là Undefined Behavior, không nên viết trong thực tế)."
      },
      {
        "num": 31,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là bao nhiêu?",
        "code": "#include <stdio.h>\nint main() {\n    unsigned char i = 0x80;\n    printf(\"%d\\n\", i << 1);\n    return 0;\n}",
        "image": "",
        "options": [
          "0",
          "256",
          "100",
          "80"
        ],
        "answer": 1,
        "explanation": "i = 0x80 = 128. Trước khi thực hiện phép dịch trái (<<), biến unsigned char i được tự động nâng kiểu (integer promotion) lên kiểu int mang giá trị 128. Do đó i << 1 = 128 × 2 = 256 (không bị tràn 8 bit)."
      },
      {
        "num": 32,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "int addmult(int ii, int jj) {\n    int kk, ll;\n    kk = ii + jj;\n    ll = ii * jj;\n    return (kk, ll);\n}\nint main() {\n    int i = 3, j = 4, k, l;\n    k = addmult(i, j);\n    l = addmult(i, j);\n    printf(\"%d, %d\\n\", k, l);\n    return 0;\n}",
        "image": "",
        "options": [
          "12, 12",
          "7, 7",
          "7, 12",
          "12, 7"
        ],
        "answer": 0,
        "explanation": "Câu lệnh return (kk, ll); sử dụng toán tử dấu phẩy (,) nên chỉ trả về giá trị biểu thức cuối cùng là ll = ii * jj = 3 × 4 = 12. Cả hai lần gọi đều gán 12 cho k và l, in ra '12, 12'."
      },
      {
        "num": 33,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "int main() {\n    int i, a[] = {2, 4, 6, 8, 10};\n    change(a, 5);\n    for (i = 0; i <= 4; i++)\n        printf(\"%d, \", a[i]);\n    return 0;\n}\nvoid change(int *b, int n) {\n    int i;\n    for (i = 0; i < n; i++)\n        *(b + 1) = *(b + i) + 5;\n}",
        "image": "",
        "options": [
          "7, 9, 11, 13, 15",
          "2, 15, 6, 8, 10",
          "2, 4, 6, 8, 10",
          "3, 1, -1, -3, -5"
        ],
        "answer": 1,
        "explanation": "Chú ý vế trái là *(b + 1) (tức phần tử a[1], KHÔNG phải *(b + i)!). Vòng lặp chỉ ghi đè liên tục vào a[1]: lần cuối cùng (i = 4) thực hiện a[1] = a[4] + 5 = 10 + 5 = 15. Các phần tử khác giữ nguyên, nên mảng thành '2, 15, 6, 8, 10'."
      },
      {
        "num": 34,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\n#include <string.h>\nint main() {\n    printf(\"%c\\n\", \"abcdefgh\"[4]);\n    return 0;\n}",
        "image": "",
        "options": [
          "Báo lỗi",
          "d",
          "e",
          "abcde"
        ],
        "answer": 2,
        "explanation": "Chuỗi hằng \"abcdefgh\" hoạt động như một mảng ký tự (chỉ số bắt đầu từ 0): [0]='a', [1]='b', [2]='c', [3]='d', [4]='e'. Do đó \"abcdefgh\"[4] hoàn toàn hợp lệ và in ra ký tự 'e'."
      },
      {
        "num": 35,
        "lo": "NNLT",
        "question": "Cho đoạn chương trình sau. Kết quả xuất ra màn hình là:",
        "code": "#include <stdio.h>\nint reverse(int);\nint main() {\n    int no = 5;\n    reverse(no);\n    return 0;\n}\nint reverse(int no) {\n    if (no == 0)\n        return 0;\n    else\n        printf(\"%d,\", no);\n    reverse(no--);\n}",
        "image": "",
        "options": [
          "5, 4, 3, 2, 1",
          "1, 2, 3, 4, 5",
          "5, 4, 3, 2, 1, 0",
          "Vòng lặp không xác định."
        ],
        "answer": 3,
        "explanation": "Lời gọi đệ quy reverse(no--) dùng toán tử giảm hậu tố (post-decrement), nên giá trị truyền vào lời gọi tiếp theo vẫn là giá trị cũ no = 5 (không hề giảm xuống 4). Hàm gọi reverse(5) liên tục vô hạn (gây đệ quy vô hạn / tràn stack)."
      },
      {
        "num": 36,
        "lo": "LC-3",
        "question": "Cho đoạn chương trình hợp ngữ LC-3 sau. Lệnh LEA R0, TB được dịch ra ngôn ngữ máy và nạp vào ô nhớ có địa chỉ là:",
        "code": "      .ORIG x3000\n      LEA   R0, TB\n      PUTS\n      AND   R1, R1, #0\n      AND   R2, R2, #0\n      AND   R3, R3, #0\n      LD    R1, NUM\n      LD    R3, ASCII\n      NOT   R3, R3\n      ADD   R3, R3, #1\nLAP   GETC\n      ADD   R4, R0, R3\n      BRz   KET\n      AND   R4, R0, R1\n      BRnp  LAP\n      OUT\n      ADD   R2, R2, #1\n      BRnzp LAP\nKET   STI   R2, DC\n      HALT\nNUM   .FILL #1\nASCII .FILL #10\nDC    .FILL x3100\nTB    .STRINGZ \"DE THI CUOI KY\"\n      .END",
        "image": "",
        "options": [
          "x3000",
          "x3001",
          "x3002",
          "x2FFF"
        ],
        "answer": 0,
        "explanation": "Chỉ thị giả .ORIG x3000 quy định địa chỉ nạp lệnh đầu tiên của chương trình là x3000. Lệnh đầu tiên là LEA R0, TB nên nó nằm tại ô nhớ x3000."
      },
      {
        "num": 37,
        "lo": "LC-3",
        "question": "Trong chương trình hợp ngữ LC-3 trên, lệnh LD R1, NUM được dịch ra ngôn ngữ máy (dạng nhị phân) là:",
        "code": "      .ORIG x3000\n      LEA   R0, TB\n      PUTS\n      AND   R1, R1, #0\n      AND   R2, R2, #0\n      AND   R3, R3, #0\n      LD    R1, NUM\n      LD    R3, ASCII\n      NOT   R3, R3\n      ADD   R3, R3, #1\nLAP   GETC\n      ADD   R4, R0, R3\n      BRz   KET\n      AND   R4, R0, R1\n      BRnp  LAP\n      OUT\n      ADD   R2, R2, #1\n      BRnzp LAP\nKET   STI   R2, DC\n      HALT\nNUM   .FILL #1\nASCII .FILL #10\nDC    .FILL x3100\nTB    .STRINGZ \"DE THI CUOI KY\"\n      .END",
        "image": "",
        "options": [
          "0010101000001101",
          "0010101001001101",
          "0010001000001101",
          "0010101001001100"
        ],
        "answer": 2,
        "explanation": "Xác định địa chỉ từng lệnh:\n• x3000: LEA R0, TB | x3001: PUTS | x3002..x3004: 3 lệnh AND\n• x3005: LD R1, NUM (PC khi thực thi = x3006)\n• x3006: LD R3, ASCII | x3007: NOT | x3008: ADD\n• x3009: LAP GETC | x300A: ADD | x300B: BRz | x300C: AND | x300D: BRnp | x300E: OUT | x300F: ADD | x3010: BRnzp\n• x3011: KET STI R2, DC | x3012: HALT\n• x3013: NUM .FILL #1\nPCoffset9 = x3013 - x3006 = 13 = 000001101₂. Opcode LD = 0010, DR = R1 = 001 → 0010 001 000001101 = 0010001000001101."
      },
      {
        "num": 38,
        "lo": "LC-3",
        "question": "Trong chương trình hợp ngữ LC-3 trên, lệnh BRnp LAP được dịch ra ngôn ngữ máy (dạng nhị phân) là:",
        "code": "      .ORIG x3000\n      LEA   R0, TB\n      PUTS\n      AND   R1, R1, #0\n      AND   R2, R2, #0\n      AND   R3, R3, #0\n      LD    R1, NUM\n      LD    R3, ASCII\n      NOT   R3, R3\n      ADD   R3, R3, #1\nLAP   GETC\n      ADD   R4, R0, R3\n      BRz   KET\n      AND   R4, R0, R1\n      BRnp  LAP\n      OUT\n      ADD   R2, R2, #1\n      BRnzp LAP\nKET   STI   R2, DC\n      HALT\nNUM   .FILL #1\nASCII .FILL #10\nDC    .FILL x3100\nTB    .STRINGZ \"DE THI CUOI KY\"\n      .END",
        "image": "",
        "options": [
          "0000010111111011",
          "0000101111111011",
          "0000011000000101",
          "0000010000000101"
        ],
        "answer": 1,
        "explanation": "Lệnh BRnp LAP nằm tại x300D (PC khi thực thi = x300E). Nhãn LAP nằm tại x3009. Do đó PCoffset9 = x3009 - x300E = -5.\nBiểu diễn -5 dạng bù 2 9-bit: +5 = 000000101 → đảo bit 111111010 → +1 = 111111011.\nOpcode BR = 0000, cờ điều kiện np (n=1, z=0, p=1) = 101 → 0000 101 111111011 = 0000101111111011."
      },
      {
        "num": 39,
        "lo": "LC-3",
        "question": "Trong chương trình hợp ngữ LC-3 trên, lệnh KET STI R2, DC được dịch ra ngôn ngữ máy (dạng nhị phân) là:",
        "code": "      .ORIG x3000\n      LEA   R0, TB\n      PUTS\n      AND   R1, R1, #0\n      AND   R2, R2, #0\n      AND   R3, R3, #0\n      LD    R1, NUM\n      LD    R3, ASCII\n      NOT   R3, R3\n      ADD   R3, R3, #1\nLAP   GETC\n      ADD   R4, R0, R3\n      BRz   KET\n      AND   R4, R0, R1\n      BRnp  LAP\n      OUT\n      ADD   R2, R2, #1\n      BRnzp LAP\nKET   STI   R2, DC\n      HALT\nNUM   .FILL #1\nASCII .FILL #10\nDC    .FILL x3100\nTB    .STRINGZ \"DE THI CUOI KY\"\n      .END",
        "image": "",
        "options": [
          "1011010000000011",
          "1011010000001011",
          "1011010001001011",
          "1011010100001011"
        ],
        "answer": 0,
        "explanation": "Lệnh STI R2, DC nằm tại x3011 (PC khi thực thi = x3012). Nhãn DC nằm tại x3015 (sau HALT x3012, NUM x3013, ASCII x3014).\nPCoffset9 = x3015 - x3012 = 3 = 000000011₂.\nOpcode STI = 1011, SR = R2 = 010 → 1011 010 000000011 = 1011010000000011."
      },
      {
        "num": 40,
        "lo": "LC-3",
        "question": "Khi chạy chương trình LC-3 trên bằng LC-3 Simulator, nếu người dùng ấn liên tục 9 phím a, b, c, d, e, f, g, h và Enter, kết quả lưu vào ô nhớ có địa chỉ x3100 là bao nhiêu?",
        "code": "      .ORIG x3000\n      LEA   R0, TB\n      PUTS\n      AND   R1, R1, #0\n      AND   R2, R2, #0\n      AND   R3, R3, #0\n      LD    R1, NUM\n      LD    R3, ASCII\n      NOT   R3, R3\n      ADD   R3, R3, #1\nLAP   GETC\n      ADD   R4, R0, R3\n      BRz   KET\n      AND   R4, R0, R1\n      BRnp  LAP\n      OUT\n      ADD   R2, R2, #1\n      BRnzp LAP\nKET   STI   R2, DC\n      HALT\nNUM   .FILL #1\nASCII .FILL #10\nDC    .FILL x3100\nTB    .STRINGZ \"DE THI CUOI KY\"\n      .END",
        "image": "",
        "options": [
          "2",
          "4",
          "6",
          "8"
        ],
        "answer": 1,
        "explanation": "Phân tích thuật toán:\n• R1 = 1, R2 = 0 (biến đếm), R3 = -10 (âm mã ASCII của phím Enter/LF).\n• Vòng LAP đọc từng ký tự R0: nếu R0 == 10 (Enter) thì nhảy tới KET. Nếu (R0 & 1) != 0 (tức mã ASCII lẻ) thì quay lại LAP bỏ qua; ngược lại (mã ASCII chẵn) thì in ký tự và tăng R2 thêm 1.\n• Trong 8 ký tự 'a'..'h' (mã ASCII 97..104), có 4 ký tự mã chẵn là 'b'(98), 'd'(100), 'f'(102), 'h'(104). Khi ấn Enter, lệnh STI R2, DC lưu R2 = 4 vào ô nhớ x3100."
      }
    ],
    "essays": []
  }
];
