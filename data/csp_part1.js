window.CSP_PART1 = [
  {
    "id": 1,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Toán tử nào được dùng để lấy địa chỉ của một biến?",
    "code": "",
    "options": [
      "*",
      "&",
      "->",
      "%"
    ],
    "answer": 1,
    "explanation": "Toán tử & (address-of) trả về địa chỉ bộ nhớ của một biến. Toán tử * dùng để giải tham chiếu, -> dùng để truy cập thành viên struct qua con trỏ, còn % là phép chia lấy dư."
  },
  {
    "id": 2,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Khai báo nào sau đây khai báo p là một con trỏ trỏ tới kiểu double?",
    "code": "",
    "options": [
      "double p;",
      "double &p;",
      "double *p;",
      "*double p;"
    ],
    "answer": 2,
    "explanation": "Trong C, cú pháp khai báo con trỏ là kiểu_dữ_liệu *tên_biến;. Do đó double *p; khai báo p là con trỏ trỏ tới dữ liệu kiểu double."
  },
  {
    "id": 3,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Con trỏ treo (dangling pointer) là gì?",
    "code": "",
    "options": [
      "Một con trỏ đã được khởi tạo bằng NULL",
      "Một con trỏ vẫn giữ địa chỉ của vùng nhớ đã được giải phóng",
      "Một con trỏ trỏ tới một con trỏ khác",
      "Một con trỏ trỏ tới một hằng số"
    ],
    "answer": 1,
    "explanation": "Con trỏ treo (dangling pointer) là con trỏ vẫn giữ địa chỉ của một vùng nhớ đã bị giải phóng (ví dụ sau khi gọi free()) hoặc biến cục bộ đã hết phạm vi tồn tại."
  },
  {
    "id": 4,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
    "code": "int a = 5;\nint *p = &a;\n*p = *p * 3;\nprintf(\"%d\", a);",
    "options": [
      "5",
      "8",
      "15",
      "Địa chỉ của a"
    ],
    "answer": 2,
    "explanation": "Con trỏ p trỏ tới biến a, nên *p chính là a. Lệnh *p = *p * 3; cập nhật a = 5 * 3 = 15, do đó chương trình in ra 15."
  },
  {
    "id": 5,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
    "code": "void f(int *x) {\n    *x = *x + 1;\n}\n...\nint n = 4;\nf(&n);\nprintf(\"%d\", n);",
    "options": [
      "4",
      "5",
      "Địa chỉ của n",
      "Lỗi biên dịch"
    ],
    "answer": 1,
    "explanation": "Hàm f nhận địa chỉ &n qua con trỏ int *x. Lệnh *x = *x + 1; thay đổi trực tiếp giá trị của n từ 4 lên 5."
  },
  {
    "id": 6,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[4] = {3, 6, 9, 12};\nint *p = a;\nprintf(\"%d\", *(p + 2));",
    "options": [
      "3",
      "6",
      "9",
      "12"
    ],
    "answer": 2,
    "explanation": "p trỏ tới phần tử đầu tiên a[0]. Biểu thức *(p + 2) tương đương với a[2], có giá trị là 9."
  },
  {
    "id": 7,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Giá trị cuối cùng của x và y là bao nhiêu?",
    "code": "int x = 1, y = 2;\nint *p = &x, *q = &y;\n*p = *q;\n*q = 7;",
    "options": [
      "x = 2, y = 7",
      "x = 1, y = 7",
      "x = 7, y = 7",
      "x = 2, y = 2"
    ],
    "answer": 0,
    "explanation": "p trỏ tới x và q trỏ tới y. Lệnh *p = *q; sao chép giá trị 2 của y sang x (không làm p trỏ sang y). Sau đó *q = 7; chỉ đổi y thành 7, nên x = 2, y = 7."
  },
  {
    "id": 8,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int v = 9;\nint *p = &v;\nint **pp = &p;\nprintf(\"%d\", **pp);",
    "options": [
      "Địa chỉ của v",
      "Địa chỉ của p",
      "9",
      "Xảy ra lỗi"
    ],
    "answer": 2,
    "explanation": "pp là con trỏ cấp hai trỏ tới p, còn p trỏ tới v. Giải tham chiếu hai lần (**pp) trả về giá trị của biến v, tức là 9."
  },
  {
    "id": 9,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Nếu con trỏ p trỏ tới biến x, biểu thức *p cho kết quả là gì?",
    "code": "",
    "options": [
      "Địa chỉ của p",
      "Địa chỉ của x",
      "Giá trị của x",
      "Kích thước của x"
    ],
    "answer": 2,
    "explanation": "Toán tử giải tham chiếu * tác động lên con trỏ p sẽ truy cập và trả về giá trị lưu tại địa chỉ mà p đang trỏ tới, tức là giá trị của x."
  },
  {
    "id": 10,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Xét khai báo int *p, q;. Phát biểu nào sau đây là đúng?",
    "code": "",
    "options": [
      "Cả p và q đều là con trỏ trỏ tới kiểu int",
      "Cả p và q đều là biến kiểu int",
      "Khai báo này gây lỗi biên dịch",
      "p là con trỏ trỏ tới kiểu int, còn q là biến kiểu int"
    ],
    "answer": 3,
    "explanation": "Trong C, dấu * gắn với từng tên biến riêng lẻ. Do đó trong int *p, q;, chỉ có p là con trỏ int *, còn q là biến kiểu int thông thường."
  },
  {
    "id": 11,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cách khởi tạo nào sau đây là đúng cho một con trỏ chưa trỏ tới đối tượng nào?",
    "code": "",
    "options": [
      "int *p = NULL;",
      "int *p = 0x1234;",
      "int *p = 'a';",
      "int p* = NULL;"
    ],
    "answer": 0,
    "explanation": "Một con trỏ chưa trỏ tới đối tượng hợp lệ nên được khởi tạo bằng NULL (int *p = NULL;). Phương án D sai cú pháp khai báo con trỏ, còn B và C gán địa chỉ không hợp lệ."
  },
  {
    "id": 12,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a = 3, b = 4;\nint *p = &a, *q = &b;\nprintf(\"%d\", *p * *q);",
    "options": [
      "7",
      "12",
      "34",
      "Lỗi biên dịch"
    ],
    "answer": 1,
    "explanation": "Trong biểu thức *p * *q, hai dấu * gắn trước p và q là toán tử giải tham chiếu (*p = 3, *q = 4), dấu * ở giữa là phép nhân. Kết quả là 3 * 4 = 12."
  },
  {
    "id": 13,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int *larger(int *a, int *b) {\n    return (*a > *b) ? a : b;\n}\n...\nint x = 5, y = 9;\n*larger(&x, &y) = 0;\nprintf(\"%d %d\", x, y);",
    "options": [
      "0 9",
      "5 9",
      "5 0",
      "0 0"
    ],
    "answer": 2,
    "explanation": "Hàm larger trả về con trỏ trỏ tới biến có giá trị lớn hơn. Vì y = 9 > x = 5, hàm trả về &y. Phép gán *larger(&x, &y) = 0; đặt y = 0, nên in ra 5 0."
  },
  {
    "id": 14,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Con trỏ p kiểu double * đang giữ địa chỉ 1000 và sizeof(double) bằng 8. Sau câu lệnh p = p + 2;, con trỏ p giữ địa chỉ nào?",
    "code": "",
    "options": [
      "1016",
      "1002",
      "1008",
      "1004"
    ],
    "answer": 0,
    "explanation": "Theo phép toán số học con trỏ, p + k dịch chuyển địa chỉ thêm k * sizeof(*p) byte. Địa chỉ mới là 1000 + 2 * 8 = 1016."
  },
  {
    "id": 15,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[3] = {10, 20, 30};\nint *p = a;\np++;\n*p += 5;\nprintf(\"%d %d\", a[0], a[1]);",
    "options": [
      "15 20",
      "10 25",
      "11 20",
      "10 20"
    ],
    "answer": 1,
    "explanation": "Ban đầu p trỏ tới a[0]. Sau lệnh p++;, p trỏ tới a[1]. Lệnh *p += 5; tăng a[1] từ 20 lên 25, còn a[0] giữ nguyên 10. Kết quả in ra là 10 25."
  },
  {
    "id": 16,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int x = 4;\nint *p = &x;\n(*p)++;\nprintf(\"%d\", x);",
    "options": [
      "4",
      "Địa chỉ của x",
      "Lỗi biên dịch",
      "5"
    ],
    "answer": 3,
    "explanation": "Cặp ngoặc tròn trong (*p)++ đảm bảo lấy giá trị tại địa chỉ p trỏ tới (biến x) rồi tăng lên 1, khiến x từ 4 thành 5."
  },
  {
    "id": 17,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Trong một biểu thức (không phải khai báo), toán tử * trong *p làm gì?",
    "code": "",
    "options": [
      "Truy cập giá trị được lưu tại địa chỉ mà p đang giữ",
      "Nhân p với chính nó",
      "Trả về địa chỉ của p",
      "Khai báo một con trỏ mới"
    ],
    "answer": 0,
    "explanation": "Trong biểu thức, toán tử một ngôi * (toán tử giải tham chiếu / dereference) dùng để truy cập giá trị nằm tại địa chỉ bộ nhớ mà con trỏ p lưu giữ."
  },
  {
    "id": 18,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Khai báo nào sau đây là đúng để con trỏ trỏ tới một chuỗi hằng (string literal)?",
    "code": "",
    "options": [
      "char s = \"Hi\";",
      "const char *s = \"Hi\";",
      "char *s = 'Hi';",
      "char &s = \"Hi\";"
    ],
    "answer": 1,
    "explanation": "Chuỗi hằng nằm trong vùng nhớ chỉ đọc nên khai báo const char *s = \"Hi\"; là chuẩn xác và an toàn. Các phương án còn lại sai kiểu dữ liệu hoặc sai cú pháp trong C."
  },
  {
    "id": 19,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Một con trỏ cục bộ được khai báo là int *p; mà không khởi tạo. Phát biểu nào sau đây là đúng?",
    "code": "",
    "options": [
      "p tự động được gán bằng NULL",
      "p trỏ tới một biến có giá trị bằng 0",
      "p chứa một địa chỉ không xác định (giá trị rác)",
      "Khai báo này gây lỗi biên dịch"
    ],
    "answer": 2,
    "explanation": "Biến cục bộ trong C không được khởi tạo mặc định, nên con trỏ p sẽ mang một địa chỉ rác ngẫu nhiên (wild pointer)."
  },
  {
    "id": 20,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a = 7;\nint *p = &a;\nint b = *p - 2;\n*p = b;\nprintf(\"%d %d\", a, b);",
    "options": [
      "7 5",
      "5 7",
      "7 7",
      "5 5"
    ],
    "answer": 3,
    "explanation": "Biến b = *p - 2 = 7 - 2 = 5. Tiếp theo *p = b; gán 5 vào a thông qua con trỏ p. Vì vậy cả a và b đều bằng 5."
  },
  {
    "id": 21,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "void f(int x) {\n    x = 100;\n}\n...\nint n = 1;\nf(n);\nprintf(\"%d\", n);",
    "options": [
      "1",
      "100",
      "0",
      "Lỗi biên dịch"
    ],
    "answer": 0,
    "explanation": "Hàm f nhận tham số theo kiểu truyền tham trị (pass by value), nên thay đổi x = 100 chỉ tác động lên bản sao cục bộ và không làm thay đổi n. Kết quả in ra là 1."
  },
  {
    "id": 22,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5] = {2, 4, 6, 8, 10};\nint *p = &a[4];\nprintf(\"%d\", *(p - 3));",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answer": 1,
    "explanation": "p trỏ tới a[4], nên p - 3 lùi về 3 phần tử và trỏ tới a[1]. Do đó *(p - 3) chính là a[1] = 4."
  },
  {
    "id": 23,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5];\nint *p = &a[1], *q = &a[4];\nprintf(\"%d\", (int)(q - p));",
    "options": [
      "12",
      "4",
      "3",
      "1"
    ],
    "answer": 2,
    "explanation": "Hiệu hai con trỏ cùng trỏ vào một mảng trả về khoảng cách theo số phần tử (không phải số byte). Vì q trỏ tới a[4] và p trỏ tới a[1], q - p = 4 - 1 = 3."
  },
  {
    "id": 24,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho khai báo int x = 1, y = 2; const int *p = &x;. Câu lệnh nào sau đây KHÔNG được phép?",
    "code": "",
    "options": [
      "p = &y;",
      "*p = 5;",
      "printf(\"%d\", *p);",
      "p = NULL;"
    ],
    "answer": 1,
    "explanation": "const int *p là con trỏ trỏ tới hằng int (không cho phép sửa dữ liệu thông qua *p). Ta vẫn đổi được địa chỉ mà p trỏ tới (p = &y; hoặc p = NULL;), nhưng *p = 5; sẽ gây lỗi biên dịch."
  },
  {
    "id": 25,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Đặc tả định dạng nào được dùng với printf để in giá trị của một con trỏ (một địa chỉ)?",
    "code": "",
    "options": [
      "%d",
      "%s",
      "%f",
      "%p"
    ],
    "answer": 3,
    "explanation": "Đặc tả %p dùng để in địa chỉ bộ nhớ (giá trị của con trỏ). %d dành cho số nguyên int, %s cho chuỗi và %f cho số thực."
  },
  {
    "id": 26,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Phát biểu nào sau đây về con trỏ kiểu void * là đúng?",
    "code": "",
    "options": [
      "Nó có thể giữ địa chỉ của bất kỳ kiểu dữ liệu nào, nhưng phải ép kiểu về một kiểu cụ thể trước khi giải tham chiếu",
      "Nó chỉ có thể trỏ tới các hàm",
      "Nó có thể được giải tham chiếu trực tiếp mà không cần ép kiểu",
      "Giá trị của nó luôn là NULL"
    ],
    "answer": 0,
    "explanation": "void * là con trỏ tổng quát (generic pointer) có thể lưu địa chỉ của mọi kiểu dữ liệu, nhưng bắt buộc phải ép sang kiểu con trỏ cụ thể trước khi giải tham chiếu vì trình biên dịch không biết kích thước kiểu đích."
  },
  {
    "id": 27,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho int x = 10; int *p = &x;. Biểu thức nào cho địa chỉ của x?",
    "code": "",
    "options": [
      "*p",
      "&p",
      "p",
      "**p"
    ],
    "answer": 2,
    "explanation": "Vì p được khởi tạo bằng &x, giá trị của biến con trỏ p chính là địa chỉ của x. *p là giá trị của x, còn &p là địa chỉ của chính biến con trỏ p."
  },
  {
    "id": 28,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a = 2;\nint *p = &a;\n*p += 3;\n*p *= 2;\nprintf(\"%d\", a);",
    "options": [
      "5",
      "10",
      "7",
      "8"
    ],
    "answer": 1,
    "explanation": "p trỏ tới a. Lệnh *p += 3; làm a = 2 + 3 = 5, sau đó *p *= 2; làm a = 5 * 2 = 10."
  },
  {
    "id": 29,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "void tinh(int a, int b, int *s, int *t) {\n    *s = a + b;\n    *t = a * b;\n}\n...\nint s, t;\ntinh(3, 4, &s, &t);\nprintf(\"%d %d\", s, t);",
    "options": [
      "7 12",
      "12 7",
      "3 4",
      "0 0"
    ],
    "answer": 0,
    "explanation": "Hàm tinh nhận địa chỉ &s và &t để ghi kết quả ra ngoài: *s = 3 + 4 = 7 và *t = 3 * 4 = 12. Chương trình in ra 7 12."
  },
  {
    "id": 30,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[] = \"ABCD\";\nchar *p = s;\np += 2;\nprintf(\"%s\", p);",
    "options": [
      "ABCD",
      "C",
      "AB",
      "CD"
    ],
    "answer": 3,
    "explanation": "Ban đầu p trỏ tới s[0] ('A'). Sau lệnh p += 2;, p trỏ tới s[2] ('C'). Lệnh printf(\"%s\", p) in chuỗi từ vị trí p đến hết chuỗi ('\\0'), tức là CD."
  },
  {
    "id": 31,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a = 1, b = 2, c = 3;\nint *p = &a;\n*p = 10;\np = &c;\n*p = *p + a;\nprintf(\"%d %d %d\", a, b, c);",
    "options": [
      "10 2 3",
      "1 2 13",
      "10 2 13",
      "10 2 10"
    ],
    "answer": 2,
    "explanation": "Đầu tiên p trỏ tới a và gán a = 10. Sau đó p trỏ sang c và cập nhật c = c + a = 3 + 10 = 13, còn b vẫn là 2. Kết quả in ra 10 2 13."
  },
  {
    "id": 32,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int arr[3] = {5, 6, 7};\nint *p = arr;\nprintf(\"%d\", p[1] + *(arr + 2));",
    "options": [
      "13",
      "11",
      "12",
      "18"
    ],
    "answer": 0,
    "explanation": "p trỏ tới đầu mảng arr nên p[1] = arr[1] = 6, còn *(arr + 2) = arr[2] = 7. Tổng bằng 6 + 7 = 13."
  },
  {
    "id": 33,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Một biến con trỏ lưu trữ thông tin gì?",
    "code": "",
    "options": [
      "Địa chỉ bộ nhớ của một đối tượng khác",
      "Một giá trị số thực dấu phẩy động",
      "Tên của một hàm dưới dạng chuỗi",
      "Một kiểu dữ liệu"
    ],
    "answer": 0,
    "explanation": "Biến con trỏ dùng để lưu trữ địa chỉ bộ nhớ của một biến hoặc đối tượng khác."
  },
  {
    "id": 34,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho int a = 5, *p = &a;. Biểu thức nào sau đây có cùng giá trị với a?",
    "code": "",
    "options": [
      "&p",
      "*p",
      "&a",
      "p"
    ],
    "answer": 1,
    "explanation": "Vì p trỏ tới a, biểu thức giải tham chiếu *p cho giá trị bằng đúng giá trị của a (là 5)."
  },
  {
    "id": 35,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cần kiểm tra điều kiện nào trước khi giải tham chiếu một con trỏ p có thể không trỏ tới đối tượng hợp lệ?",
    "code": "",
    "options": [
      "if (*p)",
      "if (&p)",
      "if (p != NULL)",
      "if (p = NULL)"
    ],
    "answer": 2,
    "explanation": "Trước khi giải tham chiếu con trỏ có khả năng rỗng, cần kiểm tra if (p != NULL) để tránh lỗi truy cập bộ nhớ (segmentation fault). Chú ý p = NULL là phép gán, không phải phép so sánh."
  },
  {
    "id": 36,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a = 4, b = 6;\nint *p = &a;\n*p = b;\nb = 1;\nprintf(\"%d %d\", a, b);",
    "options": [
      "4 1",
      "6 6",
      "1 1",
      "6 1"
    ],
    "answer": 3,
    "explanation": "p trỏ tới a, nên *p = b; gán giá trị 6 cho a. Sau đó b = 1; chỉ đổi b mà không ảnh hưởng tới a. Kết quả in ra là 6 1."
  },
  {
    "id": 37,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "void nhan2(int *a, int n) {\n    for (int i = 0; i < n; i++)\n        a[i] *= 2;\n}\n...\nint b[3] = {1, 2, 3};\nnhan2(b, 3);\nprintf(\"%d\", b[2]);",
    "options": [
      "6",
      "3",
      "2",
      "4"
    ],
    "answer": 0,
    "explanation": "Mảng b được truyền bằng địa chỉ vào hàm nhan2, nên từng phần tử của b bị nhân đôi trực tiếp thành {2, 4, 6}. Do đó b[2] = 6."
  },
  {
    "id": 38,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Một con trỏ p kiểu char * đang giữ địa chỉ 2000. Biểu thức p + 3 cho địa chỉ nào?",
    "code": "",
    "options": [
      "2012",
      "2006",
      "2003",
      "2000"
    ],
    "answer": 2,
    "explanation": "Vì sizeof(char) luôn bằng 1 byte, phép toán p + 3 tăng địa chỉ thêm 3 * 1 = 3 byte, cho kết quả 2000 + 3 = 2003."
  },
  {
    "id": 39,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[4] = {1, 3, 5, 7};\nint *p = a + 1;\n*(p + 1) = 0;\np[2] = 9;\nprintf(\"%d %d %d %d\", a[0], a[1], a[2], a[3]);",
    "options": [
      "1 0 9 7",
      "1 3 0 9",
      "0 9 5 7",
      "1 3 5 9"
    ],
    "answer": 1,
    "explanation": "p = a + 1 trỏ tới a[1]. Do đó *(p + 1) chính là a[2] được gán bằng 0, và p[2] chính là a[3] được gán bằng 9. Mảng a trở thành {1, 3, 0, 9}."
  },
  {
    "id": 40,
    "topicId": "pointers",
    "topicName": "1.1 Con trỏ (Pointers)",
    "lo": "L.O.3.1",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int x = 3;\nint *p = &x;\nint **q = &p;\n**q = 8;\nprintf(\"%d\", x);",
    "options": [
      "3",
      "Địa chỉ của p",
      "Lỗi biên dịch",
      "8"
    ],
    "answer": 3,
    "explanation": "q trỏ tới p và p trỏ tới x, nên **q tham chiếu trực tiếp tới x. Lệnh **q = 8; cập nhật giá trị của x thành 8."
  },
  {
    "id": 41,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Hàm thư viện nào trả về độ dài của một chuỗi, không tính ký tự kết thúc chuỗi?",
    "code": "",
    "options": [
      "strlen",
      "strcpy",
      "strcmp",
      "strcat"
    ],
    "answer": 0,
    "explanation": "Hàm strlen trả về số ký tự của chuỗi trước ký tự kết thúc '\\0'. strcpy dùng để sao chép chuỗi, strcmp để so sánh chuỗi, còn strcat để nối chuỗi."
  },
  {
    "id": 42,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho khai báo char s[] = \"Hello\";. Mảng s chiếm bao nhiêu byte?",
    "code": "",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "answer": 2,
    "explanation": "Chuỗi \"Hello\" gồm 5 ký tự cộng thêm 1 ký tự kết thúc chuỗi '\\0' ở cuối, mỗi ký tự char chiếm 1 byte nên tổng cộng là 6 byte."
  },
  {
    "id": 43,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho khai báo int a[10];. Chỉ số của phần tử cuối cùng là bao nhiêu?",
    "code": "",
    "options": [
      "0",
      "1",
      "10",
      "9"
    ],
    "answer": 3,
    "explanation": "Mảng trong C đánh chỉ số từ 0, nên mảng 10 phần tử có chỉ số từ 0 đến 9. Phần tử cuối cùng có chỉ số là 9."
  },
  {
    "id": 44,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Hàm nào được dùng để so sánh hai chuỗi?",
    "code": "",
    "options": [
      "strcat",
      "strcpy",
      "strcmp",
      "strlen"
    ],
    "answer": 2,
    "explanation": "Hàm strcmp (string compare) so sánh hai chuỗi theo thứ tự từ điển (mã ASCII), trả về 0 nếu bằng nhau, số âm nếu chuỗi thứ nhất nhỏ hơn và số dương nếu lớn hơn."
  },
  {
    "id": 45,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mục đích của đoạn chương trình sau là gì?",
    "code": "int m = a[0];\nfor (int i = 1; i < n; i++) {\n    if (a[i] > m)\n        m = a[i];\n}",
    "options": [
      "Tính tổng các phần tử",
      "Đếm số lượng phần tử",
      "Tìm phần tử nhỏ nhất",
      "Tìm phần tử lớn nhất"
    ],
    "answer": 3,
    "explanation": "Biến m khởi tạo bằng a[0] và được cập nhật mỗi khi gặp a[i] > m trong quá trình duyệt mảng, nên kết quả là phần tử lớn nhất."
  },
  {
    "id": 46,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5] = {1, 2, 3, 4, 5};\nint s = 0;\nfor (int i = 0; i < 5; i += 2)\n    s += a[i];\nprintf(\"%d\", s);",
    "options": [
      "6",
      "9",
      "15",
      "10"
    ],
    "answer": 1,
    "explanation": "Vòng lặp tăng bước nhảy i += 2 nên chỉ cộng các phần tử ở chỉ số chẵn: a[0] + a[2] + a[4] = 1 + 3 + 5 = 9."
  },
  {
    "id": 47,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[] = \"ABCDE\";\nprintf(\"%c\", s[3]);",
    "options": [
      "D",
      "C",
      "E",
      "Lỗi"
    ],
    "answer": 0,
    "explanation": "Chỉ số mảng bắt đầu từ 0: s[0]='A', s[1]='B', s[2]='C', s[3]='D'. Do đó s[3] là ký tự D."
  },
  {
    "id": 48,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nprintf(\"%d\", a[1][2]);",
    "options": [
      "2",
      "3",
      "5",
      "6"
    ],
    "answer": 3,
    "explanation": "Hàng 0 là {1, 2, 3}, hàng 1 là {4, 5, 6}. Phần tử ở hàng 1, cột 2 là a[1][2] = 6."
  },
  {
    "id": 49,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Khai báo nào cung cấp đủ không gian để lưu một chuỗi có tối đa 20 ký tự?",
    "code": "",
    "options": [
      "char s;",
      "char s[20];",
      "char s[21];",
      "string s[20];"
    ],
    "answer": 2,
    "explanation": "Chuỗi C dài tối đa 20 ký tự cần thêm 1 byte cho ký tự kết thúc '\\0', nên kích thước mảng tối thiểu phải là 21 (char s[21];)."
  },
  {
    "id": 50,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho int a[] = {4, 8, 15, 16, 23};. Giá trị của sizeof(a) / sizeof(a[0]) là bao nhiêu?",
    "code": "",
    "options": [
      "4",
      "5",
      "20",
      "23"
    ],
    "answer": 1,
    "explanation": "Biểu thức sizeof(a) / sizeof(a[0]) chia tổng số byte của mảng cho kích thước 1 phần tử, cho kết quả là số phần tử của mảng: 5."
  },
  {
    "id": 51,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Câu lệnh nào đọc cả một dòng văn bản (bao gồm cả khoảng trắng) vào mảng ký tự str?",
    "code": "",
    "options": [
      "fgets(str, sizeof(str), stdin);",
      "scanf(\"%s\", str);",
      "puts(str);",
      "strlen(str);"
    ],
    "answer": 0,
    "explanation": "fgets(str, sizeof(str), stdin) đọc cả dòng bao gồm khoảng trắng một cách an toàn theo kích thước mảng. Ngược lại, scanf(\"%s\", str) dừng ngay khi gặp khoảng trắng."
  },
  {
    "id": 52,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s1[10] = \"abc\";\nstrcat(s1, \"de\");\nprintf(\"%s\", s1);",
    "options": [
      "abc",
      "de",
      "abcde",
      "deabc"
    ],
    "answer": 2,
    "explanation": "Hàm strcat(s1, \"de\") nối chuỗi \"de\" vào sau chuỗi \"abc\" đang lưu trong s1, thu được \"abcde\"."
  },
  {
    "id": 53,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mục đích của đoạn chương trình sau là gì?",
    "code": "for (int i = 0; i < n / 2; i++) {\n    int t = a[i];\n    a[i] = a[n - 1 - i];\n    a[n - 1 - i] = t;\n}",
    "options": [
      "Sắp xếp mảng theo thứ tự tăng dần",
      "Tìm phần tử lớn nhất",
      "Sao chép mảng sang một mảng khác",
      "Đảo ngược thứ tự các phần tử trong mảng"
    ],
    "answer": 3,
    "explanation": "Vòng lặp duyệt nửa đầu mảng và hoán đổi từng cặp phần tử đối xứng a[i] với a[n - 1 - i], giúp đảo ngược mảng tại chỗ."
  },
  {
    "id": 54,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho khai báo int a[5] = {0};. Phát biểu nào sau đây là đúng?",
    "code": "",
    "options": [
      "Chỉ có a[0] bằng 0; các phần tử còn lại chứa giá trị rác",
      "Cả 5 phần tử đều bằng 0",
      "Khai báo này gây lỗi biên dịch",
      "Mảng chỉ có một phần tử"
    ],
    "answer": 1,
    "explanation": "Trong C, khi mảng được khởi tạo với ít phần tử hơn kích thước khai báo, toàn bộ các phần tử còn lại sẽ tự động được khởi tạo bằng 0. Do đó cả 5 phần tử đều bằng 0."
  },
  {
    "id": 55,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[6] = {3, 1, 4, 1, 5, 9};\nint c = 0;\nfor (int i = 0; i < 6; i++)\n    if (a[i] > 3) c++;\nprintf(\"%d\", c);",
    "options": [
      "3",
      "2",
      "4",
      "6"
    ],
    "answer": 0,
    "explanation": "Đoạn chương trình đếm số phần tử lớn hơn hẳn 3 trong mảng {3, 1, 4, 1, 5, 9}. Các phần tử thỏa mãn là 4, 5, 9, nên kết quả là 3."
  },
  {
    "id": 56,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Lệnh printf(\"%d\", (int)strlen(\"C program\")); in ra giá trị nào?",
    "code": "",
    "options": [
      "8",
      "10",
      "9",
      "11"
    ],
    "answer": 2,
    "explanation": "Chuỗi \"C program\" gồm ký tự 'C', 1 khoảng trắng và 7 ký tự của \"program\", tổng cộng là 9 ký tự (strlen không đếm '\\0')."
  },
  {
    "id": 57,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Phần tử đầu tiên của một mảng trong ngôn ngữ C bắt đầu từ chỉ số nào?",
    "code": "",
    "options": [
      "1",
      "-1",
      "Bất kỳ chỉ số nào do lập trình viên chọn",
      "0"
    ],
    "answer": 3,
    "explanation": "Trong C, chỉ số phần tử đầu tiên của mọi mảng luôn là 0."
  },
  {
    "id": 58,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[10];\nstrcpy(s, \"Data\");\nprintf(\"%c\", s[strlen(s) - 1]);",
    "options": [
      "D",
      "t",
      "a",
      "Ký tự '\\0'"
    ],
    "answer": 2,
    "explanation": "Chuỗi \"Data\" có độ dài strlen(s) = 4, nên s[strlen(s) - 1] chính là s[3], tức là ký tự cuối cùng 'a'."
  },
  {
    "id": 59,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Câu lệnh nào sau đây khai báo và khởi tạo một chuỗi ký tự đúng cú pháp?",
    "code": "",
    "options": [
      "char name = \"An\";",
      "char name[] = \"An\";",
      "string name = \"An\";",
      "char name[] = 'An';"
    ],
    "answer": 1,
    "explanation": "Trong C, chuỗi là mảng ký tự và chuỗi hằng đặt trong dấu nháy kép, nên char name[] = \"An\"; là đúng. C không có kiểu string tích hợp sẵn và nháy đơn chỉ dùng cho 1 ký tự."
  },
  {
    "id": 60,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mảng được khai báo là int a[3][4]; chứa bao nhiêu phần tử?",
    "code": "",
    "options": [
      "12",
      "7",
      "3",
      "4"
    ],
    "answer": 0,
    "explanation": "Mảng 2 chiều int a[3][4] có 3 hàng và 4 cột, tổng cộng 3 * 4 = 12 phần tử."
  },
  {
    "id": 61,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mục đích của đoạn chương trình sau là gì?",
    "code": "int pos = -1;\nfor (int i = 0; i < n; i++) {\n    if (a[i] == x) {\n        pos = i;\n        break;\n    }\n}",
    "options": [
      "Đếm số lần xuất hiện của x",
      "Xóa x khỏi mảng",
      "Tìm vị trí xuất hiện đầu tiên của x (hoặc -1 nếu không có x)",
      "Sắp xếp mảng"
    ],
    "answer": 2,
    "explanation": "Đoạn lệnh tìm kiếm tuyến tính từ đầu mảng; ngay khi gặp a[i] == x đầu tiên thì lưu vị trí i vào pos và dừng vòng lặp bằng break. Nếu không tìm thấy, pos vẫn là -1."
  },
  {
    "id": 62,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Đoạn chương trình sau thực hiện công việc gì?",
    "code": "for (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n        if (a[j] > a[j + 1]) {\n            int t = a[j];\n            a[j] = a[j + 1];\n            a[j + 1] = t;\n        }",
    "options": [
      "Sắp xếp mảng theo thứ tự giảm dần",
      "Sắp xếp mảng theo thứ tự tăng dần",
      "Đảo ngược mảng",
      "Tìm phần tử nhỏ nhất"
    ],
    "answer": 1,
    "explanation": "Đây là thuật toán sắp xếp nổi bọt (Bubble Sort): khi a[j] > a[j + 1] thì đổi chỗ hai phần tử kề nhau, đưa dần các phần tử lớn về cuối để sắp xếp mảng tăng dần."
  },
  {
    "id": 63,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5] = {1, 2, 3, 4, 5};\nfor (int i = 0; i < 5; i++)\n    a[i] = a[i] * a[i];\nprintf(\"%d\", a[3]);",
    "options": [
      "4",
      "9",
      "25",
      "16"
    ],
    "answer": 3,
    "explanation": "Vòng lặp bình phương mọi phần tử, biến mảng thành {1, 4, 9, 16, 25}. Do đó a[3] = 4 * 4 = 16."
  },
  {
    "id": 64,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[] = \"level\";\nint ok = 1, n = strlen(s);\nfor (int i = 0; i < n / 2; i++)\n    if (s[i] != s[n - 1 - i]) ok = 0;\nprintf(\"%d\", ok);",
    "options": [
      "0",
      "1",
      "5",
      "Lỗi biên dịch"
    ],
    "answer": 1,
    "explanation": "Đoạn code kiểm tra chuỗi đối xứng (palindrome). Chuỗi \"level\" đối xứng hoàn toàn ('l' == 'l', 'e' == 'e'), nên biến ok giữ nguyên giá trị 1."
  },
  {
    "id": 65,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Câu lệnh nào sao chép đúng chuỗi src vào mảng ký tự dest?",
    "code": "",
    "options": [
      "dest = src;",
      "strcpy(dest, src);",
      "strcpy(src, dest);",
      "strcat(src, dest);"
    ],
    "answer": 1,
    "explanation": "Trong C không thể gán trực tiếp mảng bằng toán tử =. Hàm strcpy(dest, src) nhận tham số đầu là chuỗi đích (dest) và tham số thứ hai là chuỗi nguồn (src)."
  },
  {
    "id": 66,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5] = {10, 20, 30, 40, 50};\nprintf(\"%d\", a[1] + a[3]);",
    "options": [
      "50",
      "70",
      "60",
      "30"
    ],
    "answer": 2,
    "explanation": "Với chỉ số bắt đầu từ 0, ta có a[1] = 20 và a[3] = 40, suy ra a[1] + a[3] = 20 + 40 = 60."
  },
  {
    "id": 67,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Hàm strcmp(\"abc\", \"abd\") trả về loại giá trị nào?",
    "code": "",
    "options": [
      "0",
      "Một giá trị dương",
      "Một mã lỗi",
      "Một giá trị âm"
    ],
    "answer": 3,
    "explanation": "Ở vị trí ký tự khác nhau đầu tiên, mã ASCII của 'c' nhỏ hơn 'd', nên \"abc\" nhỏ hơn \"abd\" và hàm strcmp trả về một giá trị âm."
  },
  {
    "id": 68,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho khai báo int a[] = {1, 2, 3, 4};. Phát biểu nào sau đây là đúng?",
    "code": "",
    "options": [
      "Trình biên dịch tự động xác định kích thước của mảng là 4",
      "Xảy ra lỗi biên dịch vì thiếu kích thước mảng",
      "Mảng có kích thước bằng 0",
      "Mảng có kích thước mặc định là 100"
    ],
    "answer": 0,
    "explanation": "Khi khai báo mảng kèm danh sách khởi tạo mà bỏ trống kích thước trong [], trình biên dịch C sẽ tự đếm số phần tử khởi tạo và đặt kích thước mảng bằng 4."
  },
  {
    "id": 69,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mục đích của đoạn chương trình sau là gì?",
    "code": "int s = 0;\nfor (int i = 0; i < n; i++)\n    s += a[i];\nfloat tb = (float)s / n;",
    "options": [
      "Chỉ tính tổng các phần tử",
      "Tính giá trị trung bình cộng của các phần tử",
      "Tìm phần tử lớn nhất",
      "Đếm số phần tử"
    ],
    "answer": 1,
    "explanation": "Đoạn lệnh tính tổng s của n phần tử rồi ép kiểu sang float và chia cho n để tính giá trị trung bình cộng tb."
  },
  {
    "id": 70,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Trong hàm khai báo là void f(int a[], int n), tại sao số phần tử n thường được truyền kèm cùng với mảng?",
    "code": "",
    "options": [
      "Vì mảng được sao chép toàn bộ vào trong hàm",
      "Vì cú pháp C yêu cầu phải có hai tham số",
      "Vì hàm chỉ nhận địa chỉ của phần tử đầu tiên chứ không nhận kích thước của mảng",
      "Để cấp phát bộ nhớ cho mảng"
    ],
    "answer": 2,
    "explanation": "Khi truyền mảng vào hàm trong C, mảng bị suy biến (decay) thành con trỏ trỏ tới phần tử đầu tiên nên hàm không biết độ dài mảng nếu không truyền thêm tham số n."
  },
  {
    "id": 71,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[5] = {3, 8, 2, 9, 4};\nint m = a[0], k = 0;\nfor (int i = 1; i < 5; i++)\n    if (a[i] < m) {\n        m = a[i];\n        k = i;\n    }\nprintf(\"%d %d\", m, k);",
    "options": [
      "9 3",
      "2 2",
      "3 0",
      "2 3"
    ],
    "answer": 1,
    "explanation": "Đoạn code tìm giá trị nhỏ nhất m và chỉ số k của nó. Trong mảng {3, 8, 2, 9, 4}, giá trị nhỏ nhất là 2 nằm ở chỉ số 2, nên kết quả in ra là 2 2."
  },
  {
    "id": 72,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[] = \"Hello World\";\nint c = 0;\nfor (int i = 0; s[i] != '\\0'; i++)\n    if (s[i] == 'o') c++;\nprintf(\"%d\", c);",
    "options": [
      "1",
      "3",
      "0",
      "2"
    ],
    "answer": 3,
    "explanation": "Vòng lặp đếm số ký tự 'o' trong chuỗi \"Hello World\". Ký tự 'o' xuất hiện 2 lần (trong \"Hello\" và \"World\"), nên c = 2."
  },
  {
    "id": 73,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Phải khai báo tệp tiêu đề (header file) nào để sử dụng các hàm strlen, strcpy và strcmp?",
    "code": "",
    "options": [
      "string.h",
      "stdio.h",
      "stdlib.h",
      "math.h"
    ],
    "answer": 0,
    "explanation": "Các hàm xử lý chuỗi chuẩn như strlen, strcpy, strcmp được khai báo trong tệp tiêu đề string.h."
  },
  {
    "id": 74,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[20] = \"Viet Nam\";\nprintf(\"%d\", (int)strlen(s));",
    "options": [
      "7",
      "8",
      "9",
      "20"
    ],
    "answer": 1,
    "explanation": "Hàm strlen(s) đếm số ký tự thực tế trước '\\0' (không tính dung lượng mảng 20). Chuỗi \"Viet Nam\" gồm 4 + 1 (khoảng trắng) + 3 = 8 ký tự."
  },
  {
    "id": 75,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Vòng lặp nào sau đây duyệt đúng mọi phần tử của mảng a gồm n phần tử?",
    "code": "",
    "options": [
      "for (i = 1; i <= n; i++)",
      "for (i = 0; i <= n; i++)",
      "for (i = 0; i < n; i++)",
      "for (i = n; i > 0; i--)"
    ],
    "answer": 2,
    "explanation": "Mảng gồm n phần tử có chỉ số hợp lệ từ 0 đến n - 1, nên vòng lặp chuẩn là for (i = 0; i < n; i++). Các phương án khác đều truy cập tràn chỉ số a[n] hoặc bỏ sót a[0]."
  },
  {
    "id": 76,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "char s[] = {'H', 'i', '\\0'};\nprintf(\"%s\", s);",
    "options": [
      "H",
      "Hi kèm theo các ký tự rác phía sau",
      "Lỗi biên dịch",
      "Hi"
    ],
    "answer": 3,
    "explanation": "Mảng s đã có ký tự kết thúc chuỗi '\\0' ở cuối, nên đây là một chuỗi C hợp lệ và printf(\"%s\", s) in ra đúng Hi."
  },
  {
    "id": 77,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Mục đích của đoạn chương trình sau là gì?",
    "code": "int d = 0;\nfor (int i = 0; s[i] != '\\0'; i++)\n    if (s[i] >= '0' && s[i] <= '9')\n        d++;",
    "options": [
      "Đếm các ký tự chữ số trong chuỗi s",
      "Đếm các ký tự chữ cái trong chuỗi s",
      "Tính độ dài của chuỗi s",
      "Chuyển chuỗi s sang số nguyên"
    ],
    "answer": 0,
    "explanation": "Điều kiện s[i] >= '0' && s[i] <= '9' kiểm tra xem ký tự hiện tại có phải là chữ số thập phân (từ '0' đến '9') không và tăng biến đếm d."
  },
  {
    "id": 78,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Trong dòng tiêu đề hàm void f(int a[][3], int m), tại sao phải chỉ rõ số cột (3)?",
    "code": "",
    "options": [
      "Đó chỉ là một quy ước tùy ý",
      "Để toàn bộ mảng được sao chép vào trong hàm",
      "Để trình biên dịch có thể tính được địa chỉ của từng phần tử a[i][j]",
      "Không cần thiết phải chỉ rõ số cột"
    ],
    "answer": 2,
    "explanation": "Mảng 2 chiều lưu liên tiếp theo hàng (row-major). Để tính địa chỉ của phần tử a[i][j] theo công thức base + (i * số_cột + j) * sizeof(int), trình biên dịch bắt buộc phải biết số cột."
  },
  {
    "id": 79,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int a[6] = {1, 2, 3, 4, 5, 6};\nint s = 0;\nfor (int i = 5; i >= 0; i -= 2)\n    s += a[i];\nprintf(\"%d\", s);",
    "options": [
      "9",
      "12",
      "21",
      "6"
    ],
    "answer": 1,
    "explanation": "Vòng lặp giảm bước 2 từ i = 5, nên i nhận các giá trị 5, 3, 1. Tổng s = a[5] + a[3] + a[1] = 6 + 4 + 2 = 12."
  },
  {
    "id": 80,
    "topicId": "arrays_strings",
    "topicName": "1.2 Mảng và chuỗi (Arrays & Strings)",
    "lo": "L.O.3.2",
    "question": "Cho đoạn chương trình sau. Kết quả in ra là gì?",
    "code": "int m[2][2] = {{1, 2}, {3, 4}};\nint t = 0;\nfor (int i = 0; i < 2; i++)\n    t += m[i][i];\nprintf(\"%d\", t);",
    "options": [
      "10",
      "4",
      "7",
      "5"
    ],
    "answer": 3,
    "explanation": "Vòng lặp cộng các phần tử trên đường chéo chính của ma trận: m[0][0] + m[1][1] = 1 + 4 = 5."
  }
];
