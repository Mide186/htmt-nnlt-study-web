window.CSP_PART2 = {
  "mcqs": [
    {
      "id": 81,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Từ khóa nào được dùng để định nghĩa một kiểu cấu trúc (structure) trong ngôn ngữ C?",
      "code": "",
      "options": [
        "struct",
        "class",
        "object",
        "record"
      ],
      "answer": 0,
      "explanation": "Trong ngôn ngữ lập trình C, từ khóa `struct` được sử dụng để định nghĩa một kiểu dữ liệu cấu trúc gồm nhiều thành viên. `class` thuộc C++/Java, `record` thuộc Pascal/C#, còn `object` không phải từ khóa khai báo cấu trúc trong C."
    },
    {
      "id": 82,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "struct Point {\n    int x;\n    int y;\n};\nstruct Point p = {3, 7};\nprintf(\"%d\", p.x + p.y);",
      "options": [
        "3",
        "7",
        "10",
        "37"
      ],
      "answer": 2,
      "explanation": "Biến cấu trúc `p` được khởi tạo theo thứ tự các thành viên: `p.x = 3` và `p.y = 7`. Biểu thức `p.x + p.y` cho kết quả `3 + 7 = 10`."
    },
    {
      "id": 83,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo `enum Color {RED, GREEN, BLUE};`. Giá trị của `BLUE` là bao nhiêu?",
      "code": "",
      "options": [
        "3",
        "1",
        "0",
        "2"
      ],
      "answer": 3,
      "explanation": "Trong kiểu liệt kê (`enum`), nếu không chỉ định giá trị khởi đầu thì hằng số đầu tiên mặc định bằng 0 và các hằng số tiếp theo tăng dần thêm 1: `RED = 0`, `GREEN = 1`, `BLUE = 2`."
    },
    {
      "id": 84,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Mục đích chính của từ khóa `typedef` trong C là gì?",
      "code": "",
      "options": [
        "Để cấp phát bộ nhớ",
        "Để tạo một bí danh (tên mới) cho một kiểu dữ liệu đã tồn tại",
        "Để định nghĩa một hằng số macro",
        "Để khai báo một hàm"
      ],
      "answer": 1,
      "explanation": "Từ khóa `typedef` cho phép đặt một tên gọi mới (bí danh/alias) cho một kiểu dữ liệu sẵn có (ví dụ đặt tên gọn cho `struct ...`), giúp mã nguồn ngắn gọn và dễ đọc hơn."
    },
    {
      "id": 85,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho các khai báo sau. Biểu thức nào truy cập vào lương của nhân viên thứ 6?",
      "code": "typedef struct {\n    char ten[30];\n    float luong;\n} NhanVien;\nNhanVien ds[50];",
      "options": [
        "ds.luong[5]",
        "ds[6].luong",
        "ds[5].luong",
        "luong.ds[5]"
      ],
      "answer": 2,
      "explanation": "Mảng trong C đánh chỉ số bắt đầu từ 0, nên nhân viên thứ 6 nằm tại vị trí chỉ số 5 (`ds[5]`). Để truy cập thành viên `luong` của phần tử cấu trúc đó, ta dùng toán tử chấm: `ds[5].luong`."
    },
    {
      "id": 86,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho các khai báo sau. Câu lệnh nào gán đúng năm sinh của `a` thành 2005?",
      "code": "typedef struct {\n    int ngay, thang, nam;\n} Date;\ntypedef struct {\n    char ten[20];\n    Date ns;\n} SV;\nSV a;",
      "options": [
        "a.ns.nam = 2005;",
        "a.nam = 2005;",
        "ns.a.nam = 2005;",
        "a->ns->nam = 2005;"
      ],
      "answer": 0,
      "explanation": "Đây là cấu trúc lồng nhau (nested struct). Biến `a` có thành viên `ns` kiểu `Date`, và `ns` có thành viên `nam`. Vì `a` và `ns` đều là biến cấu trúc (không phải con trỏ), ta dùng toán tử `.` liên tiếp: `a.ns.nam = 2005;`."
    },
    {
      "id": 87,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    int x;\n} T;\nT a = {5};\nT b = a;\nb.x = 9;\nprintf(\"%d %d\", a.x, b.x);",
      "options": [
        "9 9",
        "5 9",
        "5 5",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explanation": "Phép gán `T b = a;` thực hiện sao chép giá trị toàn bộ cấu trúc `a` sang một vùng nhớ độc lập của `b`. Do đó khi thay đổi `b.x = 9;`, giá trị `a.x` vẫn giữ nguyên là 5. Chương trình in ra `5 9`."
    },
    {
      "id": 88,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Toán tử nào được dùng để truy cập thành viên của một biến cấu trúc (không phải con trỏ)?",
      "code": "",
      "options": [
        "->",
        ".",
        "&",
        "*"
      ],
      "answer": 1,
      "explanation": "Toán tử chấm (`.`) dùng để truy cập thành viên trực tiếp từ một biến cấu trúc. Toán tử mũi tên (`->`) chỉ dùng khi truy cập thành viên thông qua con trỏ cấu trúc."
    },
    {
      "id": 89,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Phát biểu nào sau đây về `union` là đúng?",
      "code": "",
      "options": [
        "Mỗi thành viên có một vùng nhớ riêng biệt",
        "Một union không thể chứa thành viên kiểu int",
        "Một union giống hệt một enum",
        "Tất cả các thành viên dùng chung một vùng nhớ, có kích thước ít nhất bằng kích thước của thành viên lớn nhất"
      ],
      "answer": 3,
      "explanation": "Khác với `struct` (cấp phát vùng nhớ riêng cho từng thành viên), trong `union` mọi thành viên đều chia sẻ chung một vùng nhớ bắt đầu tại cùng một địa chỉ, và kích thước của `union` tối thiểu bằng kích thước của thành viên lớn nhất (có thể thêm padding căn lề)."
    },
    {
      "id": 90,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo `enum Level {LOW = 1, MEDIUM, HIGH};`. Giá trị của `HIGH` là bao nhiêu?",
      "code": "",
      "options": [
        "1",
        "2",
        "3",
        "0"
      ],
      "answer": 2,
      "explanation": "Vì `LOW = 1`, các hằng số đứng sau không gán tường minh sẽ tự động tăng thêm 1 so với hằng số liền trước: `MEDIUM = 2`, `HIGH = 3`."
    },
    {
      "id": 91,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "struct Rect {\n    int w, h;\n};\nstruct Rect r = {4, 5};\nstruct Rect *pr = &r;\nprintf(\"%d\", pr->w * (*pr).h);",
      "options": [
        "20",
        "9",
        "45",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explanation": "Cả `pr->w` và `(*pr).h` đều là cách truy cập hợp lệ thành viên của cấu trúc `r` thông qua con trỏ `pr`. Ta có `pr->w = 4` và `(*pr).h = 5`, tích bằng `4 * 5 = 20`."
    },
    {
      "id": 92,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo sau. Cách khởi tạo nào là hợp lệ?",
      "code": "typedef struct {\n    char ma[10];\n    int sl;\n} Hang;",
      "options": [
        "Hang h = (\"H01\", 50);",
        "Hang h = [\"H01\", 50];",
        "Hang h = {\"H01\", 50};",
        "Hang h = \"H01\", 50;"
      ],
      "answer": 2,
      "explanation": "Trong C, danh sách giá trị khởi tạo cho biến cấu trúc phải được đặt trong cặp dấu ngoặc nhọn `{...}` theo đúng thứ tự các thành viên: `Hang h = {\"H01\", 50};`."
    },
    {
      "id": 93,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    int a, b;\n} Pair;\nPair make(int x) {\n    Pair p = {x, x * x};\n    return p;\n}\n...\nPair q = make(4);\nprintf(\"%d %d\", q.a, q.b);",
      "options": [
        "4 4",
        "4 16",
        "16 4",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explanation": "Hàm trong C hoàn toàn có thể trả về một giá trị kiểu `struct`. Khi gọi `make(4)`, hàm tạo `p = {4, 16}` và trả về cho `q`. Vì vậy `q.a = 4` và `q.b = 16`, in ra `4 16`."
    },
    {
      "id": 94,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    int ma;\n    float diem;\n} SinhVien;\nvoid tang(SinhVien *sv) {\n    sv->diem += 1;\n}\n...\nSinhVien s = {1, 7.5};\ntang(&s);\nprintf(\"%.1f\", s.diem);",
      "options": [
        "7.5",
        "1.0",
        "Lỗi biên dịch",
        "8.5"
      ],
      "answer": 3,
      "explanation": "Hàm `tang` nhận vào con trỏ trỏ tới biến `s` (`&s`). Câu lệnh `sv->diem += 1;` sửa trực tiếp thành viên `diem` của `s` từ `7.5` thành `8.5`. Do đó `printf(\"%.1f\", s.diem)` in ra `8.5`."
    },
    {
      "id": 95,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Phát biểu nào sau đây về các thành viên của một cấu trúc (`struct`) là đúng?",
      "code": "",
      "options": [
        "Các thành viên của một cấu trúc có thể có kiểu dữ liệu khác nhau",
        "Tất cả các thành viên phải có cùng một kiểu dữ liệu",
        "Các thành viên chỉ có thể có kiểu int",
        "Các thành viên chỉ có thể là con trỏ"
      ],
      "answer": 0,
      "explanation": "Đặc trưng quan trọng của `struct` là cho phép gom nhóm nhiều trường dữ liệu có kiểu khác nhau (như `int`, `float`, mảng `char`, thậm chí `struct` khác) vào trong một kiểu dữ liệu thống nhất."
    },
    {
      "id": 96,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho các khai báo sau. Biểu thức nào truy cập vào giá (`gia`) của sản phẩm đầu tiên?",
      "code": "struct SP {\n    char ten[20];\n    int sl;\n    float gia;\n};\nstruct SP a[3];",
      "options": [
        "a.gia[0]",
        "a[1].gia",
        "a[0].gia",
        "gia.a[0]"
      ],
      "answer": 2,
      "explanation": "Phần tử đầu tiên của mảng `a` có chỉ số là 0 (`a[0]`). Truy cập trường `gia` của phần tử này bằng toán tử chấm: `a[0].gia`."
    },
    {
      "id": 97,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo `enum Day {MON = 1, TUE, WED = 10, THU};`. Giá trị của `THU` là bao nhiêu?",
      "code": "",
      "options": [
        "4",
        "11",
        "10",
        "3"
      ],
      "answer": 1,
      "explanation": "Theo quy tắc gán giá trị của `enum`: `MON = 1`, `TUE = 2`, `WED = 10` (được gán lại tường minh), nên hằng số liền sau nó là `THU = 10 + 1 = 11`."
    },
    {
      "id": 98,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Với `p` là một con trỏ trỏ tới cấu trúc, biểu thức nào tương đương với `p->x`?",
      "code": "",
      "options": [
        "*p.x",
        "&p.x",
        "p.x",
        "(*p).x"
      ],
      "answer": 3,
      "explanation": "Toán tử `->` là cú pháp viết gọn của việc giải tham chiếu con trỏ rồi truy cập thành viên: `p->x` hoàn toàn tương đương với `(*p).x`. Lưu ý `*p.x` bị sai do toán tử `.` có độ ưu tiên cao hơn `*` (sẽ hiểu nhầm là `*(p.x)`)."
    },
    {
      "id": 99,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef enum {OFF, ON} State;\nState s = ON;\nprintf(\"%d\", s);",
      "options": [
        "1",
        "0",
        "ON",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explanation": "Trong kiểu liệt kê `State`, `OFF = 0` và `ON = 1`. Khi gán `s = ON` và in theo đặc tả số nguyên `%d`, chương trình in ra `1` (không in ra chuỗi tên `ON`)."
    },
    {
      "id": 100,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    char ten[10];\n    int sl;\n} Hang;\nHang k[3] = {{\"A\", 2}, {\"B\", 5}, {\"C\", 3}};\nint t = 0;\nfor (int i = 0; i < 3; i++)\n    t += k[i].sl;\nprintf(\"%d\", t);",
      "options": [
        "3",
        "5",
        "10",
        "15"
      ],
      "answer": 2,
      "explanation": "Vòng lặp cộng dồn thành viên `sl` của 3 phần tử trong mảng `k`: `t = 2 + 5 + 3 = 10`."
    },
    {
      "id": 101,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho hàm và khai báo sau. Lời gọi hàm nào nhập dữ liệu đúng vào biến `s`?",
      "code": "typedef struct {\n    int ma;\n} SV;\nvoid nhap(SV *p) {\n    scanf(\"%d\", &p->ma);\n}\n...\nSV s;",
      "options": [
        "nhap(s);",
        "nhap(*s);",
        "nhap(&s);",
        "nhap(s.ma);"
      ],
      "answer": 2,
      "explanation": "Tham số của hàm `nhap` là con trỏ `SV *p`. Vì vậy khi gọi hàm để thay đổi dữ liệu của biến cấu trúc `s`, ta phải truyền vào địa chỉ của `s`, tức là `nhap(&s);`."
    },
    {
      "id": 102,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Mô tả nào sau đây về kiểu cấu trúc (`struct`) trong C là chính xác?",
      "code": "",
      "options": [
        "Một hàm có thể trả về nhiều giá trị",
        "Một mảng có tất cả các phần tử cùng kiểu dữ liệu",
        "Một tập hợp các biến, có thể có kiểu dữ liệu khác nhau, được gom nhóm dưới một tên chung",
        "Một dạng vòng lặp"
      ],
      "answer": 2,
      "explanation": "`struct` là kiểu dữ liệu do người dùng định nghĩa, gom nhóm nhiều biến (thành viên/trường) có thể thuộc các kiểu dữ liệu khác nhau dưới một tên kiểu duy nhất."
    },
    {
      "id": 103,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "struct Time {\n    int h, m;\n};\nstruct Time t = {1, 50};\nt.m += 20;\nif (t.m >= 60) {\n    t.h++;\n    t.m -= 60;\n}\nprintf(\"%d:%d\", t.h, t.m);",
      "options": [
        "1:70",
        "2:10",
        "1:50",
        "2:70"
      ],
      "answer": 1,
      "explanation": "Ban đầu `t.h = 1`, `t.m = 50`. Sau `t.m += 20`, ta có `t.m = 70`. Do `70 >= 60` đúng, câu lệnh trong `if` thực thi: `t.h` tăng lên `2` và `t.m = 70 - 60 = 10`. Kết quả in ra là `2:10`."
    },
    {
      "id": 104,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "enum Light {RED, YELLOW, GREEN};\nenum Light l = YELLOW;\nswitch (l) {\n    case RED:    printf(\"Stop\"); break;\n    case YELLOW: printf(\"Slow\"); break;\n    default:     printf(\"Go\");\n}",
      "options": [
        "Stop",
        "Slow",
        "Go",
        "1"
      ],
      "answer": 1,
      "explanation": "Biến `l` có giá trị `YELLOW`, khớp với nhánh `case YELLOW:` nên chương trình in ra `Slow` rồi gặp `break` thoát khỏi khối `switch`."
    },
    {
      "id": 105,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo `struct SV { int ma; float diem; }; struct SV s, *p = &s;`. Câu lệnh nào gán điểm của `s` bằng 8?",
      "code": "",
      "options": [
        "p.diem = 8;",
        "*p->diem = 8;",
        "s->diem = 8;",
        "p->diem = 8;"
      ],
      "answer": 3,
      "explanation": "Vì `p` là con trỏ trỏ đến cấu trúc `s`, ta dùng toán tử `->` để truy cập thành viên: `p->diem = 8;`. Các phương án khác sai cú pháp (`p.diem`, `s->diem`, `*p->diem`)."
    },
    {
      "id": 106,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho các khai báo sau. Câu lệnh nào gán đúng tên `\"But\"` cho biến `sp`?",
      "code": "typedef struct {\n    char ten[20];\n    float gia;\n} SP;\nSP sp;",
      "options": [
        "strcpy(sp.ten, \"But\");",
        "sp.ten = \"But\";",
        "sp->ten = \"But\";",
        "ten = \"But\";"
      ],
      "answer": 0,
      "explanation": "Trong C, `sp.ten` là một mảng ký tự nên không thể dùng toán tử gán `=` để sao chép chuỗi sau khi đã khai báo. Phải dùng hàm `strcpy(sp.ten, \"But\");` (thuộc thư viện `<string.h>`)."
    },
    {
      "id": 107,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    char ten[10];\n    float diem;\n} SV;\nSV ds[4] = {{\"A\", 6.5}, {\"B\", 4.0}, {\"C\", 8.0}, {\"D\", 3.5}};\nint d = 0;\nfor (int i = 0; i < 4; i++)\n    if (ds[i].diem >= 5) d++;\nprintf(\"%d\", d);",
      "options": [
        "1",
        "3",
        "2",
        "4"
      ],
      "answer": 2,
      "explanation": "Vòng lặp đếm số sinh viên có `diem >= 5`. Trong 4 phần tử chỉ có `\"A\"` (6.5) và `\"C\"` (8.0) thỏa mãn điều kiện, do đó `d = 2`."
    },
    {
      "id": 108,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Một mảng cấu trúc `ds` được truyền vào hàm `void capNhat(SV ds[], int n)` và hàm này thay đổi `ds[i].diem`. Phát biểu nào sau đây đúng?",
      "code": "",
      "options": [
        "Các thay đổi không ảnh hưởng đến mảng gốc",
        "Các thay đổi có ảnh hưởng đến mảng gốc",
        "Xảy ra lỗi biên dịch",
        "Chỉ phần tử đầu tiên của mảng gốc bị thay đổi"
      ],
      "answer": 1,
      "explanation": "Trong C, khi truyền mảng vào hàm, tham số `SV ds[]` thực chất tương đương với con trỏ `SV *ds` trỏ tới phần tử đầu tiên của mảng gốc. Vì vậy mọi thay đổi trên `ds[i].diem` bên trong hàm đều làm thay đổi trực tiếp mảng gốc."
    },
    {
      "id": 109,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Một cấu trúc (`struct`) có thể chứa một cấu trúc khác làm thành viên của nó không?",
      "code": "",
      "options": [
        "Không, không bao giờ",
        "Có, một thành viên có thể có kiểu cấu trúc khác",
        "Chỉ khi cả hai cấu trúc có cùng tên",
        "Chỉ thông qua thành viên con trỏ"
      ],
      "answer": 1,
      "explanation": "C hoàn toàn cho phép lồng cấu trúc (nested struct), nghĩa là một `struct` có thể chứa thành viên mang kiểu một `struct` khác đã được định nghĩa trước đó (lưu ý chỉ không thể chứa trực tiếp chính nó, mà khi tự tham chiếu mới cần dùng con trỏ)."
    },
    {
      "id": 110,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "struct SP {\n    char ten[20];\n    int sl;\n    float gia;\n};\nstruct SP x = {\"Vo\", 10, 5.5};\nprintf(\"%.1f\", x.sl * x.gia);",
      "options": [
        "55.0",
        "15.5",
        "10.0",
        "5.5"
      ],
      "answer": 0,
      "explanation": "Biến `x` có `x.sl = 10` và `x.gia = 5.5`. Phép nhân `10 * 5.5` cho giá trị `55.0`, in với định dạng `%.1f` sẽ hiển thị `55.0`."
    },
    {
      "id": 111,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Phát biểu nào sau đây về các hằng số liệt kê (`enum`) là đúng?",
      "code": "",
      "options": [
        "Chúng là các chuỗi ký tự",
        "Chúng là các giá trị số thực dấu phẩy động",
        "Chúng là các hằng số nguyên, mặc định bắt đầu từ 0",
        "Giá trị của chúng có thể thay đổi trong khi chương trình đang chạy"
      ],
      "answer": 2,
      "explanation": "Các hằng số trong `enum` là các hằng số kiểu số nguyên (`int`), có giá trị cố định tại thời điểm biên dịch và mặc định đánh số từ 0 trở đi nếu không được gán giá trị cụ thể."
    },
    {
      "id": 112,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "struct Diem {\n    int x, y;\n};\nstruct Diem a[2] = {{1, 2}, {3, 4}};\nstruct Diem *p = a;\nprintf(\"%d\", (p + 1)->y);",
      "options": [
        "2",
        "3",
        "4",
        "1"
      ],
      "answer": 2,
      "explanation": "Con trỏ `p` trỏ tới `a[0]` (`{1, 2}`). Phép toán con trỏ `p + 1` trỏ tới phần tử kế tiếp `a[1]` (`{3, 4}`). Do đó `(p + 1)->y` tương đương `a[1].y`, có giá trị bằng `4`."
    },
    {
      "id": 113,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho khai báo `typedef struct NV { int ma; } NhanVien;`. Những khai báo biến nào sau đây là hợp lệ?",
      "code": "",
      "options": [
        "Chỉ NhanVien b;",
        "Cả struct NV a; và NhanVien b;",
        "Chỉ struct NV a;",
        "Không khai báo nào hợp lệ"
      ],
      "answer": 1,
      "explanation": "Khai báo trên vừa đặt tên thẻ cấu trúc (struct tag) là `NV`, vừa tạo bí danh `typedef` là `NhanVien`. Vì vậy cả hai cách khai báo biến `struct NV a;` và `NhanVien b;` đều hoàn toàn hợp lệ."
    },
    {
      "id": 114,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    int dai, rong;\n} HCN;\nint dienTich(HCN *h) {\n    return h->dai * h->rong;\n}\n...\nHCN r = {6, 4};\nprintf(\"%d\", dienTich(&r));",
      "options": [
        "10",
        "20",
        "64",
        "24"
      ],
      "answer": 3,
      "explanation": "Hàm `dienTich` nhận con trỏ trỏ tới `r` (có `dai = 6`, `rong = 4`) và trả về `h->dai * h->rong = 6 * 4 = 24`."
    },
    {
      "id": 115,
      "topicId": "struct_enum",
      "topicName": "1.3 Struct, Enum và Typedef",
      "lo": "L.O.3.3",
      "question": "`ds` là một mảng có kiểu `SV` (một cấu trúc). Đoạn mã sau thực hiện công việc gì?",
      "code": "SV t = ds[i];\nds[i] = ds[j];\nds[j] = t;",
      "options": [
        "Chỉ hoán đổi tên của ds[i] và ds[j]",
        "Gây ra lỗi biên dịch vì không thể gán các cấu trúc cho nhau",
        "Hoán đổi toàn bộ bản ghi ds[i] và ds[j]",
        "Sao chép ds[i] vào cả hai vị trí"
      ],
      "answer": 2,
      "explanation": "Trong C, phép gán `=` giữa hai biến cùng kiểu `struct` sẽ sao chép toàn bộ các thành viên của cấu trúc đó. Do vậy 3 câu lệnh trên thực hiện hoán đổi toàn bộ hai bản ghi `ds[i]` và `ds[j]` thông qua biến tạm `t`."
    },
    {
      "id": 116,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Tệp tiêu đề (header file) nào khai báo các hàm `malloc` và `free`?",
      "code": "",
      "options": [
        "stdio.h",
        "string.h",
        "stdlib.h",
        "math.h"
      ],
      "answer": 2,
      "explanation": "Các hàm quản lý bộ nhớ động tiêu chuẩn trong C (`malloc`, `calloc`, `realloc`, `free`) đều được khai báo trong tệp tiêu đề `<stdlib.h>`."
    },
    {
      "id": 117,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Hàm `malloc` trả về giá trị gì khi không thể cấp phát được lượng bộ nhớ yêu cầu?",
      "code": "",
      "options": [
        "-1",
        "Một địa chỉ ngẫu nhiên",
        "Không trả về gì; chương trình kết thúc ngay lập tức",
        "NULL"
      ],
      "answer": 3,
      "explanation": "Khi hệ thống không đủ bộ nhớ hoặc việc cấp phát thất bại, `malloc` (cũng như `calloc`, `realloc`) sẽ trả về con trỏ rỗng `NULL`."
    },
    {
      "id": 118,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Sự khác biệt chính giữa `calloc` và `malloc` là gì?",
      "code": "",
      "options": [
        "calloc khởi tạo mọi byte được cấp phát về giá trị 0",
        "calloc luôn chạy nhanh hơn malloc",
        "malloc chỉ có thể cấp phát bộ nhớ cho kiểu ký tự",
        "Bộ nhớ cấp phát từ calloc không cần phải giải phóng"
      ],
      "answer": 0,
      "explanation": "`malloc` cấp phát vùng nhớ nhưng không khởi tạo nội dung (chứa giá trị rác), còn `calloc` nhận vào số phần tử và kích thước mỗi phần tử đồng thời khởi tạo toàn bộ các byte được cấp phát về 0."
    },
    {
      "id": 119,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Rò rỉ bộ nhớ (memory leak) là gì?",
      "code": "",
      "options": [
        "Truy cập một phần tử nằm ngoài giới hạn của mảng",
        "Vùng nhớ đã cấp phát nhưng không bao giờ được giải phóng và chương trình không còn truy cập được nữa",
        "Gọi hàm free hai lần trên cùng một con trỏ",
        "Khai báo quá nhiều biến cục bộ"
      ],
      "answer": 1,
      "explanation": "Rò rỉ bộ nhớ (memory leak) xảy ra khi bộ nhớ động được cấp phát trên Heap nhưng không được gọi `free()` và con trỏ giữ địa chỉ của nó bị mất hoặc ghi đè, khiến chương trình không thể thu hồi vùng nhớ đó nữa."
    },
    {
      "id": 120,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "int *p = (int *)calloc(3, sizeof(int));\np[1] += 5;\nprintf(\"%d\", p[0] + p[1]);",
      "options": [
        "0",
        "Một giá trị rác",
        "5",
        "10"
      ],
      "answer": 2,
      "explanation": "Hàm `calloc` khởi tạo cả 3 phần tử về 0 (`p[0] = 0, p[1] = 0, p[2] = 0`). Sau `p[1] += 5;`, ta có `p[1] = 5`. Tổng `p[0] + p[1] = 0 + 5 = 5`."
    },
    {
      "id": 121,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Mục đích của hàm `realloc` là gì?",
      "code": "",
      "options": [
        "Để giải phóng một khối bộ nhớ",
        "Để khởi tạo một khối bộ nhớ về 0",
        "Để sao chép một chuỗi ký tự",
        "Để thay đổi kích thước của một khối bộ nhớ đã được cấp phát trước đó"
      ],
      "answer": 3,
      "explanation": "Hàm `realloc(ptr, new_size)` dùng để mở rộng hoặc thu nhỏ kích thước của một vùng nhớ động đã được cấp phát trước đó bằng `malloc`, `calloc` hoặc `realloc`."
    },
    {
      "id": 122,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Sau câu lệnh `free(p);`, thực hành nào sau đây được khuyến nghị?",
      "code": "",
      "options": [
        "Gán p = NULL;",
        "Sử dụng lại p ngay lập tức",
        "Gọi free(p); thêm một lần nữa",
        "In giá trị của *p để kiểm tra"
      ],
      "answer": 0,
      "explanation": "Sau khi `free(p)`, con trỏ `p` trở thành con trỏ treo (dangling pointer) vẫn lưu địa chỉ cũ không còn hợp lệ. Gán `p = NULL;` giúp tránh việc vô tình truy cập vùng nhớ đã giải phóng hoặc gây lỗi double free."
    },
    {
      "id": 123,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Khối bộ nhớ được cấp phát bởi hàm `malloc` nằm ở vùng nhớ nào?",
      "code": "",
      "options": [
        "Ngăn xếp (Stack)",
        "Vùng nhớ Heap",
        "Các thanh ghi CPU",
        "Phân đoạn mã lệnh (Code segment)"
      ],
      "answer": 1,
      "explanation": "Tất cả bộ nhớ cấp phát động (`malloc`, `calloc`, `realloc`) đều được cấp phát từ vùng nhớ **Heap**, tách biệt với vùng Stack chứa biến cục bộ."
    },
    {
      "id": 124,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Sau khi câu lệnh `int *p = malloc(10 * sizeof(int));` thành công, có thể lưu trữ an toàn tối đa bao nhiêu phần tử kiểu `int` thông qua `p`?",
      "code": "",
      "options": [
        "10",
        "40",
        "1",
        "sizeof(int)"
      ],
      "answer": 0,
      "explanation": "Biểu thức `10 * sizeof(int)` cấp phát đúng số byte cần thiết cho **10** phần tử kiểu `int` (từ `p[0]` đến `p[9]`). Con số 40 chỉ là tổng số byte nếu `sizeof(int) == 4`, không phải số phần tử."
    },
    {
      "id": 125,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Hậu quả của việc gọi hàm `free` hai lần trên cùng một con trỏ (mà không cấp phát lại ở giữa) là gì?",
      "code": "",
      "options": [
        "Khối bộ nhớ tự động tăng gấp đôi",
        "Lỗi biên dịch",
        "Hành vi không xác định (lỗi \"double free\")",
        "Không có gì xảy ra"
      ],
      "answer": 2,
      "explanation": "Giải phóng hai lần cùng một vùng nhớ (double free) gây ra hành vi không xác định (undefined behavior), có thể làm hỏng cấu trúc quản lý Heap và khiến chương trình bị crash."
    },
    {
      "id": 126,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Tại sao cần kiểm tra giá trị trả về của hàm `malloc`?",
      "code": "",
      "options": [
        "Để biết kiểu dữ liệu của khối bộ nhớ",
        "Để tự động giải phóng bộ nhớ",
        "Không cần thiết phải kiểm tra",
        "Vì việc cấp phát có thể thất bại và trả về NULL"
      ],
      "answer": 3,
      "explanation": "Nếu không đủ bộ nhớ, `malloc` trả về `NULL`. Nếu không kiểm tra mà lập tức giải tham chiếu con trỏ `NULL`, chương trình sẽ gặp lỗi truy cập bộ nhớ (Segmentation Fault / crash)."
    },
    {
      "id": 127,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "int *p = malloc(3 * sizeof(int));\np[0] = 1;\nfor (int i = 1; i < 3; i++)\n    p[i] = p[i - 1] * 3;\nprintf(\"%d\", p[2]);",
      "options": [
        "3",
        "6",
        "9",
        "27"
      ],
      "answer": 2,
      "explanation": "Ban đầu `p[0] = 1`. Với `i = 1`: `p[1] = p[0] * 3 = 3`. Với `i = 2`: `p[2] = p[1] * 3 = 9`. Chương trình in ra `9`."
    },
    {
      "id": 128,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Giả sử `realloc` thành công, phát biểu nào sau đây đúng?",
      "code": "int *p = malloc(2 * sizeof(int));\np[0] = 4; p[1] = 7;\np = realloc(p, 5 * sizeof(int));",
      "options": [
        "Cả năm phần tử đều bị đặt lại về 0",
        "Giá trị của hai phần tử đầu tiên (4 và 7) được giữ nguyên",
        "Phải giải phóng p trước khi gọi realloc",
        "realloc chỉ có thể thu nhỏ một khối bộ nhớ"
      ],
      "answer": 1,
      "explanation": "Khi mở rộng vùng nhớ thành công, `realloc` bảo toàn toàn bộ dữ liệu cũ trong phần kích thước ban đầu (tức `p[0] = 4`, `p[1] = 7`), còn các phần tử mới mở rộng thêm (`p[2..4]`) chưa được khởi tạo."
    },
    {
      "id": 129,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Trong câu lệnh `char *s = malloc((n + 1) * sizeof(char));` dùng để lưu một chuỗi có `n` ký tự, tại sao phải cộng thêm 1 vào `n`?",
      "code": "",
      "options": [
        "Để dành chỗ cho ký tự kết thúc chuỗi '\\0'",
        "Để thêm khoảng đệm an toàn ở đầu khối nhớ",
        "Để lưu ký tự xuống dòng '\\n'",
        "Vì malloc luôn yêu cầu kích thước là số lẻ"
      ],
      "answer": 0,
      "explanation": "Chuỗi ký tự trong C là chuỗi kết thúc bằng ký tự null (`'\\0'`). Do đó để chứa `n` ký tự thực tế, ta luôn cần cấp phát ít nhất `n + 1` byte."
    },
    {
      "id": 130,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Hàm nào trong C dùng để giải phóng bộ nhớ đã được cấp phát động?",
      "code": "",
      "options": [
        "free",
        "delete",
        "release",
        "remove"
      ],
      "answer": 0,
      "explanation": "Trong C chuẩn, hàm `free()` dùng để trả lại vùng nhớ động cho hệ thống. `delete` là toán tử của C++, còn `release` và `remove` không phải hàm giải phóng bộ nhớ trong C."
    },
    {
      "id": 131,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Một khối bộ nhớ được cấp phát bởi `malloc` bên trong một hàm sẽ tồn tại hợp lệ trong bao lâu?",
      "code": "",
      "options": [
        "Cho đến khi hàm đó kết thúc (return)",
        "Cho đến cuối vòng lặp hiện tại",
        "Chính xác một giây",
        "Cho đến khi nó được giải phóng bằng free (hoặc khi chương trình kết thúc)"
      ],
      "answer": 3,
      "explanation": "Bộ nhớ động nằm trên Heap không tự động bị thu hồi khi hàm kết thúc như biến cục bộ trên Stack; nó tồn tại suốt thời gian chạy cho tới khi gọi `free()` hoặc chương trình kết thúc."
    },
    {
      "id": 132,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Ưu điểm chính của danh sách liên kết (linked list) so với mảng kích thước cố định là gì?",
      "code": "",
      "options": [
        "Có thể truy cập trực tiếp bất kỳ phần tử nào theo chỉ số trong thời gian hằng số",
        "Có thể chèn hoặc xóa phần tử mà không cần dịch chuyển các phần tử khác",
        "Không cần sử dụng con trỏ",
        "Không tiêu tốn bộ nhớ"
      ],
      "answer": 1,
      "explanation": "Danh sách liên kết lưu trữ các nút không nhất thiết liền kề và liên kết qua con trỏ, cho phép chèn/xóa phần tử bằng cách cập nhật con trỏ mà không phải dịch chuyển các phần tử phía sau như mảng."
    },
    {
      "id": 133,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Đoạn mã này gây ra vấn đề gì?",
      "code": "int *p = malloc(sizeof(int));\np = malloc(sizeof(int));",
      "options": [
        "Lỗi cú pháp",
        "Lỗi giải phóng hai lần (double free)",
        "Rò rỉ bộ nhớ (memory leak)",
        "Lỗi giải tham chiếu con trỏ NULL"
      ],
      "answer": 2,
      "explanation": "Lệnh `malloc` thứ hai ghi đè địa chỉ mới vào `p` trước khi vùng nhớ cấp phát ở lệnh đầu tiên được giải phóng bằng `free`. Địa chỉ vùng nhớ đầu bị mất vĩnh viễn, dẫn đến rò rỉ bộ nhớ (memory leak)."
    },
    {
      "id": 134,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "int *p = malloc(5 * sizeof(int));\nfor (int i = 0; i < 5; i++)\n    p[i] = 10 - i;\nint s = 0;\nfor (int i = 0; i < 5; i++)\n    s += p[i];\nprintf(\"%d\", s);",
      "options": [
        "35",
        "40",
        "45",
        "50"
      ],
      "answer": 1,
      "explanation": "Các phần tử của mảng động `p` lần lượt là `10, 9, 8, 7, 6` (tương ứng `i = 0..4`). Tổng `s = 10 + 9 + 8 + 7 + 6 = 40`."
    },
    {
      "id": 135,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Câu lệnh nào cấp phát đúng bộ nhớ cho `n` giá trị kiểu `double`?",
      "code": "",
      "options": [
        "double a = malloc(n);",
        "double *a = malloc(n);",
        "double *a = malloc(n * sizeof(double));",
        "double *a = malloc(sizeof(n));"
      ],
      "answer": 2,
      "explanation": "Hàm `malloc` nhận tổng số byte cần cấp phát và trả về con trỏ. Để cấp phát `n` phần tử kiểu `double`, ta cần `n * sizeof(double)` byte và gán kết quả cho con trỏ `double *a`."
    },
    {
      "id": 136,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho khai báo một nút (node) của danh sách liên kết đơn sau. Thành viên `next` lưu trữ thông tin gì?",
      "code": "struct Node {\n    int data;\n    struct Node *next;\n};",
      "options": [
        "Địa chỉ của nút tiếp theo",
        "Giá trị của phần tử tiếp theo",
        "Số lượng nút trong danh sách",
        "Chỉ số của nút hiện tại"
      ],
      "answer": 0,
      "explanation": "`next` là con trỏ có kiểu `struct Node *`, dùng để lưu địa chỉ bộ nhớ của nút kế tiếp trong danh sách liên kết (hoặc `NULL` nếu đây là nút cuối cùng)."
    },
    {
      "id": 137,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Kiểu trả về của hàm `malloc` là gì?",
      "code": "",
      "options": [
        "int *",
        "char",
        "void *",
        "size_t"
      ],
      "answer": 2,
      "explanation": "Nguyên mẫu của hàm là `void *malloc(size_t size);`. Kiểu `void *` là con trỏ tổng quát không định kiểu, có thể chuyển đổi sang bất kỳ kiểu con trỏ dữ liệu nào trong C."
    },
    {
      "id": 138,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Các biến cục bộ thường được lưu trong vùng nhớ ___, trong khi bộ nhớ cấp phát bằng `malloc` lấy từ vùng nhớ ___.",
      "code": "",
      "options": [
        "heap, stack",
        "stack, heap",
        "registers, stack",
        "heap, heap"
      ],
      "answer": 1,
      "explanation": "Biến cục bộ trong hàm được cấp phát tự động trên ngăn xếp (**stack**), còn bộ nhớ cấp phát động qua `malloc` được quản lý trong vùng **heap**."
    },
    {
      "id": 139,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Đâu KHÔNG phải là một hàm cấp phát bộ nhớ động tiêu chuẩn trong ngôn ngữ C?",
      "code": "",
      "options": [
        "malloc",
        "calloc",
        "realloc",
        "new"
      ],
      "answer": 3,
      "explanation": "`malloc`, `calloc`, `realloc` là các hàm chuẩn của thư viện `<stdlib.h>` trong C. Còn `new` là toán tử cấp phát bộ nhớ động của ngôn ngữ C++ (không tồn tại trong C)."
    },
    {
      "id": 140,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Điều gì xảy ra khi gọi câu lệnh `free(NULL);`?",
      "code": "",
      "options": [
        "Không có gì xảy ra; lời gọi này an toàn và không có tác dụng gì",
        "Chương trình luôn bị dừng đột ngột (crash)",
        "Toàn bộ bộ nhớ cấp phát động bị giải phóng",
        "Xảy ra lỗi biên dịch"
      ],
      "answer": 0,
      "explanation": "Theo chuẩn ngôn ngữ C (ISO C), nếu truyền con trỏ `NULL` vào hàm `free()`, hàm sẽ không thực hiện thao tác nào và hoàn toàn an toàn."
    },
    {
      "id": 141,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "int *p = malloc(4 * sizeof(int));\nfor (int i = 0; i < 4; i++)\n    p[i] = (i + 1) * (i + 1);\nprintf(\"%d\", p[1] + p[3]);",
      "options": [
        "10",
        "17",
        "20",
        "25"
      ],
      "answer": 2,
      "explanation": "Vòng lặp gán bình phương các số từ 1 đến 4: `p[0] = 1`, `p[1] = 4`, `p[2] = 9`, `p[3] = 16`. Do đó `p[1] + p[3] = 4 + 16 = 20`."
    },
    {
      "id": 142,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "typedef struct {\n    int x, y;\n} P;\nP *q = malloc(sizeof(P));\nq->x = 3;\nq->y = q->x * 2;\nprintf(\"%d\", q->y);",
      "options": [
        "3",
        "9",
        "Lỗi biên dịch",
        "6"
      ],
      "answer": 3,
      "explanation": "Con trỏ `q` được cấp phát bộ nhớ động cho một biến cấu trúc `P`. Sau khi gán `q->x = 3`, ta có `q->y = 3 * 2 = 6`. Kết quả in ra là `6`."
    },
    {
      "id": 143,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Biểu thức nào cho biết tổng số byte cần thiết cho một mảng gồm 50 phần tử kiểu `struct Student`?",
      "code": "",
      "options": [
        "sizeof(50)",
        "50 * sizeof(struct Student)",
        "sizeof(struct Student) / 50",
        "50 + sizeof(struct Student)"
      ],
      "answer": 1,
      "explanation": "Mỗi phần tử kiểu `struct Student` chiếm `sizeof(struct Student)` byte, nên 50 phần tử cần tổng cộng `50 * sizeof(struct Student)` byte."
    },
    {
      "id": 144,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Việc cấp phát bộ nhớ động diễn ra vào thời điểm nào?",
      "code": "",
      "options": [
        "Trong thời gian chạy chương trình (at run time)",
        "Trong thời gian biên dịch (at compile time)",
        "Trong thời gian liên kết (at link time)",
        "Không bao giờ; kích thước luôn cố định trong mã nguồn"
      ],
      "answer": 0,
      "explanation": "Cấp phát bộ nhớ động cho phép chương trình xin cấp phát kích thước bộ nhớ linh hoạt dựa trên dữ liệu đầu vào ngay trong thời gian chạy (run time)."
    },
    {
      "id": 145,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Trong lời gọi `malloc(n * sizeof(int))`, vai trò của `sizeof(int)` là gì?",
      "code": "",
      "options": [
        "Cho biết số lượng phần tử",
        "Cho biết kích thước tính bằng byte của một phần tử kiểu int",
        "Cho biết giá trị lớn nhất mà kiểu int có thể lưu trữ",
        "Khởi tạo các phần tử về 0"
      ],
      "answer": 1,
      "explanation": "`sizeof(int)` trả về số byte chiếm dụng của một biến kiểu `int` trên hệ thống hiện tại (thường là 4 byte), giúp mã nguồn tương thích với nhiều kiến trúc máy tính khác nhau."
    },
    {
      "id": 146,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Tại sao mẫu lệnh sau được khuyến nghị sử dụng khi mở rộng một khối bộ nhớ?",
      "code": "int *tmp = realloc(p, newSize);\nif (tmp != NULL)\n    p = tmp;",
      "options": [
        "Giúp hàm realloc chạy nhanh hơn",
        "Cú pháp ngôn ngữ C bắt buộc phải dùng con trỏ tạm",
        "Tự động giải phóng khối bộ nhớ cũ",
        "Nếu realloc thất bại, con trỏ tới khối bộ nhớ ban đầu không bị mất"
      ],
      "answer": 3,
      "explanation": "Nếu gán trực tiếp `p = realloc(p, newSize);` mà `realloc` thất bại, nó trả về `NULL` và ghi đè lên `p`, làm mất địa chỉ vùng nhớ cũ (gây rò rỉ bộ nhớ). Dùng con trỏ tạm `tmp` giúp giữ lại `p` an toàn nếu cấp phát lại thất bại."
    },
    {
      "id": 147,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Tình huống nào sau đây phù hợp với mảng kích thước cố định hơn là cấp phát bộ nhớ động?",
      "code": "",
      "options": [
        "Lưu trữ số lượng bản ghi do người dùng nhập vào mà chưa biết trước",
        "Một danh sách liên tục tăng kích thước trong khi chương trình chạy",
        "Lưu trữ dữ liệu của 12 tháng trong một năm",
        "Một tập hợp dữ liệu có kích thước thay đổi thường xuyên"
      ],
      "answer": 2,
      "explanation": "Số tháng trong một năm luôn cố định là 12 và biết trước tại thời điểm biên dịch, nên dùng mảng tĩnh kích thước 12 đơn giản, nhanh và không cần quản lý `malloc`/`free`."
    },
    {
      "id": 148,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "int *p = calloc(4, sizeof(int));\np[0] = 2;\np[3] = p[0] + p[1];\nprintf(\"%d %d\", p[2], p[3]);",
      "options": [
        "2 2",
        "0 2",
        "Một giá trị rác theo sau bởi 2",
        "0 0"
      ],
      "answer": 1,
      "explanation": "`calloc` khởi tạo tất cả 4 phần tử bằng 0: `p = {0, 0, 0, 0}`. Sau đó `p[0] = 2` và `p[3] = p[0] + p[1] = 2 + 0 = 2`, còn `p[2]` vẫn bằng `0`. Chương trình in ra `0 2`."
    },
    {
      "id": 149,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Cho đoạn chương trình sau. Kết quả in ra màn hình là gì?",
      "code": "char *s = malloc(6);\nstrcpy(s, \"Hello\");\nprintf(\"%c\", s[1]);",
      "options": [
        "H",
        "e",
        "l",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explanation": "Chuỗi `\"Hello\"` gồm 5 ký tự cộng thêm `'\\0'` vừa đủ 6 byte. Chỉ số 0 là `'H'`, chỉ số 1 (`s[1]`) là `'e'`. Chương trình in ra ký tự `e`."
    },
    {
      "id": 150,
      "topicId": "dynamic_mem",
      "topicName": "1.4 Cấp phát bộ nhớ động",
      "lo": "L.O.4.1",
      "question": "Sau câu lệnh `struct Student *s = malloc(n * sizeof(struct Student));`, biểu thức nào tương đương với `s[i].score`?",
      "code": "",
      "options": [
        "s->score[i]",
        "*s.score + i",
        "s.score[i]",
        "(s + i)->score"
      ],
      "answer": 3,
      "explanation": "Trong C, `s[i]` tương đương với `*(s + i)`. Vì `s + i` là con trỏ trỏ tới phần tử thứ `i`, nên `s[i].score` tương đương `(*(s + i)).score` và viết gọn thành `(s + i)->score`."
    }
  ],
  "essays": [
    {
      "num": 1,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 1: Quản lý danh sách Sản phẩm (struct Product)",
      "prompt": "<p>Xây dựng kiểu dữ liệu <code>Product</code> gồm các thông tin: mã sản phẩm (product code), tên sản phẩm (product name), số lượng tồn kho (quantity in stock), đơn giá (unit price). Viết chương trình C quản lý danh sách <code>n</code> sản phẩm và thực hiện các yêu cầu sau:</p><ul><li>Nhập số lượng sản phẩm <code>n</code> và nhập danh sách <code>n</code> sản phẩm.</li><li>Tính và in ra giá trị tồn kho của từng sản phẩm, trong đó: <strong>Giá trị tồn kho = Số lượng tồn kho &times; Đơn giá</strong>.</li></ul><p><strong>Dữ liệu vào (Input):</strong></p><ul><li>Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>) là số lượng sản phẩm.</li><li>Với mỗi sản phẩm, lần lượt nhập: mã sản phẩm (chuỗi tối đa 10 ký tự, không có khoảng trắng); tên sản phẩm (chuỗi tối đa 20 ký tự, không có khoảng trắng); số lượng tồn kho (số nguyên dương); đơn giá (số thực dương).</li></ul><p><strong>Dữ liệu ra (Output):</strong> In ra danh sách sản phẩm kèm giá trị tồn kho của từng sản phẩm (làm tròn 2 chữ số thập phân) đúng theo định dạng mẫu.</p><p><em>Lưu ý:</em> Sinh viên có thể viết toàn bộ trong một chương trình <code>main</code> hoặc tách thành các hàm rõ ràng để dễ quan sát.</p>",
      "sampleIO": "Input:\n3\nP01\nPen\n200\n5000\nP02\nNotebook\n150\n12000\nP03\nRuler\n80\n7000\nOutput:\nList of products and their inventory values:\nP01 - Pen - Quantity: 200 - Unit price: 5000.00 - Inventory value: 1000000.00\nP02 - Notebook - Quantity: 150 - Unit price: 12000.00 - Inventory value: 1800000.00\nP03 - Ruler - Quantity: 80 - Unit price: 7000.00 - Inventory value: 560000.00",
      "approach": "1. Định nghĩa `typedef struct Product` gồm: `char code[11]` (chứa tối đa 10 ký tự + `'\\0'`), `char name[21]` (tối đa 20 ký tự + `'\\0'`), `int quantity`, và `double unitPrice` (dùng `double` để tránh sai số dấu phẩy động khi nhân ra số tiền hàng triệu).\n2. Tách chương trình thành các hàm rõ ràng: `inputProducts()` để nhập danh sách sản phẩm (dùng `%10s` và `%20s` để an toàn bộ đệm vì đề đảm bảo không có khoảng trắng), `inventoryValue()` để tính giá trị tồn kho, và `printProducts()` để in đúng định dạng mẫu.\n3. Cấp phát động mảng `n` phần tử bằng `malloc`, kiểm tra `NULL`, và gọi `free()` trước khi kết thúc `main` để không rò rỉ bộ nhớ.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char code[11];\n    char name[21];\n    int quantity;\n    double unitPrice;\n} Product;\n\nvoid inputProducts(Product *list, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%10s\", list[i].code);\n        scanf(\"%20s\", list[i].name);\n        scanf(\"%d\", &list[i].quantity);\n        scanf(\"%lf\", &list[i].unitPrice);\n    }\n}\n\ndouble calcInventoryValue(const Product *p) {\n    return p->quantity * p->unitPrice;\n}\n\nvoid printProducts(const Product *list, int n) {\n    printf(\"List of products and their inventory values:\\n\");\n    for (int i = 0; i < n; i++) {\n        double value = calcInventoryValue(&list[i]);\n        printf(\"%s - %s - Quantity: %d - Unit price: %.2f - Inventory value: %.2f\\n\",\n               list[i].code, list[i].name, list[i].quantity, list[i].unitPrice, value);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    Product *list = (Product *)malloc((size_t)n * sizeof(Product));\n    if (list == NULL) {\n        return 1;\n    }\n\n    inputProducts(list, n);\n    printProducts(list, n);\n\n    free(list);\n    return 0;\n}"
    },
    {
      "num": 2,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 2: Phân tích nhiệt độ hằng ngày (Mảng 1 chiều)",
      "prompt": "<p>Viết chương trình C để phân tích nhiệt độ hằng ngày được ghi nhận trong <code>n</code> ngày. Các giá trị nhiệt độ được lưu trong một mảng một chiều. Thực hiện các yêu cầu sau:</p><ol><li>Nhập số ngày <code>n</code> và nhập <code>n</code> giá trị nhiệt độ vào mảng.</li><li>Tính và in ra nhiệt độ trung bình.</li><li>In ra 3 nhiệt độ thấp nhất theo thứ tự tăng dần. Nếu số ngày ít hơn 3, in tất cả các giá trị hiện có theo thứ tự tăng dần.</li></ol><p><strong>Dữ liệu vào (Input):</strong> Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>); <code>n</code> dòng tiếp theo mỗi dòng chứa một số thực là nhiệt độ của một ngày (°C).</p><p><strong>Dữ liệu ra (Output):</strong> Dòng 1 in nhiệt độ trung bình (2 chữ số thập phân); Dòng 2 in 3 nhiệt độ thấp nhất (nhãn <code>Three lowest temperatures:</code> nếu <code>n &gt;= 3</code>, hoặc <code>Lowest temperatures:</code> nếu <code>n &lt; 3</code>).</p>",
      "sampleIO": "Input:\n5\n28.5\n31\n26\n33.5\n29\nOutput:\nAverage temperature: 29.60\nThree lowest temperatures: 26.00 28.50 29.00\n\nInput:\n2\n30\n27.5\nOutput:\nAverage temperature: 28.75\nLowest temperatures: 27.50 30.00",
      "approach": "1. Lưu `n` nhiệt độ vào mảng một chiều kiểu `double` (cấp phát động `malloc` và giải phóng bằng `free`).\n2. Viết hàm `calcAverage()` tính tổng các phần tử chia cho `n` và in với định dạng `%.2f`.\n3. Viết hàm `sortAscending()` sắp xếp mảng tăng dần (Selection Sort hoặc Bubble Sort). Sau khi sắp xếp, lấy `k = (n < 3) ? n : 3` phần tử đầu tiên.\n4. Chú ý chi tiết tinh tế trong đề mẫu: khi `n >= 3` tiêu đề là `Three lowest temperatures:`, còn khi `n < 3` tiêu đề là `Lowest temperatures:`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid inputArray(double *arr, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lf\", &arr[i]);\n    }\n}\n\ndouble calcAverage(const double *arr, int n) {\n    double sum = 0.0;\n    for (int i = 0; i < n; i++) {\n        sum += arr[i];\n    }\n    return sum / n;\n}\n\nvoid sortAscending(double *arr, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[minIdx]) {\n                minIdx = j;\n            }\n        }\n        if (minIdx != i) {\n            double tmp = arr[i];\n            arr[i] = arr[minIdx];\n            arr[minIdx] = tmp;\n        }\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    double *temps = (double *)malloc((size_t)n * sizeof(double));\n    if (temps == NULL) {\n        return 1;\n    }\n\n    inputArray(temps, n);\n\n    double avg = calcAverage(temps, n);\n    printf(\"Average temperature: %.2f\\n\", avg);\n\n    sortAscending(temps, n);\n    int limit = (n < 3) ? n : 3;\n    if (n >= 3) {\n        printf(\"Three lowest temperatures:\");\n    } else {\n        printf(\"Lowest temperatures:\");\n    }\n    for (int i = 0; i < limit; i++) {\n        printf(\" %.2f\", temps[i]);\n    }\n    printf(\"\\n\");\n\n    free(temps);\n    return 0;\n}"
    },
    {
      "num": 3,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 3: Quản lý danh sách Nhân viên và tính lương (struct Employee)",
      "prompt": "<p>Xây dựng kiểu dữ liệu <code>Employee</code> gồm các thông tin: mã nhân viên (employee ID), tên nhân viên (employee name), số giờ làm việc trong tháng (hours worked), mức lương theo giờ (hourly wage). Viết chương trình C quản lý danh sách <code>n</code> nhân viên và thực hiện các yêu cầu sau:</p><ul><li>Nhập số lượng nhân viên <code>n</code> và nhập danh sách <code>n</code> nhân viên.</li><li>Tính và in ra tiền lương tháng của từng nhân viên, trong đó: <strong>Lương = Số giờ làm &times; Mức lương theo giờ</strong>.</li></ul><p><strong>Dữ liệu vào (Input):</strong></p><ul><li>Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>) là số lượng nhân viên.</li><li>Với mỗi nhân viên, lần lượt nhập: mã nhân viên (chuỗi tối đa 10 ký tự, không có khoảng trắng); tên nhân viên (chuỗi tối đa 20 ký tự, không có khoảng trắng); số giờ làm việc (số nguyên dương); mức lương theo giờ (số thực dương).</li></ul><p><strong>Dữ liệu ra (Output):</strong> In ra danh sách nhân viên kèm tiền lương của từng người đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n3\nE01\nNam\n160\n50000\nE02\nHoa\n172\n45000\nE03\nMinh\n150\n60000\nOutput:\nList of employees and their salaries:\nE01 - Nam - Hours: 160 - Hourly wage: 50000.00 - Salary: 8000000.00\nE02 - Hoa - Hours: 172 - Hourly wage: 45000.00 - Salary: 7740000.00\nE03 - Minh - Hours: 150 - Hourly wage: 60000.00 - Salary: 9000000.00",
      "approach": "1. Khai báo `typedef struct Employee` với các trường: `char id[11]`, `char name[21]`, `int hours`, `double hourlyWage`.\n2. Dùng `double` cho `hourlyWage` và kết quả `salary` để đảm bảo độ chính xác tuyệt đối với giá trị hàng chục triệu đồng.\n3. Tách riêng các hàm `inputEmployees()`, `calcSalary()`, `printEmployees()`, cấp phát động bằng `malloc` và giải phóng đầy đủ bằng `free`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char id[11];\n    char name[21];\n    int hours;\n    double hourlyWage;\n} Employee;\n\nvoid inputEmployees(Employee *list, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%10s\", list[i].id);\n        scanf(\"%20s\", list[i].name);\n        scanf(\"%d\", &list[i].hours);\n        scanf(\"%lf\", &list[i].hourlyWage);\n    }\n}\n\ndouble calcSalary(const Employee *e) {\n    return e->hours * e->hourlyWage;\n}\n\nvoid printEmployees(const Employee *list, int n) {\n    printf(\"List of employees and their salaries:\\n\");\n    for (int i = 0; i < n; i++) {\n        double salary = calcSalary(&list[i]);\n        printf(\"%s - %s - Hours: %d - Hourly wage: %.2f - Salary: %.2f\\n\",\n               list[i].id, list[i].name, list[i].hours, list[i].hourlyWage, salary);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    Employee *list = (Employee *)malloc((size_t)n * sizeof(Employee));\n    if (list == NULL) {\n        return 1;\n    }\n\n    inputEmployees(list, n);\n    printEmployees(list, n);\n\n    free(list);\n    return 0;\n}"
    },
    {
      "num": 4,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 4: Thống kê điểm thi cuối kỳ của sinh viên (Mảng 1 chiều)",
      "prompt": "<p>Viết chương trình C để xử lý điểm thi cuối kỳ của <code>n</code> sinh viên. Các điểm số được lưu trong một mảng một chiều. Thực hiện các yêu cầu sau:</p><ol><li>Nhập số lượng sinh viên <code>n</code> và nhập <code>n</code> điểm số vào mảng.</li><li>Đếm số sinh viên đạt yêu cầu (<code>score &gt;= 5.0</code>) và in ra tỷ lệ đạt theo phần trăm (%).</li><li>In ra điểm cao nhất và điểm thấp nhất.</li></ol><p><strong>Dữ liệu vào (Input):</strong> Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>); <code>n</code> dòng tiếp theo mỗi dòng chứa một số thực từ 0 đến 10 là điểm của một sinh viên.</p><p><strong>Dữ liệu ra (Output):</strong> Dòng 1 in số sinh viên đạt và tỷ lệ phần trăm (làm tròn 2 chữ số thập phân); Dòng 2 in điểm cao nhất và thấp nhất đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n6\n7.5\n4\n8\n5\n3.5\n9\nOutput:\nPassed: 4 - Pass rate: 66.67%\nHighest score: 9.00 - Lowest score: 3.50\n\nInput:\n1\n4.5\nOutput:\nPassed: 0 - Pass rate: 0.00%\nHighest score: 4.50 - Lowest score: 4.50",
      "approach": "1. Cấp phát mảng động `double *scores` kích thước `n` để lưu điểm thi.\n2. Viết hàm `countPassed()` duyệt mảng và đếm các phần tử `scores[i] >= 5.0`. Tỷ lệ phần trăm tính bằng `(double)passed * 100.0 / n` (chú ý ép kiểu số thực để không bị chia nguyên).\n3. Viết hàm `findMinMax()` khởi tạo `minScore = maxScore = scores[0]` rồi duyệt từ `i = 1` đến `n - 1` để cập nhật giá trị lớn nhất và nhỏ nhất.\n4. In kết quả đúng định dạng (`%%` để in ký tự `%`), sau đó giải phóng bộ nhớ `free(scores)`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid inputScores(double *scores, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lf\", &scores[i]);\n    }\n}\n\nint countPassed(const double *scores, int n) {\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        if (scores[i] >= 5.0) {\n            count++;\n        }\n    }\n    return count;\n}\n\nvoid findMinMax(const double *scores, int n, double *minScore, double *maxScore) {\n    *minScore = scores[0];\n    *maxScore = scores[0];\n    for (int i = 1; i < n; i++) {\n        if (scores[i] < *minScore) {\n            *minScore = scores[i];\n        }\n        if (scores[i] > *maxScore) {\n            *maxScore = scores[i];\n        }\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    double *scores = (double *)malloc((size_t)n * sizeof(double));\n    if (scores == NULL) {\n        return 1;\n    }\n\n    inputScores(scores, n);\n\n    int passed = countPassed(scores, n);\n    double passRate = (double)passed * 100.0 / n;\n    double minScore, maxScore;\n    findMinMax(scores, n, &minScore, &maxScore);\n\n    printf(\"Passed: %d - Pass rate: %.2f%%\\n\", passed, passRate);\n    printf(\"Highest score: %.2f - Lowest score: %.2f\\n\", maxScore, minScore);\n\n    free(scores);\n    return 0;\n}"
    },
    {
      "num": 5,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 5: Quản lý đặt phòng khách sạn (struct Booking)",
      "prompt": "<p>Xây dựng kiểu dữ liệu <code>Booking</code> gồm các thông tin: mã phòng (room code), tên khách (guest name), số đêm lưu trú (number of nights), giá mỗi đêm (price per night). Viết chương trình C quản lý danh sách <code>n</code> lượt đặt phòng khách sạn và thực hiện các yêu cầu sau:</p><ul><li>Nhập số lượt đặt phòng <code>n</code> và nhập danh sách <code>n</code> lượt đặt phòng.</li><li>Tính và in ra hóa đơn của từng lượt đặt phòng, trong đó: <strong>Hóa đơn (Bill) = Số đêm &times; Giá mỗi đêm</strong>.</li></ul><p><strong>Dữ liệu vào (Input):</strong></p><ul><li>Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>) là số lượt đặt phòng.</li><li>Với mỗi lượt đặt phòng, lần lượt nhập: mã phòng (chuỗi tối đa 10 ký tự, không có khoảng trắng); tên khách (chuỗi tối đa 20 ký tự, không có khoảng trắng); số đêm lưu trú (số nguyên dương); giá mỗi đêm (số thực dương).</li></ul><p><strong>Dữ liệu ra (Output):</strong> In ra danh sách đặt phòng kèm hóa đơn của từng lượt đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n3\nR101\nLan\n3\n500000\nR205\nHung\n2\n750000\nR310\nMai\n5\n400000\nOutput:\nList of bookings and their bills:\nR101 - Lan - Nights: 3 - Price per night: 500000.00 - Bill: 1500000.00\nR205 - Hung - Nights: 2 - Price per night: 750000.00 - Bill: 1500000.00\nR310 - Mai - Nights: 5 - Price per night: 400000.00 - Bill: 2000000.00",
      "approach": "1. Định nghĩa `typedef struct Booking` với các trường: `char roomCode[11]`, `char guestName[21]`, `int nights`, `double pricePerNight`.\n2. Tách thành 3 hàm rõ ràng: `inputBookings()`, `calcBill()`, `printBookings()`.\n3. Cấp phát động mảng `Booking` với `malloc`, kiểm tra `NULL`, in chính xác chuỗi định dạng đề yêu cầu và gọi `free()` trước khi thoát.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char roomCode[11];\n    char guestName[21];\n    int nights;\n    double pricePerNight;\n} Booking;\n\nvoid inputBookings(Booking *list, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%10s\", list[i].roomCode);\n        scanf(\"%20s\", list[i].guestName);\n        scanf(\"%d\", &list[i].nights);\n        scanf(\"%lf\", &list[i].pricePerNight);\n    }\n}\n\ndouble calcBill(const Booking *b) {\n    return b->nights * b->pricePerNight;\n}\n\nvoid printBookings(const Booking *list, int n) {\n    printf(\"List of bookings and their bills:\\n\");\n    for (int i = 0; i < n; i++) {\n        double bill = calcBill(&list[i]);\n        printf(\"%s - %s - Nights: %d - Price per night: %.2f - Bill: %.2f\\n\",\n               list[i].roomCode, list[i].guestName, list[i].nights, list[i].pricePerNight, bill);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    Booking *list = (Booking *)malloc((size_t)n * sizeof(Booking));\n    if (list == NULL) {\n        return 1;\n    }\n\n    inputBookings(list, n);\n    printBookings(list, n);\n\n    free(list);\n    return 0;\n}"
    },
    {
      "num": 6,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 6: Quản lý lượng nước tiêu thụ của các hộ gia đình (Mảng 1 chiều)",
      "prompt": "<p>Viết chương trình C để quản lý lượng nước tiêu thụ hằng tháng của <code>n</code> hộ gia đình. Các giá trị tiêu thụ được lưu trong một mảng một chiều. Thực hiện các yêu cầu sau:</p><ol><li>Nhập số hộ gia đình <code>n</code> và nhập <code>n</code> giá trị lượng nước tiêu thụ vào mảng.</li><li>Tính và in ra tổng lượng nước tiêu thụ và lượng nước tiêu thụ trung bình.</li><li>In ra các giá trị tiêu thụ lớn hơn hẳn mức trung bình (<code>&gt; average</code>) theo đúng thứ tự nhập vào, kèm theo số lượng hộ đạt điều kiện đó.</li></ol><p><strong>Dữ liệu vào (Input):</strong> Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>); <code>n</code> dòng tiếp theo mỗi dòng chứa một số thực không âm là lượng nước tiêu thụ của một hộ (tính bằng m³).</p><p><strong>Dữ liệu ra (Output):</strong> Dòng 1 in tổng và trung bình; Dòng 2 in các giá trị vượt mức trung bình và số lượng hộ tương ứng theo đúng định dạng mẫu.</p>",
      "sampleIO": "Input:\n5\n12\n18\n9\n21\n15\nOutput:\nTotal: 75.00 - Average: 15.00\nAbove average: 18.00 21.00 (2 households)\n\nInput:\n3\n10\n10\n10\nOutput:\nTotal: 30.00 - Average: 10.00\nAbove average: (0 households)",
      "approach": "1. Cấp phát mảng động `double *water` kích thước `n` để lưu lượng nước tiêu thụ.\n2. Tính tổng `total` bằng hàm `calcTotal()`, sau đó tính trung bình `avg = total / n` và in dòng đầu tiên.\n3. Ở hàm `printAboveAverage()`: in sẵn `\"Above average:\"`, sau đó duyệt mảng theo đúng thứ tự ban đầu; mỗi phần tử thỏa `water[i] > avg` thì in `\" %.2f\"` và tăng biến đếm `count`. Cuối cùng in `\" (%d households)\\n\"`.\n4. Cách xử lý khoảng trắng này đảm bảo cả hai trường hợp (`count > 0` và `count == 0`) đều khớp tuyệt đối từng ký tự với Output mẫu.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid inputWater(double *water, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lf\", &water[i]);\n    }\n}\n\ndouble calcTotal(const double *water, int n) {\n    double total = 0.0;\n    for (int i = 0; i < n; i++) {\n        total += water[i];\n    }\n    return total;\n}\n\nvoid printAboveAverage(const double *water, int n, double avg) {\n    int count = 0;\n    printf(\"Above average:\");\n    for (int i = 0; i < n; i++) {\n        if (water[i] > avg) {\n            printf(\" %.2f\", water[i]);\n            count++;\n        }\n    }\n    printf(\" (%d households)\\n\", count);\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    double *water = (double *)malloc((size_t)n * sizeof(double));\n    if (water == NULL) {\n        return 1;\n    }\n\n    inputWater(water, n);\n\n    double total = calcTotal(water, n);\n    double avg = total / n;\n\n    printf(\"Total: %.2f - Average: %.2f\\n\", total, avg);\n    printAboveAverage(water, n, avg);\n\n    free(water);\n    return 0;\n}"
    },
    {
      "num": 7,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 7: Quản lý đăng ký môn học và học phí (struct Registration)",
      "prompt": "<p>Xây dựng kiểu dữ liệu <code>Registration</code> gồm các thông tin: mã sinh viên (student ID), tên sinh viên (student name), số tín chỉ đăng ký (number of registered credits), học phí mỗi tín chỉ (fee per credit). Viết chương trình C quản lý danh sách <code>n</code> lượt đăng ký môn học và thực hiện các yêu cầu sau:</p><ul><li>Nhập số sinh viên <code>n</code> và nhập danh sách <code>n</code> bản ghi đăng ký.</li><li>Tính và in ra học phí của từng sinh viên, trong đó: <strong>Học phí (Tuition) = Số tín chỉ &times; Học phí mỗi tín chỉ</strong>.</li></ul><p><strong>Dữ liệu vào (Input):</strong></p><ul><li>Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>) là số lượng sinh viên.</li><li>Với mỗi sinh viên, lần lượt nhập: mã sinh viên (chuỗi tối đa 10 ký tự, không có khoảng trắng); tên sinh viên (chuỗi tối đa 20 ký tự, không có khoảng trắng); số tín chỉ (số nguyên dương); học phí mỗi tín chỉ (số thực dương).</li></ul><p><strong>Dữ liệu ra (Output):</strong> In ra danh sách sinh viên kèm học phí của từng sinh viên đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n3\nSV01\nLan\n18\n450000\nSV02\nHai\n15\n500000\nSV03\nTuan\n20\n420000\nOutput:\nList of students and their tuition fees:\nSV01 - Lan - Credits: 18 - Fee per credit: 450000.00 - Tuition: 8100000.00\nSV02 - Hai - Credits: 15 - Fee per credit: 500000.00 - Tuition: 7500000.00\nSV03 - Tuan - Credits: 20 - Fee per credit: 420000.00 - Tuition: 8400000.00",
      "approach": "1. Khai báo `typedef struct Registration` gồm: `char studentId[11]`, `char studentName[21]`, `int credits`, `double feePerCredit`.\n2. Tách các hàm `inputRegistrations()`, `calcTuition()`, `printRegistrations()` để mã nguồn mạch lạc, dễ chấm điểm.\n3. Dùng `double` tránh sai số khi học phí lên tới hàng triệu đồng; cấp phát bằng `malloc` và giải phóng bằng `free`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char studentId[11];\n    char studentName[21];\n    int credits;\n    double feePerCredit;\n} Registration;\n\nvoid inputRegistrations(Registration *list, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%10s\", list[i].studentId);\n        scanf(\"%20s\", list[i].studentName);\n        scanf(\"%d\", &list[i].credits);\n        scanf(\"%lf\", &list[i].feePerCredit);\n    }\n}\n\ndouble calcTuition(const Registration *r) {\n    return r->credits * r->feePerCredit;\n}\n\nvoid printRegistrations(const Registration *list, int n) {\n    printf(\"List of students and their tuition fees:\\n\");\n    for (int i = 0; i < n; i++) {\n        double tuition = calcTuition(&list[i]);\n        printf(\"%s - %s - Credits: %d - Fee per credit: %.2f - Tuition: %.2f\\n\",\n               list[i].studentId, list[i].studentName, list[i].credits, list[i].feePerCredit, tuition);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    Registration *list = (Registration *)malloc((size_t)n * sizeof(Registration));\n    if (list == NULL) {\n        return 1;\n    }\n\n    inputRegistrations(list, n);\n    printRegistrations(list, n);\n\n    free(list);\n    return 0;\n}"
    },
    {
      "num": 8,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 8: Phân tích doanh thu hằng tháng của các cửa hàng (Mảng 1 chiều)",
      "prompt": "<p>Viết chương trình C để phân tích doanh thu hằng tháng của <code>n</code> cửa hàng. Các giá trị doanh thu được lưu trong một mảng một chiều. Thực hiện các yêu cầu sau:</p><ol><li>Nhập số cửa hàng <code>n</code> và nhập <code>n</code> giá trị doanh thu vào mảng.</li><li>Tính và in ra doanh thu trung bình.</li><li>In ra doanh thu cao nhất và vị trí của cửa hàng đạt doanh thu đó (các cửa hàng đánh số từ 1). Nếu có nhiều cửa hàng cùng đạt doanh thu cao nhất, in ra cửa hàng đầu tiên.</li></ol><p><strong>Dữ liệu vào (Input):</strong> Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>); <code>n</code> dòng tiếp theo mỗi dòng chứa một số thực không âm là doanh thu của một cửa hàng (đơn vị triệu đồng).</p><p><strong>Dữ liệu ra (Output):</strong> Dòng 1 in doanh thu trung bình; Dòng 2 in doanh thu cao nhất kèm số thứ tự cửa hàng đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n5\n120.5\n98\n150\n87.5\n140\nOutput:\nAverage revenue: 119.20\nHighest revenue: 150.00 (store 3)\n\nInput:\n2\n50\n50\nOutput:\nAverage revenue: 50.00\nHighest revenue: 50.00 (store 1)",
      "approach": "1. Cấp phát mảng động `double *revenues` chứa doanh thu của `n` cửa hàng.\n2. Tính doanh thu trung bình bằng hàm `calcAverage()`.\n3. Tìm chỉ số phần tử lớn nhất bằng hàm `findMaxIndex()`: khởi tạo `maxIdx = 0`, duyệt `i` từ `1` đến `n - 1`, chỉ cập nhật khi `revenues[i] > revenues[maxIdx]` (dùng dấu lớn hơn nghiêm ngặt `>` để khi có nhiều cửa hàng bằng nhau luôn giữ lại cửa hàng đầu tiên).\n4. Vì đề bài đánh số cửa hàng bắt đầu từ 1, khi in ra vị trí ta cộng thêm 1: `maxIdx + 1`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid inputRevenues(double *revenues, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lf\", &revenues[i]);\n    }\n}\n\ndouble calcAverage(const double *revenues, int n) {\n    double sum = 0.0;\n    for (int i = 0; i < n; i++) {\n        sum += revenues[i];\n    }\n    return sum / n;\n}\n\nint findMaxIndex(const double *revenues, int n) {\n    int maxIdx = 0;\n    for (int i = 1; i < n; i++) {\n        if (revenues[i] > revenues[maxIdx]) {\n            maxIdx = i;\n        }\n    }\n    return maxIdx;\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    double *revenues = (double *)malloc((size_t)n * sizeof(double));\n    if (revenues == NULL) {\n        return 1;\n    }\n\n    inputRevenues(revenues, n);\n\n    double avg = calcAverage(revenues, n);\n    int maxIdx = findMaxIndex(revenues, n);\n\n    printf(\"Average revenue: %.2f\\n\", avg);\n    printf(\"Highest revenue: %.2f (store %d)\\n\", revenues[maxIdx], maxIdx + 1);\n\n    free(revenues);\n    return 0;\n}"
    },
    {
      "num": 9,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 9: Quản lý các chuyến xe Taxi (struct TaxiTrip)",
      "prompt": "<p>Xây dựng kiểu dữ liệu <code>TaxiTrip</code> gồm các thông tin: mã chuyến đi (trip code), tên tài xế (driver name), quãng đường di chuyển tính theo km (distance travelled), đơn giá mỗi km (price per km). Viết chương trình C quản lý danh sách <code>n</code> chuyến taxi và thực hiện các yêu cầu sau:</p><ul><li>Nhập số chuyến đi <code>n</code> và nhập danh sách <code>n</code> chuyến đi.</li><li>Tính và in ra cước phí của từng chuyến đi, trong đó: <strong>Cước phí (Fare) = Quãng đường &times; Đơn giá mỗi km</strong>.</li></ul><p><strong>Dữ liệu vào (Input):</strong></p><ul><li>Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>) là số lượng chuyến đi.</li><li>Với mỗi chuyến đi, lần lượt nhập: mã chuyến đi (chuỗi tối đa 10 ký tự, không có khoảng trắng); tên tài xế (chuỗi tối đa 20 ký tự, không có khoảng trắng); quãng đường (số thực dương); đơn giá mỗi km (số thực dương).</li></ul><p><strong>Dữ liệu ra (Output):</strong> In ra danh sách chuyến đi kèm cước phí của từng chuyến đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n3\nT01\nLong\n12.5\n15000\nT02\nBinh\n8\n16000\nT03\nQuang\n20.4\n14500\nOutput:\nList of trips and their fares:\nT01 - Long - Distance: 12.50 km - Price per km: 15000.00 - Fare: 187500.00\nT02 - Binh - Distance: 8.00 km - Price per km: 16000.00 - Fare: 128000.00\nT03 - Quang - Distance: 20.40 km - Price per km: 14500.00 - Fare: 295800.00",
      "approach": "1. Định nghĩa `typedef struct TaxiTrip` gồm: `char tripCode[11]`, `char driverName[21]`, `double distance`, `double pricePerKm` (lưu ý `distance` là số thực, khác với các bài struct trước có trường thứ 3 là số nguyên).\n2. Tách các hàm `inputTrips()`, `calcFare()`, `printTrips()`.\n3. Lưu ý định dạng output có đơn vị `km` sau quãng đường: `Distance: %.2f km - Price per km: %.2f - Fare: %.2f`.\n4. Cấp phát động bằng `malloc`, kiểm tra `NULL` và giải phóng bằng `free`.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct {\n    char tripCode[11];\n    char driverName[21];\n    double distance;\n    double pricePerKm;\n} TaxiTrip;\n\nvoid inputTrips(TaxiTrip *list, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%10s\", list[i].tripCode);\n        scanf(\"%20s\", list[i].driverName);\n        scanf(\"%lf\", &list[i].distance);\n        scanf(\"%lf\", &list[i].pricePerKm);\n    }\n}\n\ndouble calcFare(const TaxiTrip *t) {\n    return t->distance * t->pricePerKm;\n}\n\nvoid printTrips(const TaxiTrip *list, int n) {\n    printf(\"List of trips and their fares:\\n\");\n    for (int i = 0; i < n; i++) {\n        double fare = calcFare(&list[i]);\n        printf(\"%s - %s - Distance: %.2f km - Price per km: %.2f - Fare: %.2f\\n\",\n               list[i].tripCode, list[i].driverName, list[i].distance, list[i].pricePerKm, fare);\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    TaxiTrip *list = (TaxiTrip *)malloc((size_t)n * sizeof(TaxiTrip));\n    if (list == NULL) {\n        return 1;\n    }\n\n    inputTrips(list, n);\n    printTrips(list, n);\n\n    free(list);\n    return 0;\n}"
    },
    {
      "num": 10,
      "lo": "L.O.3.2",
      "points": "2 điểm",
      "title": "Bài 10: Phân tích tốc độ phương tiện giao thông (Mảng 1 chiều)",
      "prompt": "<p>Viết chương trình C để phân tích tốc độ của <code>n</code> phương tiện đo được trên một tuyến đường có giới hạn tốc độ là <code>60 km/h</code>. Các tốc độ được lưu trong một mảng một chiều. Thực hiện các yêu cầu sau:</p><ol><li>Nhập số lượng phương tiện <code>n</code> và nhập <code>n</code> giá trị tốc độ vào mảng.</li><li>Tính và in ra tốc độ trung bình cùng số phương tiện vượt quá <code>60 km/h</code> (<code>&gt; 60</code>).</li><li>In ra toàn bộ danh sách tốc độ theo thứ tự tăng dần.</li></ol><p><strong>Dữ liệu vào (Input):</strong> Dòng đầu tiên chứa số nguyên <code>n</code> (<code>0 &lt; n &lt;= 100</code>); <code>n</code> dòng tiếp theo mỗi dòng chứa một số thực dương là tốc độ của một phương tiện (km/h).</p><p><strong>Dữ liệu ra (Output):</strong> Dòng 1 in tốc độ trung bình; Dòng 2 in số xe vượt quá 60 km/h; Dòng 3 in danh sách tốc độ đã sắp xếp tăng dần đúng theo định dạng mẫu.</p>",
      "sampleIO": "Input:\n5\n45\n72\n60\n38\n55\nOutput:\nAverage speed: 54.00\nVehicles over 60 km/h: 1\nSorted speeds: 38.00 45.00 55.00 60.00 72.00\n\nInput:\n3\n80\n65\n50\nOutput:\nAverage speed: 65.00\nVehicles over 60 km/h: 2\nSorted speeds: 50.00 65.00 80.00",
      "approach": "1. Cấp phát mảng động `double *speeds` gồm `n` phần tử để lưu tốc độ.\n2. Viết hàm `calcAverage()` tính trung bình cộng tốc độ và hàm `countSpeeding()` đếm các xe có `speeds[i] > 60.0` (chú ý xe đi đúng `60 km/h` không bị tính là vượt tốc độ).\n3. Viết hàm `sortAscending()` sắp xếp mảng tăng dần rồi in tất cả phần tử cách nhau một dấu cách sau nhãn `Sorted speeds:`.\n4. Giải phóng bộ nhớ `free(speeds)` trước khi kết thúc chương trình.",
      "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid inputSpeeds(double *speeds, int n) {\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lf\", &speeds[i]);\n    }\n}\n\ndouble calcAverage(const double *speeds, int n) {\n    double sum = 0.0;\n    for (int i = 0; i < n; i++) {\n        sum += speeds[i];\n    }\n    return sum / n;\n}\n\nint countSpeeding(const double *speeds, int n) {\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        if (speeds[i] > 60.0) {\n            count++;\n        }\n    }\n    return count;\n}\n\nvoid sortAscending(double *speeds, int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (speeds[j] < speeds[minIdx]) {\n                minIdx = j;\n            }\n        }\n        if (minIdx != i) {\n            double tmp = speeds[i];\n            speeds[i] = speeds[minIdx];\n            speeds[minIdx] = tmp;\n        }\n    }\n}\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n <= 0 || n > 100) {\n        return 1;\n    }\n\n    double *speeds = (double *)malloc((size_t)n * sizeof(double));\n    if (speeds == NULL) {\n        return 1;\n    }\n\n    inputSpeeds(speeds, n);\n\n    double avg = calcAverage(speeds, n);\n    int over60 = countSpeeding(speeds, n);\n    sortAscending(speeds, n);\n\n    printf(\"Average speed: %.2f\\n\", avg);\n    printf(\"Vehicles over 60 km/h: %d\\n\", over60);\n    printf(\"Sorted speeds:\");\n    for (int i = 0; i < n; i++) {\n        printf(\" %.2f\", speeds[i]);\n    }\n    printf(\"\\n\");\n\n    free(speeds);\n    return 0;\n}"
    }
  ]
};
