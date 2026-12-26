// Dữ liệu kiến thức Chương 01 - Chương 09 (Ngôn ngữ Lập trình C - HCMUT)
// Tự động tạo và kiểm định JSON hợp lệ 100%, không dùng import/export để mở trực tiếp qua file://
window.CHAPTERS_PART1 = [
  {
    "id": "ch01",
    "number": "Chương 01",
    "group": "Cơ bản về C",
    "title": "Nhập môn Lập trình C",
    "subtitle": "Từ bài toán đến chương trình: kiến trúc máy tính, thuật toán, lưu đồ và chương trình C đầu tiên.",
    "summary": "Chương này xây dựng nền tảng tư duy lập trình: cách máy tính biểu diễn dữ liệu bằng bit/byte và các hệ đếm, quy trình giải quyết bài toán qua lưu đồ thuật toán, cũng như toàn bộ quy trình từ viết mã nguồn C đến biên dịch và chạy thực thi. Bạn sẽ nắm vững cấu trúc chương trình C, 4 kiểu dữ liệu cơ bản, biến, hằng const và thao tác nhập xuất chuẩn với printf/scanf.",
    "objectives": [
      "Trình bày được vai trò của 5 thành phần cơ bản trong máy tính (CPU, bộ nhớ chính, thiết bị nhập, xuất và lưu trữ) và quy trình biên dịch C bằng gcc.",
      "Chuyển đổi và hiểu cách biểu diễn số trong hệ thập phân, nhị phân, bát phân, thập lục phân cùng khái niệm bit, byte và kích thước dữ liệu.",
      "Vẽ và đọc hiểu lưu đồ thuật toán (Flowchart) cho các bài toán tuần tự, rẽ nhánh và lặp cơ bản.",
      "Khai báo biến, hằng số (const), tuân thủ quy tắc đặt tên định danh và phân biệt 4 kiểu dữ liệu cơ bản (int, float, double, char).",
      "Sử dụng thành thạo printf(), scanf() và getchar() với đúng mã định dạng (format specifier) và ký tự thoát (escape sequence)."
    ],
    "sections": [
      {
        "heading": "1. Máy tính, Thuật toán và Kiến trúc cơ bản",
        "content": "<p>Máy tính giải quyết bài toán bằng cách tự động hóa các thao tác lặp đi lặp lại với tốc độ và độ chính xác cực cao, nhưng bản thân máy tính không có trí thông minh riêng — nó chỉ làm chính xác những gì được chỉ dẫn.</p><ul><li><strong>Thuật toán (Algorithm):</strong> Một phương pháp có hệ thống, gồm dãy hữu hạn các bước rõ ràng để giải quyết một bài toán (ví dụ: tìm số lớn nhất trong 5 triệu số, kiểm tra số nguyên tố, tìm đường đi ngắn nhất).</li><li><strong>Chương trình (Program):</strong> Tập hợp các câu lệnh có thứ tự chính xác, cài đặt thuật toán bằng một ngôn ngữ lập trình để máy tính thực thi.</li></ul><p><strong>Mô hình đơn giản của máy tính gồm 5 khối:</strong></p><ul><li><strong>CPU (Central Processing Unit):</strong> Bộ não — nạp (fetch), giải mã (decode) và thực thi (execute) các chỉ thị lệnh.</li><li><strong>Bộ nhớ chính (Main Memory / RAM):</strong> Lưu trữ chương trình và dữ liệu đang được sử dụng.</li><li><strong>Thiết bị nhập (Input):</strong> Bàn phím, chuột, camera đưa dữ liệu vào.</li><li><strong>Thiết bị xuất (Output):</strong> Màn hình, loa, máy in trả kết quả ra.</li><li><strong>Thiết bị lưu trữ (Storage):</strong> Ổ cứng, SSD, USB lưu trữ dữ liệu lâu dài ngay cả khi tắt nguồn.</li></ul><p><strong>Quy trình giải quyết bài toán (5 bước):</strong> (1) Mô tả chính xác bài toán (input/output) → (2) Thiết kế thuật toán / vẽ lưu đồ → (3) Chuyển thành mã nguồn C → (4) Biên dịch thành tệp thực thi → (5) Chạy và kiểm thử với nhiều bộ dữ liệu, đặc biệt là các trường hợp biên (edge cases).</p>",
        "code": "/* Quy trình từ mã nguồn C đến chương trình chạy trên Linux/GCC */\n// Pipeline: C code -> Compiler -> Object code -> Linker (+ libraries) -> Executable\n\n$ gcc hello.c -o hello   // Biên dịch và liên kết tạo tệp thực thi 'hello'\n$ ./hello                // Chạy chương trình\nHello, World!",
        "codeCaption": "Quy trình biên dịch và chạy chương trình C bằng trình biên dịch GCC"
      },
      {
        "heading": "2. Lưu đồ thuật toán (Flowchart)",
        "content": "<p><strong>Lưu đồ thuật toán</strong> dùng một tập ký hiệu đồ họa chuẩn để mô tả các bước xử lý và luồng điều khiển của thuật toán trước khi viết mã nguồn.</p><table><thead><tr><th>Ký hiệu</th><th>Tên gọi</th><th>Ý nghĩa</th><th>Ví dụ</th></tr></thead><tbody><tr><td>Hình bầu dục (Oval)</td><td>Start / Stop</td><td>Đánh dấu điểm bắt đầu hoặc kết thúc thuật toán</td><td>Start, Stop</td></tr><tr><td>Hình bình hành</td><td>Input / Output</td><td>Đọc dữ liệu đầu vào hoặc xuất kết quả ra</td><td>Read a, b / Write S</td></tr><tr><td>Hình chữ nhật</td><td>Process</td><td>Bước tính toán hoặc gán giá trị</td><td>S = a + b + c</td></tr><tr><td>Hình thoi (Diamond)</td><td>Decision</td><td>Điểm kiểm tra điều kiện rẽ nhánh Đúng (Yes) / Sai (No)</td><td>a &gt; b ? hoặc count &lt;= n ?</td></tr><tr><td>Mũi tên</td><td>Flow of Control</td><td>Chỉ thứ tự thực hiện giữa các bước</td><td>Từ bước trước → bước sau</td></tr></tbody></table><p>Ba cấu trúc lưu đồ kinh điển trong slide: <strong>Tuần tự</strong> (tính tổng 3 số), <strong>Rẽ nhánh</strong> (tìm max của 2 số <code>a, b</code>), và <strong>Lặp</strong> (tính giai thừa <code>n!</code> với biến tích lũy <code>factorial = 1</code> và biến đếm <code>count</code> chạy từ 1 đến <code>n</code>).</p>",
        "code": "#include <stdio.h>\n\n/* Cài đặt lưu đồ tính giai thừa n! từ slide Chương 01 */\nint main(void) {\n    int n, count = 1;\n    long long factorial = 1;\n    printf(\"Nhap n: \");\n    scanf(\"%d\", &n);\n    while (count <= n) {          // Khối Decision: count <= n ?\n        factorial = factorial * count;\n        count = count + 1;\n    }\n    printf(\"%d! = %lld\\n\", n, factorial);\n    return 0;\n}",
        "codeCaption": "Chuyển đổi trực tiếp từ lưu đồ tính giai thừa n! sang chương trình C"
      },
      {
        "heading": "3. Hệ đếm, Bit và Byte trong máy tính",
        "content": "<p>Mọi dữ liệu trong máy tính đều được lưu trữ dưới dạng dãy số nhị phân (0 và 1). Để làm việc hiệu quả với phần cứng và lập trình C, cần nắm rõ 4 hệ đếm và đơn vị lưu trữ:</p><ul><li><strong>Thập phân (Base-10):</strong> Chữ số 0–9. Ví dụ: 625 = 6×10² + 2×10¹ + 5×10⁰.</li><li><strong>Nhị phân (Base-2):</strong> Chỉ gồm 0 và 1. Ví dụ: 1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 11₁₀.</li><li><strong>Bát phân (Base-8, ký hiệu <code>%o</code>):</strong> Chữ số 0–7 (mỗi chữ số ứng với 3 bit).</li><li><strong>Thập lục phân (Base-16, ký hiệu <code>%x</code>):</strong> Chữ số 0–9 và A–F. Đây là dạng viết gọn cực tiện của nhị phân vì <strong>mỗi chữ số Hex ứng với đúng 4 bit</strong>.</li></ul><p><strong>Bit và Byte:</strong> 1 <strong>bit</strong> lưu 1 chữ số nhị phân (0 hoặc 1); 1 <strong>byte</strong> = 8 bit (4 byte = 32 bit, 8 byte = 64 bit). Số byte cấp phát quyết định miền giá trị biểu diễn: 1 byte không dấu lưu được 0–255 (2⁸−1); 4 byte không dấu lưu được từ 0 đến 2³²−1. Toán tử <code>sizeof(type)</code> trả về kích thước (tính bằng byte) của kiểu dữ liệu.</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 11;\n    printf(\"Thap phan : %d\\n\", n);  // 11\n    printf(\"Bat phan  : %o\\n\", n);  // 13\n    printf(\"Thap luc  : %x\\n\", n);  // b\n\n    // Kiểm tra kích thước (byte) của các kiểu dữ liệu bằng sizeof\n    printf(\"sizeof(char)   = %zu byte\\n\",  sizeof(char));\n    printf(\"sizeof(int)    = %zu bytes\\n\", sizeof(int));\n    printf(\"sizeof(float)  = %zu bytes\\n\", sizeof(float));\n    printf(\"sizeof(double) = %zu bytes\\n\", sizeof(double));\n    return 0;\n}",
        "codeCaption": "In số ở nhiều hệ cơ số và kiểm tra kích thước kiểu dữ liệu bằng sizeof"
      },
      {
        "heading": "4. Cấu trúc chương trình C, Biến và Truy vết bộ nhớ",
        "content": "<p>Một chương trình C là tập hợp các <strong>hàm (functions)</strong>, trong đó phải có <strong>duy nhất một hàm <code>main()</code></strong> — đây là nơi chương trình luôn bắt đầu thực thi. Các câu lệnh bên trong mỗi hàm chạy tuần tự từ trên xuống dưới.</p><ul><li><code>#include &lt;stdio.h&gt;</code>: Nạp khai báo của thư viện nhập xuất chuẩn (chứa <code>printf</code>, <code>scanf</code>, <code>getchar</code>).</li><li><code>int main(void) { ... return 0; }</code>: Hàm chính trả về <code>0</code> báo hiệu chương trình kết thúc thành công.</li></ul><p><strong>Biến (Variable) và truy vết bộ nhớ:</strong> Biến là một ô nhớ được đặt tên và có một địa chỉ duy nhất trong bộ nhớ. Quy tắc cốt lõi khi truy vết (trace): <strong>tại mỗi thời điểm, một biến chỉ lưu được ĐÚNG MỘT giá trị</strong> — mọi phép gán mới đều <em>ghi đè</em> làm mất giá trị cũ.</p><ul><li><code>int x = 20, y = 15;</code> → <code>x = 20, y = 15</code></li><li><code>x = y + 3;</code> → <code>x = 18</code> (y vẫn giữ nguyên 15)</li><li><code>y = x / 6;</code> → <code>y = 3</code> (chia nguyên 18 / 6, x vẫn là 18)</li></ul>",
        "code": "#include <stdio.h>\n\n// Hàm phụ trợ tính bình phương\nint square(int n) {\n    return n * n;\n}\n\nint main(void) {\n    int x = 10;\n    x = 20;           // Ghi đè: giá trị 10 bị mất, x = 20\n    x = x + 1;        // Đọc x (20), cộng 1 rồi ghi lại: x = 21\n    x = x * 5;        // x = 105\n    printf(\"x = %d, square(5) = %d\\n\", x, square(5));\n    return 0;\n}",
        "codeCaption": "Cấu trúc chương trình có hàm phụ và minh họa ghi đè giá trị biến trong bộ nhớ"
      },
      {
        "heading": "5. Kiểu dữ liệu cơ bản, Quy tắc đặt tên và Từ khóa",
        "content": "<p>Ngôn ngữ C cung cấp <strong>4 kiểu dữ liệu cơ bản</strong>; mọi biến đều phải được khai báo kiểu trước khi sử dụng và có thể khởi tạo giá trị ngay khi khai báo.</p><table><thead><tr><th>Kiểu dữ liệu</th><th>Ý nghĩa</th><th>Kích thước thường gặp</th><th>Đặc điểm / Ví dụ</th></tr></thead><tbody><tr><td><code>int</code></td><td>Số nguyên</td><td>4 byte</td><td>Lưu số nguyên âm/dương, vd: <code>int age = 20;</code></td></tr><tr><td><code>float</code></td><td>Số thực độ chính xác đơn</td><td>4 byte</td><td>~7 chữ số có nghĩa, vd: <code>float pi = 3.14f;</code></td></tr><tr><td><code>double</code></td><td>Số thực độ chính xác kép</td><td>8 byte</td><td>~15 chữ số có nghĩa, vd: <code>double e = 2.718281828;</code></td></tr><tr><td><code>char</code></td><td>Một ký tự đơn</td><td>1 byte</td><td>Đặt trong nháy đơn, vd: <code>char grade = 'A';</code></td></tr></tbody></table><p><strong>Quy tắc đặt tên biến (Identifiers):</strong></p><ul><li>Chỉ gồm chữ cái, chữ số và dấu gạch dưới <code>_</code>; <strong>phải bắt đầu bằng chữ cái hoặc <code>_</code></strong> (không bắt đầu bằng chữ số).</li><li>Không chứa khoảng trắng hay ký tự đặc biệt (<code>-</code>, <code>,</code>, <code>\"</code>...).</li><li><strong>Phân biệt chữ hoa và chữ thường:</strong> <code>max</code> và <code>Max</code> là hai biến hoàn toàn khác nhau.</li><li><strong>Không trùng từ khóa (Keywords):</strong> Các từ dành riêng của C như <code>int</code>, <code>float</code>, <code>if</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>do</code>, <code>struct</code>, <code>union</code>, <code>typedef</code>, <code>enum</code>, <code>void</code>, <code>return</code>, <code>sizeof</code>, <code>break</code>, <code>case</code>...</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    // Các tên biến HỢP LỆ:\n    int i = 1, rank1 = 2, _MAX = 100, class_rank = 5;\n    float pi = 3.14f;\n    double e = 2.718281828;\n    char grade = 'A';\n\n    /* Các khai báo KHÔNG HỢP LỆ (sẽ báo lỗi biên dịch):\n       int 2sqroot;    // Sai: bắt đầu bằng chữ số\n       int my-name;    // Sai: chứa dấu gạch ngang '-'\n       int return;     // Sai: trùng từ khóa của C\n    */\n    printf(\"i=%d, grade=%c, pi=%.2f, e=%.6lf\\n\", i, grade, pi, e);\n    return 0;\n}",
        "codeCaption": "Khai báo 4 kiểu dữ liệu cơ bản và phân biệt tên biến hợp lệ / không hợp lệ"
      },
      {
        "heading": "6. Nhập xuất chuẩn với printf(), scanf() và getchar()",
        "content": "<p>Thư viện <code>&lt;stdio.h&gt;</code> cung cấp bộ hàm nhập xuất định dạng chuẩn qua chuỗi định dạng (format string) chứa các mã đặc tả chuyển đổi (conversion specifiers) và ký tự thoát (escape sequences như <code>\\n</code> xuống dòng, <code>\\t</code> tab, <code>\\\\</code>, <code>\\'</code>, <code>\\\"</code>, <code>\\0</code>).</p><table><thead><tr><th>Mã định dạng</th><th>Kiểu dữ liệu</th><th>Dùng trong <code>printf</code></th><th>Dùng trong <code>scanf</code></th></tr></thead><tbody><tr><td><code>%d</code></td><td><code>int</code></td><td>In số nguyên hệ 10</td><td>Đọc <code>int</code> (cần <code>&amp;var</code>)</td></tr><tr><td><code>%f</code></td><td><code>float</code></td><td>In số thực (<code>%.2f</code>: 2 chữ số thập phân)</td><td>Đọc <code>float</code> (cần <code>&amp;var</code>)</td></tr><tr><td><code>%lf</code></td><td><code>double</code></td><td>In <code>double</code></td><td><strong>Bắt buộc <code>%lf</code></strong> khi đọc <code>double</code></td></tr><tr><td><code>%c</code></td><td><code>char</code></td><td>In 1 ký tự</td><td>Đọc 1 ký tự (kể cả khoảng trắng / <code>\\n</code>!)</td></tr><tr><td><code>%s</code></td><td>Chuỗi ký tự</td><td>In chuỗi</td><td>Đọc 1 từ (dừng ở khoảng trắng)</td></tr></tbody></table><p><strong>Lưu ý quan trọng khi nhập:</strong> <code>scanf()</code> bắt buộc cần toán tử lấy địa chỉ <code>&amp;</code> trước tên biến cơ bản để biết cần ghi dữ liệu vào đâu trong bộ nhớ. Với ký tự đơn, có thể dùng <code>scanf(\" %c\", &amp;c)</code> (có dấu cách trước <code>%c</code> để bỏ qua ký tự trắng/xuống dòng thừa trong bộ đệm) hoặc dùng <code>c = getchar()</code>.</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    float avg;\n    printf(\"Nhap hai so nguyen: \");\n    scanf(\"%d %d\", &a, &b);     // Bắt buộc có toán tử &\n\n    // Chia cho 2.0f để thực hiện phép chia số thực, tránh cắt phần lẻ\n    avg = (a + b) / 2.0f;\n    printf(\"Tong = %d, Trung binh = %.2f\\n\", a + b, avg);\n    return 0;\n}",
        "codeCaption": "Nhập hai số nguyên với scanf và xuất trung bình cộng chính xác 2 chữ số thập phân"
      },
      {
        "heading": "7. Hằng số và Từ khóa const",
        "content": "<p>Khi một đại lượng không bao giờ được phép thay đổi trong suốt chương trình (như thuế suất VAT, số PI, giới hạn tối đa), hãy dùng từ khóa <code>const</code>.</p><ul><li><strong>Biến hằng <code>const</code>:</strong> Ví dụ <code>const int LIMIT = 10;</code>. Mọi thao tác gán lại như <code>LIMIT = 20;</code> sẽ bị trình biên dịch báo lỗi ngay lập tức (compile-time error), giúp tránh sửa nhầm dữ liệu.</li><li><strong>Hằng số nguyên:</strong> Gồm các chữ số kèm dấu tùy chọn (<code>123</code>, <code>-45</code>).</li><li><strong>Hằng số thực:</strong> Dạng thập phân (<code>25.0</code>, <code>-2.234</code>) hoặc ký hiệu khoa học (<code>3.45e23</code> biểu diễn 3.45 × 10²³).</li><li><strong>Hằng ký tự:</strong> Một ký tự đặt trong dấu nháy đơn (<code>'a'</code>, <code>'+'</code>, <code>'\\n'</code>).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    const float VAT_RATE = 0.10f; // Hằng chỉ đọc: thuế 10%\n    int itemCode;\n    double price;\n    char grade;\n\n    printf(\"Nhap ma hang, gia va hang (vd: 101 250.5 A): \");\n    scanf(\"%d %lf %c\", &itemCode, &price, &grade);\n\n    double total = price * (1.0 + VAT_RATE);\n    // Dùng %% để in ra một ký tự '%' trong printf\n    printf(\"Mat hang #%d gia %.2lf sau %.0f%% VAT (hang %c)\\n\",\n           itemCode, total, VAT_RATE * 100, grade);\n    return 0;\n}",
        "codeCaption": "Sử dụng const và đọc đồng thời nhiều kiểu dữ liệu hỗn hợp trong một lệnh scanf"
      }
    ],
    "pitfalls": [
      "Quên toán tử lấy địa chỉ & trong scanf(\"%d\", a) thay vì scanf(\"%d\", &a): gây lỗi truy cập bộ nhớ (Segmentation Fault) hoặc hành vi không xác định.",
      "Thực hiện phép chia hai số nguyên (a + b) / 2 rồi gán cho biến float: C chia nguyên cắt bỏ phần thập phân trước (ví dụ 5 / 2 = 2) rồi mới đổi sang 2.0. Phải viết (a + b) / 2.0f.",
      "Lỗi trôi lệnh / nuốt ký tự khi dùng scanf(\"%c\", &c) sau một lệnh scanf số: %c đọc ngay ký tự xuống dòng '\\n' còn sót trong bộ đệm nhập. Khắc phục bằng dấu cách trước %c: scanf(\" %c\", &c).",
      "Dùng nhầm %f thay vì %lf trong scanf() khi đọc biến kiểu double: dữ liệu đọc vào sẽ bị sai hoàn toàn.",
      "Đặt tên biến sai quy tắc (bắt đầu bằng số như 2sqroot, chứa dấu gạch ngang my-name, trùng từ khóa C) hoặc nhầm lẫn chữ hoa/thường (max khác Max)."
    ],
    "exercises": [
      {
        "prompt": "Nhập bán kính r của hình tròn (số thực double), tính và in ra chu vi và diện tích hình tròn với 2 chữ số thập phân (dùng const double PI = 3.14159).",
        "hint": "Dùng %lf để đọc bán kính r. Chu vi C = 2 * PI * r, diện tích S = PI * r * r. Dùng %.2lf để in 2 chữ số sau dấu phẩy.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    const double PI = 3.14159;\n    double r, circumference, area;\n\n    printf(\"Nhap ban kinh hinh tron: \");\n    scanf(\"%lf\", &r);\n\n    circumference = 2.0 * PI * r;\n    area = PI * r * r;\n\n    printf(\"Chu vi    = %.2lf\\n\", circumference);\n    printf(\"Dien tich = %.2lf\\n\", area);\n    return 0;\n}"
      },
      {
        "prompt": "Viết chương trình nhập nhiệt độ theo độ C (Celsius) và chuyển đổi sang độ F (Fahrenheit) theo công thức F = C * 9 / 5 + 32.",
        "hint": "Cẩn thận bẫy chia nguyên: nếu viết (9 / 5) * C thì 9 / 5 = 1! Hãy viết C * 9.0 / 5.0 + 32.0 để đảm bảo phép chia số thực.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    double c, f;\n    printf(\"Nhap nhiet do (do C): \");\n    scanf(\"%lf\", &c);\n\n    f = c * 9.0 / 5.0 + 32.0;   // Dùng 9.0 và 5.0 tránh chia nguyên\n    printf(\"%.2lf do C = %.2lf do F\\n\", c, f);\n    return 0;\n}"
      },
      {
        "prompt": "Nhập 3 số nguyên a, b, c. Tính và in ra tổng (số nguyên) và giá trị trung bình cộng (số thực làm tròn 2 chữ số thập phân).",
        "hint": "Tính sum = a + b + c, sau đó tính trung bình bằng sum / 3.0 để thúc đẩy phép chia sang kiểu số thực.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c, sum;\n    double avg;\n\n    printf(\"Nhap 3 so nguyen a, b, c: \");\n    scanf(\"%d %d %d\", &a, &b, &c);\n\n    sum = a + b + c;\n    avg = sum / 3.0;\n\n    printf(\"Tong = %d\\n\", sum);\n    printf(\"Trung binh = %.2lf\\n\", avg);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch02",
    "number": "Chương 02",
    "group": "Cơ bản về C",
    "title": "Toán tử và Biểu thức",
    "subtitle": "Bổ từ kiểu, mã ASCII, các nhóm toán tử, độ ưu tiên, ép kiểu và thư viện toán học math.h.",
    "summary": "Chương 02 đi sâu vào cách C tính toán biểu thức: mở rộng kiểu dữ liệu bằng qualifiers, bản chất số nguyên 1 byte của ký tự (ASCII), sự khác biệt giữa chia nguyên và chia thực, cũng như cơ chế ép kiểu ngầm định và tường minh. Bạn cũng sẽ nắm chắc bảng độ ưu tiên toán tử, toán tử tăng/giảm tiền tố-hậu tố và cách dùng thư viện math.h.",
    "objectives": [
      "Sử dụng đúng các bổ từ kiểu dữ liệu (short, long, signed, unsigned) và hậu tố hằng số (L, U, F).",
      "Hiểu bản chất ký tự là số nguyên 1 byte theo bảng mã ASCII và phân biệt hằng ký tự 'T' với chuỗi \"T\".",
      "Phân biệt phép chia nguyên, chia thực, chia hỗn hợp và áp dụng đúng ép kiểu tường minh (typecasting).",
      "Tính đúng giá trị biểu thức phức tạp dựa trên bảng độ ưu tiên, tính kết hợp và sự khác nhau giữa ++n với n++.",
      "Vận dụng toán tử quan hệ, toán tử logic (&&, ||, !) và liên kết thư viện toán học <math.h> (-lm)."
    ],
    "sections": [
      {
        "heading": "1. Bổ từ kiểu (Qualifiers), Hằng số và Mã ASCII",
        "content": "<p>Bốn kiểu cơ bản có thể tinh chỉnh bằng các <strong>bổ từ (qualifiers)</strong>: <code>short</code> (<code>short int</code> thường 2 byte), <code>long</code> (<code>long int</code> ít nhất 4 byte), <code>signed</code> (có dấu) và <code>unsigned</code> (không dấu, luôn ≥ 0, áp dụng cho <code>int</code> và <code>char</code>).</p><ul><li><strong>Hậu tố hằng:</strong> <code>1234L</code> (long), <code>10U</code> (unsigned), <code>3.14F</code> (float literal thay vì mặc định double).</li><li><strong>Phân biệt <code>'T'</code> và <code>\"T\"</code>:</strong> <code>'T'</code> là hằng ký tự đơn có giá trị nguyên (84 trong ASCII); <code>\"T\"</code> là hằng chuỗi gồm 2 phần tử <code>char</code>: <code>'T'</code> và ký tự kết thúc <code>'\\0'</code>.</li><li><strong>Ký tự là số nguyên nhỏ (ASCII):</strong> Mỗi <code>char</code> lưu mã ASCII 1 byte: <code>'0'..'9'</code> là <strong>48..57</strong>; <code>'A'..'Z'</code> là <strong>65..90</strong>; <code>'a'..'z'</code> là <strong>97..122</strong> (chữ thường hơn chữ hoa đúng 32 đơn vị).</li><li><strong>Giá trị vs Địa chỉ (l-value &amp; r-value):</strong> Tên biến trong biểu thức đại diện cho <em>giá trị</em>; <code>&amp;var</code> đại diện cho <em>địa chỉ</em>. Vế trái phép gán (l-value) phải là vùng nhớ sửa đổi được.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    short int a = 32000;        // Thường chiếm 2 byte\n    unsigned int c = 10U;       // Luôn >= 0\n    float f = 3.14F;            // Hằng float\n\n    char var = 'A';\n    // In cùng 1 biến char dưới dạng ký tự và mã ASCII nguyên\n    printf(\"Ky tu: %c, Ma ASCII: %d\\n\", var, var);   // A 65\n    printf(\"Chu thuong tuong ung: %c\\n\", var + 32); // a\n\n    int val = 100;\n    printf(\"Gia tri = %d, Dia chi = %p\\n\", val, (void *)&val);\n    return 0;\n}",
        "codeCaption": "Bổ từ kiểu, biểu diễn mã ASCII của char và in địa chỉ bộ nhớ bằng %p"
      },
      {
        "heading": "2. Toán tử số học và Ba chế độ tính toán",
        "content": "<p>Năm toán tử số học cơ bản: <code>+</code> (cộng), <code>-</code> (trừ), <code>*</code> (nhân), <code>/</code> (chia), <code>%</code> (chia lấy dư — modulo). Đặc biệt, <strong>toán tử <code>%</code> CHỈ dùng được cho toán hạng kiểu số nguyên</strong>.</p><ul><li><strong>Số học nguyên (Integer arithmetic):</strong> Cả hai toán hạng là số nguyên → kết quả là số nguyên, phần thập phân bị cắt bỏ thẳng (ví dụ: <code>23 / 5 = 4</code>, <code>23 % 5 = 3</code>).</li><li><strong>Số học thực (Real arithmetic):</strong> Cả hai toán hạng là số thực → kết quả là số thực, có thể có sai số làm tròn dấu phẩy động (ví dụ <code>1.0 / 6.0 * 6.0 ≈ 0.9999...</code>).</li><li><strong>Số học hỗn hợp (Mixed-mode arithmetic):</strong> Một toán hạng nguyên, một toán hạng thực → số nguyên được tự động chuyển sang số thực trước khi tính (<code>23.0 / 5 = 4.6</code>).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 23, y = 5;\n    printf(\"x+y=%d, x-y=%d, x*y=%d\\n\", x + y, x - y, x * y);\n    printf(\"Chia nguyen: %d, Chia du: %d\\n\", x / y, x % y); // 4 và 3\n    printf(\"Chia thuc  : %.2f\\n\", 23.0 / 5.0);             // 4.60\n    return 0;\n}",
        "codeCaption": "Minh họa 5 toán tử số học và sự khác biệt giữa chia nguyên với chia thực"
      },
      {
        "heading": "3. Ép kiểu ngầm định (Implicit) và Tường minh (Typecasting)",
        "content": "<p>Khi hai toán hạng có kiểu khác nhau, C tự động <strong>ép kiểu ngầm định</strong> bằng cách nâng kiểu hẹp hơn lên kiểu rộng hơn (ví dụ <code>int</code> → <code>float</code> → <code>double</code>). Tuy nhiên, phép ép kiểu ngầm định chỉ xảy ra <em>tại từng phép toán</em>, không nhìn trước vế trái của phép gán!</p><p><strong>Bẫy kinh điển:</strong> Với <code>int a = 32, b = 5; float z;</code>, câu lệnh <code>z = a / b;</code> sẽ tính <code>a / b</code> bằng phép chia nguyên TRƯỚC (cho <code>6</code>), rồi mới đổi <code>6</code> thành <code>6.0</code> gán vào <code>z</code> — <strong>không phải 6.4</strong>!</p><p><strong>Ép kiểu tường minh (Typecasting):</strong> Dùng toán tử một ngôi <code>(tên_kiểu) biểu_thức</code> để ép giá trị biểu thức sang kiểu mong muốn trước khi tính toán: <code>z = ((float) a) / b;</code> sẽ cho đúng <code>6.4</code>. Lưu ý: ép kiểu cẩn trọng vì trình biên dịch thường không cảnh báo khi ép mất dữ liệu.</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 32, b = 5;\n    float z_wrong = a / b;             // Chia nguyên trước -> 6.0 (SAI!)\n    float z_right = ((float) a) / b;   // Ép a thành float trước -> 6.4 (ĐÚNG)\n    double z_trick = a / 5.0;          // Cách gọn khi chia cho hằng số thực\n\n    printf(\"z_wrong = %.2f\\n\", z_wrong);\n    printf(\"z_right = %.2f\\n\", z_right);\n    printf(\"z_trick = %.2lf\\n\", z_trick);\n    return 0;\n}",
        "codeCaption": "So sánh kết quả chia nguyên bị gán nhầm vào float và cách ép kiểu tường minh đúng"
      },
      {
        "heading": "4. Toán tử gán, Gán mở rộng và Tăng/Giảm (++, --)",
        "content": "<p>Trong C, <strong>phép gán bản thân nó là một biểu thức có giá trị</strong> (chính là giá trị vừa được gán cho vế trái), và có tính kết hợp từ <strong>phải sang trái</strong>. Vì vậy có thể viết chuỗi gán <code>a = b = c = 5;</code> (gán <code>c = 5</code> trước, rồi <code>b</code>, rồi <code>a</code>), hay biểu thức đặc biệt <code>a = 3 &amp;&amp; (b = 4);</code> (<code>b</code> thành 4, <code>3 &amp;&amp; 4</code> là đúng nên <code>a</code> thành 1).</p><ul><li><strong>Toán tử gán mở rộng:</strong> <code>a += b</code> tương đương <code>a = a + b</code>; tương tự cho <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>.</li><li><strong>Tăng/giảm tiền tố (<code>++n</code>, <code>--n</code>):</strong> Thay đổi giá trị của <code>n</code> <strong>TRƯỚC</strong> khi đem giá trị đó vào biểu thức.</li><li><strong>Tăng/giảm hậu tố (<code>n++</code>, <code>n--</code>):</strong> Dùng giá trị hiện tại của <code>n</code> vào biểu thức <strong>TRƯỚC</strong>, sau đó mới tăng/giảm <code>n</code>.</li><li><strong>Cảnh báo Undefined Behavior:</strong> Không bao giờ sửa đổi cùng một biến nhiều lần trong cùng một biểu thức như <code>a++ - ++a</code> hay <code>printf(\"%d %d\", x++, ++x)</code> vì thứ tự đánh giá không được chuẩn C xác định!</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 13, a2 = 13;\n    int x1 = 5 + ++a;   // Tăng a lên 14 trước -> x1 = 5 + 14 = 19, a = 14\n    int x2 = 5 + a2++;  // Dùng a2 = 13 trước -> x2 = 5 + 13 = 18, sau đó a2 = 14\n    printf(\"Tien to: x1=%d, a=%d\\n\", x1, a);\n    printf(\"Hau to : x2=%d, a2=%d\\n\", x2, a2);\n\n    int p, q, r;\n    p = q = r = 5;      // Kết hợp phải sang trái\n    p += 7;             // p = 12\n    printf(\"p=%d, (q=3) co gia tri=%d\\n\", p, (q = 3));\n    return 0;\n}",
        "codeCaption": "Phân biệt ++a (tiền tố) với a++ (hậu tố) và phép gán dưới dạng biểu thức"
      },
      {
        "heading": "5. Toán tử quan hệ và Toán tử logic",
        "content": "<p><strong>Toán tử quan hệ:</strong> <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>, <code>==</code> (bằng), <code>!=</code> (khác). Kết quả so sánh là <code>0</code> (sai — false) hoặc giá trị khác 0, cụ thể là <code>1</code> (đúng — true). Nếu hai vế là biểu thức, chúng được tính xong hoàn toàn trước khi so sánh.</p><p><strong>Toán tử logic:</strong></p><ul><li><code>!</code> (NOT — một ngôi): Đảo chân trị (đúng thành 0, sai thành 1).</li><li><code>&amp;&amp;</code> (AND): Chỉ đúng khi <strong>CẢ HAI</strong> vế đều đúng.</li><li><code>||</code> (OR): Đúng khi <strong>ÍT NHẤT MỘT</strong> vế đúng.</li></ul><p><strong>Bẫy logic cực hay thi:</strong> Diễn đạt câu \"<code>a</code> không phải là 2 và cũng không phải là 3\" phải viết là <code>(a != 2) &amp;&amp; (a != 3)</code>. Nếu viết nhầm thành <code>(a != 2) || (a != 3)</code> thì biểu thức <strong>luôn luôn đúng</strong> với mọi giá trị của <code>a</code>!</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int i = 7;\n    float f = 5.5f;\n    char c = 'w';\n\n    printf(\"10 > 20 la %d\\n\", 10 > 20);                     // 0 (sai)\n    printf(\"(i>=6) && (c=='w') la %d\\n\", (i>=6) && (c=='w')); // 1 (đúng)\n    printf(\"(f<11) && (i>=100) la %d\\n\", (f<11) && (i>=100)); // 0 (sai)\n\n    int a = 2;\n    // Kiểm tra a khác 2 và khác 3 (phải dùng &&, KHÔNG dùng ||)\n    printf(\"a khac 2 va 3? %d\\n\", (a != 2) && (a != 3));    // 0\n    return 0;\n}",
        "codeCaption": "Đánh giá biểu thức quan hệ, biểu thức logic và bẫy điều kiện phủ định"
      },
      {
        "heading": "6. Bảng Độ ưu tiên và Tính kết hợp của Toán tử",
        "content": "<p>Khi một biểu thức có nhiều toán tử mà không có ngoặc đơn <code>()</code>, C áp dụng <strong>độ ưu tiên (precedence)</strong> để quyết định toán tử nào tính trước, và <strong>tính kết hợp (associativity)</strong> cho các toán tử cùng mức ưu tiên. Mẹo thi: luôn dùng ngoặc đơn <code>()</code> để làm rõ ý định khi biểu thức phức tạp.</p><table><thead><tr><th>Thứ tự (Cao → Thấp)</th><th>Nhóm toán tử</th><th>Tính kết hợp</th></tr></thead><tbody><tr><td>1 (Cao nhất)</td><td>Ngoặc đơn <code>()</code>, hậu tố <code>++</code> <code>--</code></td><td>Trái → Phải</td></tr><tr><td>2</td><td>Tiền tố <code>++</code> <code>--</code>, âm một ngôi <code>-</code>, <code>!</code>, <code>&amp;</code>, ép kiểu <code>(type)</code></td><td>Phải → Trái</td></tr><tr><td>3</td><td>Nhân, chia, chia dư: <code>*</code> <code>/</code> <code>%</code></td><td>Trái → Phải</td></tr><tr><td>4</td><td>Cộng, trừ: <code>+</code> <code>-</code></td><td>Trái → Phải</td></tr><tr><td>5</td><td>So sánh thứ tự: <code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code></td><td>Trái → Phải</td></tr><tr><td>6</td><td>So sánh bằng/khác: <code>==</code> <code>!=</code></td><td>Trái → Phải</td></tr><tr><td>7</td><td>Logic VÀ: <code>&amp;&amp;</code></td><td>Trái → Phải</td></tr><tr><td>8</td><td>Logic HOẶC: <code>||</code></td><td>Trái → Phải</td></tr><tr><td>9 (Thấp nhất)</td><td>Gán: <code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code></td><td>Phải → Trái</td></tr></tbody></table><p>Ví dụ phân nhóm: <code>a + b*c - d/e</code> được nhóm thành <code>(a + (b*c)) - (d/e)</code>; còn <code>a - b + c - d</code> kết hợp trái sang phải thành <code>((a - b) + c) - d</code>.</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 2, b = 3, c = 4, d = 10, e = 5;\n    // Tương đương: (a + (b * c)) - (d / e) = (2 + 12) - 2 = 12\n    int r = a + b * c - d / e;\n    printf(\"r = %d\\n\", r);\n\n    // Tương đương: ((a - b) + c) - d = ((2 - 3) + 4) - 10 = -7\n    int r2 = a - b + c - d;\n    printf(\"r2 = %d\\n\", r2);\n    return 0;\n}",
        "codeCaption": "Phân tích thứ tự tính toán theo bảng độ ưu tiên và tính kết hợp"
      },
      {
        "heading": "7. Câu lệnh, Khối lệnh và Thư viện Toán học <math.h>",
        "content": "<p>Một biểu thức kết thúc bằng dấu chấm phẩy <code>;</code> tạo thành một <strong>câu lệnh (statement)</strong>. Cặp ngoặc nhọn <code>{ }</code> gom nhiều câu lệnh thành một <strong>khối lệnh (compound block)</strong>.</p><p>Thư viện <code>&lt;math.h&gt;</code> cung cấp sẵn các hàm toán học chuẩn như <code>sqrt()</code> (căn bậc hai), <code>pow(base, exp)</code> (lũy thừa), <code>sin()</code>, <code>cos()</code>, <code>log()</code>, <code>ceil()</code> (làm tròn lên), <code>floor()</code> (làm tròn xuống) — tất cả đều trả về kiểu <code>double</code>.</p><p><strong>Lưu ý biên dịch:</strong> Khi dùng <code>#include &lt;math.h&gt;</code> trên Linux/GCC, phải thêm cờ liên kết thư viện toán học <code>-lm</code> ở cuối lệnh: <code>gcc prog.c -o prog -lm</code>.</p>",
        "code": "#include <stdio.h>\n#include <math.h>\n\n/* Tính diện tích tam giác bằng công thức Heron */\n// Biên dịch trên Linux: gcc heron.c -o heron -lm\nint main(void) {\n    double a, b, c, s, area;\n    printf(\"Nhap 3 canh tam giac: \");\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n\n    s = (a + b + c) / 2.0;   // Nửa chu vi\n    area = sqrt(s * (s - a) * (s - b) * (s - c));\n    printf(\"Nua chu vi = %.2lf, Dien tich = %.2lf\\n\", s, area);\n    return 0;\n}",
        "codeCaption": "Ứng dụng hàm sqrt() từ <math.h> tính diện tích tam giác theo công thức Heron"
      }
    ],
    "pitfalls": [
      "Viết float z = a / b; khi a và b là int: C chia nguyên trước rồi mới ép sang float nên mất phần thập phân. Phải ép ít nhất một toán hạng trước khi chia: ((float)a) / b.",
      "Sửa đổi cùng một biến nhiều lần trong một biểu thức hoặc đối số hàm như printf(\"%d %d %d\", x++, ++x, x) hay a++ - ++a: gây Undefined Behavior (kết quả phụ thuộc trình biên dịch, sai về nguyên tắc).",
      "Dùng toán tử chia lấy dư % cho số thực float/double: gây lỗi biên dịch vì % chỉ chấp nhận toán hạng nguyên.",
      "Viết sai điều kiện phủ định: dùng (a != 2) || (a != 3) thay vì (a != 2) && (a != 3) khiến biểu thức luôn trả về 1 (đúng) với mọi a.",
      "Quên thêm cờ -lm khi biên dịch chương trình sử dụng <math.h> trên GCC/Linux (gây lỗi undefined reference to 'sqrt' hoặc 'pow')."
    ],
    "exercises": [
      {
        "prompt": "Hoán đổi giá trị hai số nguyên a và b mà KHÔNG dùng biến phụ thứ ba (dùng phép cộng/trừ hoặc toán tử XOR).",
        "hint": "Cách cộng/trừ: a = a + b; b = a - b; a = a - b;. Cách XOR (an toàn tránh tràn số): a ^= b; b ^= a; a ^= b;.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    printf(\"Nhap a va b: \");\n    scanf(\"%d %d\", &a, &b);\n\n    // Hoán đổi không dùng biến tạm bằng cộng/trừ\n    a = a + b;\n    b = a - b;\n    a = a - b;\n\n    printf(\"Sau hoan doi: a = %d, b = %d\\n\", a, b);\n    return 0;\n}"
      },
      {
        "prompt": "Nhập tổng số giây (số nguyên không âm) và chuyển đổi sang định dạng hh:mm:ss.",
        "hint": "Số giờ = total / 3600; phần dư = total % 3600; số phút = rem / 60; số giây = rem % 60. Dùng %02d để in đủ 2 chữ số có số 0 đứng trước.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int total, h, m, s;\n    printf(\"Nhap tong so giay: \");\n    scanf(\"%d\", &total);\n\n    h = total / 3600;\n    m = (total % 3600) / 60;\n    s = total % 60;\n\n    printf(\"Ket qua: %02d:%02d:%02d\\n\", h, m, s);\n    return 0;\n}"
      },
      {
        "prompt": "Nhập số tiền gốc (principal), lãi suất hàng năm theo % (rate) và số năm (years). Tính và in ra tiền lãi đơn và tổng tiền theo lãi kép (dùng pow()).",
        "hint": "Lãi đơn = P * r * t / 100.0. Tổng tiền lãi kép A = P * pow(1.0 + r / 100.0, t). Nhớ #include <math.h> và biên dịch với -lm.",
        "solutionCode": "#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double principal, rate, years;\n    printf(\"Nhap tien goc, lai suat (%%/nam), so nam: \");\n    scanf(\"%lf %lf %lf\", &principal, &rate, &years);\n\n    double simpleInterest = principal * rate * years / 100.0;\n    double compoundAmount = principal * pow(1.0 + rate / 100.0, years);\n\n    printf(\"Tien lai don       : %.2lf\\n\", simpleInterest);\n    printf(\"Tong tien lai kep  : %.2lf\\n\", compoundAmount);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch03",
    "number": "Chương 03",
    "group": "Cơ bản về C",
    "title": "Câu lệnh Điều kiện",
    "subtitle": "Rẽ nhánh luồng thực thi với if, if-else, else-if, toán tử ba ngôi ?: và switch-case.",
    "summary": "Chương 03 trình bày toàn bộ cấu trúc rẽ nhánh trong C giúp chương trình ra quyết định dựa trên điều kiện logic. Bên cạnh cú pháp if-else và switch-case, bạn sẽ nắm vững những cạm bẫy phổ biến nhất trong đề thi như lỗi dangling-else, nhầm dấu = với ==, và cơ chế fall-through khi thiếu break.",
    "objectives": [
      "Hiểu quy tắc chân trị trong C (0 là sai, mọi giá trị khác 0 là đúng) và viết đúng cú pháp if, if-else, chuỗi else-if.",
      "Nhận diện và khắc phục triệt để bài toán Dangling-Else khi lồng ghép các câu lệnh if-else.",
      "Sử dụng linh hoạt toán tử điều kiện ba ngôi (?:) và phòng tránh lỗi nhầm lẫn giữa phép gán (=) và so sánh bằng (==).",
      "Thiết kế cấu trúc switch-case chuẩn xác, phân biệt fall-through có chủ đích với lỗi quên break và sử dụng default.",
      "Giải quyết các bài toán rẽ nhánh kinh điển như kiểm tra năm nhuận, phân loại điểm, tìm min/số lớn thứ hai của 3 số."
    ],
    "sections": [
      {
        "heading": "1. Biểu thức điều kiện và Câu lệnh if",
        "content": "<p>Câu lệnh điều kiện cho phép chương trình chọn thực thi các nhánh lệnh khác nhau tùy thuộc biểu thức điều kiện đúng hay sai. Trong C, <strong>giá trị bằng đúng <code>0</code> là sai (false), mọi giá trị khác <code>0</code> là đúng (true)</strong>.</p><ul><li>Cú pháp: <code>if (expression) statement;</code> hoặc <code>if (expression) { khối lệnh }</code>.</li><li><strong>Thụt lề (Indentation)</strong> chỉ giúp con người đọc mã dễ hơn, <em>không ảnh hưởng đến logic thực thi của C</em>. Nếu không có cặp ngoặc nhọn <code>{ }</code>, chỉ duy nhất một câu lệnh kế tiếp thuộc về <code>if</code>.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int age = 18, height = 6, marks = 92;\n\n    if ((age == 18) && (height > 5)) {\n        printf(\"Du dieu kien tham gia\\n\");\n    }\n    if (marks >= 90) {\n        printf(\"Dat loai Xuat sac\\n\");\n    }\n    return 0;\n}",
        "codeCaption": "Câu lệnh if kiểm tra điều kiện đơn và điều kiện kết hợp với khối ngoặc nhọn"
      },
      {
        "heading": "2. Câu lệnh if-else và Chuỗi else-if đa nhánh",
        "content": "<p><code>if-else</code> chọn chính xác 1 trong 2 nhánh. Khi có nhiều mức phân loại, ta nối tiếp thành chuỗi <code>if ... else if ... else</code>.</p><ul><li><strong>Nguyên tắc quan trọng:</strong> Trong một chuỗi <code>else-if</code>, <strong>chỉ khối lệnh ứng với điều kiện ĐẦU TIÊN đúng được thực thi</strong>, các nhánh phía sau bị bỏ qua hoàn toàn dù điều kiện của chúng cũng có thể đúng.</li><li><strong>Ví dụ tìm min của 3 số <code>x, y, z</code>:</strong> Chỉ cần 2 phép so sánh: trước tiên tìm <code>min</code> của <code>x</code> và <code>y</code>, sau đó so sánh <code>z</code> với <code>min</code>.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int marks = 85;\n    // Chỉ nhánh đầu tiên thỏa mãn (marks >= 80) được chạy -> in B\n    if (marks >= 90)      printf(\"Xep loai: A\\n\");\n    else if (marks >= 80) printf(\"Xep loai: B\\n\");\n    else if (marks >= 70) printf(\"Xep loai: C\\n\");\n    else                  printf(\"Ket qua: Khong dat\\n\");\n\n    // Tìm số nhỏ nhất trong 3 số chỉ với 2 phép so sánh\n    int x = 12, y = 7, z = 9;\n    int min = (x < y) ? x : y;\n    if (z < min) min = z;\n    printf(\"So nho nhat = %d\\n\", min);\n    return 0;\n}",
        "codeCaption": "Phân loại điểm bằng chuỗi else-if và tìm min của 3 số"
      },
      {
        "heading": "3. if-else lồng nhau và Bài toán Dangling-Else",
        "content": "<p>Khi lồng một câu lệnh <code>if</code> bên trong một <code>if</code> khác mà số lượng <code>else</code> ít hơn số <code>if</code>, sự mơ hồ gọi là <strong>Dangling-Else</strong> sẽ xuất hiện.</p><ul><li><strong>Quy tắc của C:</strong> Một mệnh đề <code>else</code> luôn tự động gắn với câu lệnh <strong><code>if</code> gần nhất trước đó chưa có <code>else</code></strong>, bất chấp cách thụt lề!</li><li><strong>Ví dụ bẫy PASSED/FAILED:</strong> Yêu cầu in <code>PASSED</code> nếu 60 ≤ m ≤ 100, in <code>FAILED</code> nếu m &lt; 60, không in gì nếu m &gt; 100. Nếu viết <code>if (m &gt;= 60) if (m &lt;= 100) printf(\"PASSED\"); else printf(\"FAILED\");</code> thì <code>else</code> lại bám vào <code>if (m &lt;= 100)</code> — khiến <code>m = 150</code> bị in nhầm thành <code>FAILED</code>!</li><li><strong>Giải pháp chuẩn:</strong> Luôn bọc cặp ngoặc nhọn <code>{ }</code> rõ ràng cho các nhánh lồng nhau.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int m = 150;\n\n    // CÁCH ĐÚNG: bọc if bên trong bằng { } để else gắn đúng với if (m >= 60)\n    if (m >= 60) {\n        if (m <= 100)\n            printf(\"PASSED\\n\");\n    } else {\n        printf(\"FAILED\\n\");\n    }\n    // Với m = 150, chương trình không in gì (đúng yêu cầu)\n    return 0;\n}",
        "codeCaption": "Khắc phục lỗi Dangling-Else bằng cách dùng ngoặc nhọn tường minh"
      },
      {
        "heading": "4. Toán tử ba ngôi (?:) và Bẫy nhầm = với ==",
        "content": "<p><strong>Toán tử điều kiện ba ngôi <code>expr1 ? expr2 : expr3</code>:</strong> Đánh giá <code>expr1</code> trước; nếu khác 0 thì trả về kết quả <code>expr2</code>, ngược lại trả về <code>expr3</code>. Rất gọn khi gán giá trị hoặc nhúng trực tiếp vào lệnh <code>printf</code> (ví dụ <code>printf(\"%c\", (i % 10 == 9) ? '\\n' : ' ');</code>).</p><p><strong>Bẫy kinh điển <code>=</code> (gán) vs <code>==</code> (so sánh bằng):</strong></p><ul><li>Viết nhầm <code>if (age = 18)</code> thường <strong>KHÔNG gây lỗi biên dịch</strong>. Nó gán đè <code>18</code> vào <code>age</code>, biểu thức trả về giá trị <code>18</code> (khác 0 → đúng) nên thân <code>if</code> luôn chạy!</li><li><strong>Mẹo phòng thủ:</strong> Viết hằng số ở vế trái như <code>if (18 == age)</code> — nếu gõ nhầm thành <code>18 = age</code>, trình biên dịch sẽ báo lỗi cú pháp ngay lập tức.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 7, b = 3;\n    int maxVal = (a > b) ? a : b;     // maxVal = 7\n    printf(\"Max = %d\\n\", maxVal);\n\n    int score = 78;\n    // Xếp loại điểm gọn bằng chuỗi toán tử ba ngôi\n    char grade = (score >= 90) ? 'A' :\n                 (score >= 75) ? 'B' :\n                 (score >= 60) ? 'C' : 'F';\n    printf(\"Grade = %c\\n\", grade);\n\n    int age = 18;\n    if (18 == age) {                  // Đúng: so sánh bằng ==\n        printf(\"Du tuoi bau cu!\\n\");\n    }\n    return 0;\n}",
        "codeCaption": "Dùng toán tử ba ngôi ?: và phòng tránh lỗi nhầm = với =="
      },
      {
        "heading": "5. Câu lệnh switch-case, break và Fall-through",
        "content": "<p><code>switch (expr)</code> kiểm tra một biểu thức <strong>kiểu số nguyên (hoặc <code>char</code>)</strong> với danh sách các nhãn hằng <code>case</code> phân biệt.</p><ul><li><strong>Cơ chế rơi xuyên (Fall-through):</strong> Khi tìm thấy nhãn <code>case</code> khớp, chương trình chạy từ đó và <strong>tiếp tục trôi xuống tất cả các <code>case</code> bên dưới</strong> cho đến khi gặp <code>break;</code> hoặc hết khối <code>switch</code>.</li><li><strong>Tận dụng fall-through có chủ đích:</strong> Gom nhiều nhãn cùng xử lý, ví dụ <code>case 'r': case 'R': printf(\"RED\"); break;</code> hoặc chuẩn hóa trước bằng <code>toupper(c)</code> (trong <code>&lt;ctype.h&gt;</code>).</li><li><strong>Nhánh <code>default</code>:</strong> Không bắt buộc, chạy khi không có nhãn <code>case</code> nào khớp (thường đặt cuối cùng).</li></ul>",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    char c;\n    printf(\"Nhap ma mau (R/G/B): \");\n    scanf(\" %c\", &c);\n\n    switch (toupper(c)) {\n        case 'R':\n            printf(\"Mau DO (RED)\\n\");\n            break;   // Thoát khỏi switch, tránh rơi xuống 'G'\n        case 'G':\n            printf(\"Mau XANH LA (GREEN)\\n\");\n            break;\n        case 'B':\n            printf(\"Mau XANH DUONG (BLUE)\\n\");\n            break;\n        default:\n            printf(\"Mau khac (OTHER)\\n\");\n    }\n    return 0;\n}",
        "codeCaption": "Dùng switch-case kết hợp toupper() và break để xử lý lựa chọn ký tự"
      },
      {
        "heading": "6. Ví dụ tổng hợp: Năm nhuận và Số lớn thứ hai của 3 số",
        "content": "<p>Hai bài toán rẽ nhánh kinh điển xuất hiện thường xuyên trong bài tập thực hành và đề kiểm tra:</p><ul><li><strong>Kiểm tra năm nhuận:</strong> Một năm là năm nhuận nếu <em>(chia hết cho 4 VÀ không chia hết cho 100) HOẶC (chia hết cho 400)</em>: <code>(year % 4 == 0 &amp;&amp; year % 100 != 0) || (year % 400 == 0)</code>.</li><li><strong>Tìm số lớn thứ hai (second maximum) của 3 số <code>x, y, z</code>:</strong> Trước tiên xác định người dẫn đầu <code>fmax</code> và á quân <code>smax</code> giữa <code>x</code> và <code>y</code>; sau đó cho <code>z</code> lần lượt thách đấu <code>fmax</code> rồi <code>smax</code>.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int year = 2024;\n    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)\n        printf(\"%d la nam nhuan\\n\", year);\n    else\n        printf(\"%d KHONG la nam nhuan\\n\", year);\n\n    // Tìm số lớn nhất (fmax) và lớn thứ hai (smax) trong 3 số\n    int x = 15, y = 28, z = 21, fmax, smax;\n    if (x > y) { fmax = x; smax = y; }\n    else       { fmax = y; smax = x; }\n\n    if (z > fmax)      { smax = fmax; fmax = z; }\n    else if (z > smax) { smax = z; }\n\n    printf(\"Lon nhat = %d, Lon thu hai = %d\\n\", fmax, smax);\n    return 0;\n}",
        "codeCaption": "Kiểm tra năm nhuận và theo dõi cặp (fmax, smax) cho 3 số nguyên"
      }
    ],
    "pitfalls": [
      "Viết if (x = 5) thay vì if (x == 5): phép gán luôn trả về 5 (khác 0 -> đúng) và âm thầm ghi đè giá trị biến x.",
      "Viết điều kiện khoảng kiểu toán học if (60 <= m <= 100): trong C phép tính chạy từ trái sang phải thành (60 <= m) <= 100, mà (60 <= m) chỉ ra 0 hoặc 1 (cả hai đều <= 100) nên điều kiện LUÔN ĐÚNG! Phải viết (m >= 60 && m <= 100).",
      "Lỗi Dangling-Else do không dùng ngoặc nhọn { } khi lồng nhiều if: else luôn khớp với if gần nhất chưa có else, bỏ qua thụt lề.",
      "Quên lệnh break; cuối mỗi nhánh case trong switch gây hiện tượng fall-through chạy tiếp các nhánh dưới.",
      "Dùng kiểu float/double, chuỗi ký tự hoặc biến không phải hằng số làm biểu thức switch hoặc nhãn case (C chỉ cho phép biểu thức nguyên và hằng nguyên)."
    ],
    "exercises": [
      {
        "prompt": "Xây dựng máy tính 4 phép tính (+, -, *, /) nhập vào 2 số thực và 1 toán tử, sử dụng switch-case để tính và in kết quả (có xử lý chia cho 0).",
        "hint": "Đọc toán tử bằng scanf(\" %c\", &op). Dùng switch (op) cho '+', '-', '*', '/'. Trong case '/', kiểm tra b == 0 trước khi chia.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    double a, b;\n    char op;\n    printf(\"Nhap bieu thuc (vd: 10.5 * 2): \");\n    scanf(\"%lf %c %lf\", &a, &op, &b);\n\n    switch (op) {\n        case '+': printf(\"%.2lf + %.2lf = %.2lf\\n\", a, b, a + b); break;\n        case '-': printf(\"%.2lf - %.2lf = %.2lf\\n\", a, b, a - b); break;\n        case '*': printf(\"%.2lf * %.2lf = %.2lf\\n\", a, b, a * b); break;\n        case '/':\n            if (b != 0.0) printf(\"%.2lf / %.2lf = %.2lf\\n\", a, b, a / b);\n            else          printf(\"Loi: khong the chia cho 0!\\n\");\n            break;\n        default:\n            printf(\"Toan tu '%c' khong hop le!\\n\", op);\n    }\n    return 0;\n}"
      },
      {
        "prompt": "Nhập 3 độ dài cạnh a, b, c (số thực dương). Kiểm tra bằng if-else xem chúng có thể tạo thành một tam giác hợp lệ hay không.",
        "hint": "Ba cạnh lập thành tam giác khi tất cả đều > 0 và tổng hai cạnh bất kỳ lớn hơn cạnh còn lại: a + b > c && a + c > b && b + c > a.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    double a, b, c;\n    printf(\"Nhap 3 canh a, b, c: \");\n    scanf(\"%lf %lf %lf\", &a, &b, &c);\n\n    if (a > 0 && b > 0 && c > 0 &&\n        a + b > c && a + c > b && b + c > a) {\n        printf(\"Day la 3 canh cua mot tam giac hop le.\\n\");\n    } else {\n        printf(\"KHONG tao thanh tam giac hop le.\\n\");\n    }\n    return 0;\n}"
      },
      {
        "prompt": "Chuyển đổi điểm số (0–100) sang thang điểm chữ 7 bậc: AA (>=90), AB (80–89), BB (70–79), BC (60–69), CC (50–59), CD (40–49), F (<40).",
        "hint": "Kiểm tra khoảng hợp lệ [0, 100] trước, sau đó dùng chuỗi else-if giảm dần từ >= 90 xuống < 40.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int score;\n    printf(\"Nhap diem (0-100): \");\n    scanf(\"%d\", &score);\n\n    if (score < 0 || score > 100) printf(\"Diem khong hop le!\\n\");\n    else if (score >= 90)         printf(\"Xep loai: AA\\n\");\n    else if (score >= 80)         printf(\"Xep loai: AB\\n\");\n    else if (score >= 70)         printf(\"Xep loai: BB\\n\");\n    else if (score >= 60)         printf(\"Xep loai: BC\\n\");\n    else if (score >= 50)         printf(\"Xep loai: CC\\n\");\n    else if (score >= 40)         printf(\"Xep loai: CD\\n\");\n    else                          printf(\"Xep loai: F\\n\");\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch04",
    "number": "Chương 04",
    "group": "Cơ bản về C",
    "title": "Vòng lặp",
    "subtitle": "Lặp lại tác vụ hiệu quả với while, for, do-while, break/continue và vòng lặp lồng nhau.",
    "summary": "Chương 04 trang bị 3 cấu trúc lặp cốt lõi của C (while, for, do-while) cùng hai lệnh điều khiển luồng break và continue. Thông qua các bài toán nền tảng như tìm UCLN Euclid, tách chữ số, kiểm tra số nguyên tố O(√n), khai triển chuỗi e^x và vẽ hình 2D, bạn sẽ làm chủ hoàn toàn kỹ thuật lặp và tránh được các lỗi kinh điển như dấu chấm phẩy thừa.",
    "objectives": [
      "Phân loại và chọn đúng cấu trúc lặp (while, for, do-while) phù hợp với từng bài toán đếm, kiểm tra điều kiện hay kiểm chứng đầu vào.",
      "Chuyển đổi qua lại tương đương giữa vòng lặp for và while.",
      "Áp dụng các mẫu lặp chuẩn: tích lũy tổng/tích, thuật toán Euclid (GCD), tách chữ số (% 10, / 10), khai triển chuỗi e^x và kiểm tra nguyên tố O(√n).",
      "Sử dụng chính xác break và continue (kể cả trong vòng lặp lồng nhau) mà không tạo vòng lặp vô hạn.",
      "Viết vòng lặp lồng nhau để xử lý và in các mẫu hình 2D (hình chữ nhật, tam giác) cũng như nhận diện các bẫy vòng lặp phổ biến."
    ],
    "sections": [
      {
        "heading": "1. Khái niệm Vòng lặp và Vòng lặp while",
        "content": "<p><strong>Vòng lặp (Loop)</strong> thực thi lặp lại một nhóm câu lệnh chừng nào điều kiện vẫn còn đúng; mỗi lần chạy thân vòng lặp gọi là một <strong>lần lặp (iteration)</strong>. Có 3 dạng chính: lặp theo bộ đếm (counter-controlled), lặp đến khi đạt điều kiện (condition-achieved), và lặp theo tín hiệu đầu vào (input-controlled).</p><p><strong>Vòng lặp <code>while (expression) { ... }</code>:</strong> Kiểm tra điều kiện <strong>TRƯỚC</strong> mỗi lần lặp — do đó thân vòng lặp có thể chạy <strong>0 hoặc nhiều lần</strong>. Rất phù hợp cho các bài toán:</p><ul><li>Kiểm chứng dữ liệu đầu vào (vd yêu cầu nhập giờ 0–23 cho đến khi hợp lệ).</li><li>Tính tổng 1..N, tổng bình phương, tìm giá trị lớn nhất của luồng số dương kết thúc bằng số âm.</li><li>Thuật toán Euclid tìm ước chung lớn nhất: <code>while (B % A != 0) { temp = B % A; B = A; A = temp; }</code>.</li><li>Tách từng chữ số của số nguyên dương bằng bộ đôi <code>n % 10</code> (lấy chữ số cuối) và <code>n /= 10</code> (bỏ chữ số cuối).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    // 1. Tính tổng các chữ số của một số nguyên dương\n    int n = 4825, sumDigits = 0, tmp = n;\n    while (tmp != 0) {\n        sumDigits += tmp % 10;   // Lấy chữ số cuối\n        tmp /= 10;               // Bỏ chữ số cuối\n    }\n    printf(\"Tong chu so cua %d = %d\\n\", n, sumDigits);\n\n    // 2. Thuật toán Euclid tìm UCLN của A và B\n    int A = 18, B = 48, rem;\n    while (B % A != 0) {\n        rem = B % A;\n        B = A;\n        A = rem;\n    }\n    printf(\"UCLN(48, 18) = %d\\n\", A);\n    return 0;\n}",
        "codeCaption": "Ứng dụng vòng lặp while tính tổng chữ số và tìm UCLN bằng thuật toán Euclid"
      },
      {
        "heading": "2. Vòng lặp for và Ứng dụng tính chuỗi e^x",
        "content": "<p><code>for (expr1; expr2; expr3) statement;</code> là vòng lặp phổ biến nhất trong C:</p><ul><li><code>expr1</code> (khởi tạo): Chạy <strong>1 lần duy nhất</strong> trước khi vòng lặp bắt đầu.</li><li><code>expr2</code> (điều kiện): Kiểm tra <strong>trước mỗi lần lặp</strong>; nếu ngay từ đầu sai thì thân không chạy lần nào.</li><li><code>expr3</code> (cập nhật): Chạy <strong>sau mỗi lần lặp</strong> (có thể tăng, giảm <code>--digit</code>, hoặc biểu thức phức tạp như <code>k += y / x</code>).</li></ul><p><strong>Tương đương giữa <code>for</code> và <code>while</code>:</strong> Mọi <code>for (expr1; expr2; expr3) S;</code> đều viết lại được thành <code>expr1; while (expr2) { S; expr3; }</code>.</p><p><strong>Kỹ thuật tối ưu tính chuỗi Taylor <code>e^x ≈ 1 + x + x²/2! + x³/3! + ...</code>:</strong> Thay vì tính lại lũy thừa và giai thừa từ đầu ở mỗi số hạng, ta nhân dần số hạng trước với <code>x / count</code> (<code>term *= x / count;</code>) — nhanh, gọn và tránh tràn số giai thừa!</p>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    double x = 1.0, term = 1.0, sum = 0.0;\n    // Tính gần đúng e^x dừng khi số hạng nhỏ hơn 0.0001\n    for (int count = 1; term >= 0.0001; ++count) {\n        sum += term;\n        term *= x / count;   // Số hạng kế tiếp = số hạng cũ * (x / count)\n    }\n    printf(\"e^%.1lf xap xi = %.6lf\\n\", x, sum);\n\n    // Đếm ngược từ 9 về 0\n    for (int digit = 9; digit >= 0; --digit)\n        printf(\"%d \", digit);\n    printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Dùng vòng lặp for tính chuỗi e^x tối ưu từng số hạng và vòng lặp đếm ngược"
      },
      {
        "heading": "3. Vòng lặp do-while và So sánh 3 loại vòng lặp",
        "content": "<p>Cú pháp: <code>do { statement; } while (expression);</code> (chú ý dấu chấm phẩy <code>;</code> ở cuối!). Vì điều kiện được kiểm tra <strong>SAU</strong> khi thực hiện thân vòng lặp, nên <strong>thân <code>do-while</code> luôn chạy ít nhất 1 lần</strong>.</p><p>Rất lý tưởng cho bài toán nhập kiểm chứng (vd bắt buộc nhập tháng trong <code>[1..12]</code>) và bài toán đổi số thập phân sang nhị phân (kể cả khi <code>dec = 0</code> vẫn in đúng chữ số <code>0</code>).</p><table><thead><tr><th>Tiêu chí</th><th><code>while</code></th><th><code>for</code></th><th><code>do-while</code></th></tr></thead><tbody><tr><td>Thời điểm kiểm tra</td><td>Trước thân lặp</td><td>Trước thân lặp</td><td>Sau thân lặp</td></tr><tr><td>Số lần chạy tối thiểu</td><td>0 lần</td><td>0 lần</td><td><strong>1 lần</strong></td></tr><tr><td>Khi nào nên dùng</td><td>Chưa biết trước số lần lặp</td><td>Biết rõ số lần lặp / biến đếm</td><td>Cần chạy trước rồi mới kiểm tra (nhập menu, kiểm chứng)</td></tr></tbody></table>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int month;\n    // Kiểm chứng tháng hợp lệ [1..12]\n    do {\n        printf(\"Nhap thang [1-12]: \");\n        scanf(\"%d\", &month);\n    } while (month < 1 || month > 12);\n\n    // In nhị phân theo thứ tự ngược (từ bit thấp nhất); chạy đúng cả với dec = 0\n    int dec = 13;\n    printf(\"Nhi phan nguoc cua %d: \", dec);\n    do {\n        printf(\"%d\", dec % 2);\n        dec /= 2;\n    } while (dec != 0);\n    printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Dùng do-while để kiểm chứng đầu vào và đổi thập phân sang nhị phân ngược"
      },
      {
        "heading": "4. Vòng lặp vô hạn, break và continue",
        "content": "<p>Ba cách viết vòng lặp vô hạn có chủ đích trong C: <code>for (;;) { ... }</code>, <code>while (1) { ... }</code>, và <code>do { ... } while (1);</code> (thường kết hợp với <code>break</code> để thoát khi đạt điều kiện).</p><ul><li><strong><code>break;</code>:</strong> Thoát ngay lập tức khỏi vòng lặp (<code>for</code>, <code>while</code>, <code>do-while</code>) hoặc <code>switch</code> <strong>gần nhất</strong> bao quanh nó. Lưu ý: <code>break</code> không áp dụng cho câu lệnh <code>if/else</code> đơn lẻ.</li><li><strong>Ứng dụng kiểm tra số nguyên tố tối ưu O(√n):</strong> Chỉ cần thử ước <code>i</code> từ <code>2</code> đến <code>i * i &lt;= n</code> (vì nếu <code>n</code> có ước lớn hơn √n thì chắc chắn có ước tương ứng nhỏ hơn √n). Gặp ước đầu tiên thì gán cờ <code>isPrime = 0; break;</code>.</li><li><strong><code>continue;</code>:</strong> Bỏ qua phần còn lại của lần lặp hiện tại và chuyển ngay sang lần lặp kế tiếp. Trong <code>for</code>, <code>continue</code> vẫn chạy <code>expr3</code> (cập nhật) rồi mới kiểm tra <code>expr2</code>; còn trong <code>while</code>/<code>do-while</code>, nó nhảy thẳng về kiểm tra điều kiện.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    // 1. Kiểm tra số nguyên tố hiệu quả O(sqrt(n)) với break\n    int n = 29, isPrime = (n >= 2);\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) {\n            isPrime = 0;\n            break;   // Tìm thấy ước đầu tiên -> dừng ngay\n        }\n    }\n    printf(\"%d %s\\n\", n, isPrime ? \"la so nguyen to\" : \"KHONG la so nguyen to\");\n\n    // 2. Dùng continue bỏ qua các số chẵn từ 1..10\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue;   // Vẫn thực hiện i++ sau continue\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Dùng break tối ưu kiểm tra số nguyên tố và dùng continue lọc số lẻ"
      },
      {
        "heading": "5. Vòng lặp lồng nhau (Nested Loops) và Mẫu hình 2D",
        "content": "<p>Trong <strong>vòng lặp lồng nhau</strong>, với <em>mỗi một lần lặp</em> của vòng ngoài, vòng trong sẽ chạy trọn vẹn từ đầu đến cuối.</p><ul><li><strong>In hình chữ nhật dấu <code>*</code>:</strong> Vòng ngoài duyệt từng hàng (<code>row</code>), vòng trong duyệt đủ số cột (<code>col</code>) in <code>*</code>, cuối vòng ngoài in <code>\\n</code>.</li><li><strong>In tam giác vuông:</strong> Cho giới hạn của vòng trong phụ thuộc vào biến của vòng ngoài, ví dụ <code>for (col = 1; col &lt;= row; ++col)</code>.</li><li><strong>Phạm vi của <code>break</code> / <code>continue</code>:</strong> Trong vòng lặp lồng nhau, <code>break</code> và <code>continue</code> <strong>chỉ tác động lên vòng lặp gần nhất bao trực tiếp nó</strong> (không thoát khỏi vòng ngoài).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int height = 5;\n    // Vẽ tam giác vuông cạnh height = 5\n    for (int row = 1; row <= height; row++) {\n        for (int col = 1; col <= row; col++) {\n            printf(\"* \");\n        }\n        printf(\"\\n\");   // Xuống dòng sau khi in xong một hàng\n    }\n    return 0;\n}",
        "codeCaption": "Vòng lặp lồng nhau in tam giác vuông với giới hạn vòng trong phụ thuộc vòng ngoài"
      }
    ],
    "pitfalls": [
      "Đặt thừa dấu chấm phẩy ; ngay sau tiêu đề vòng lặp như for (i = 0; i <= N; ++i); sum += i; hoặc while (sum <= NUM); — tạo ra thân vòng lặp rỗng (lệnh sum += i chỉ chạy 1 lần sau khi lặp xong, hoặc while bị treo vô hạn!).",
      "Dùng biến đếm số thực như for (double x = 0; x < 2.0; x += 0.2): sai số biểu diễn nhị phân có thể làm vòng lặp chạy thừa hoặc thiếu 1 lần; hãy luôn ưu tiên biến đếm số nguyên.",
      "Đặt lệnh continue trong vòng lặp while trước câu lệnh tăng biến đếm (i++): khiến biến đếm không bao giờ tăng và chương trình rơi vào vòng lặp vô hạn.",
      "Quên dấu chấm phẩy ; ở cuối cấu trúc do { ... } while (cond); dẫn tới lỗi biên dịch.",
      "Khi kiểm tra số nguyên tố với vòng for (i = 2; i * i <= n; i++), quên xử lý riêng trường hợp n < 2 (khiến 0, 1 hoặc số âm bị kết luận nhầm là số nguyên tố)."
    ],
    "exercises": [
      {
        "prompt": "In ra n số đầu tiên của dãy Fibonacci (0, 1, 1, 2, 3, 5, 8, ...) sử dụng vòng lặp for.",
        "hint": "Giữ hai biến a = 0, b = 1. Ở mỗi bước i từ 0 đến n-1: in a, tính next = a + b, rồi cập nhật a = b; b = next;.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Nhap so luong phan tu n: \");\n    scanf(\"%d\", &n);\n\n    long long a = 0, b = 1;\n    for (int i = 0; i < n; i++) {\n        printf(\"%lld \", a);\n        long long next = a + b;\n        a = b;\n        b = next;\n    }\n    printf(\"\\n\");\n    return 0;\n}"
      },
      {
        "prompt": "Kiểm tra một số nguyên không âm có phải là số Armstrong hay không (ví dụ 153 là số Armstrong 3 chữ số vì 1³ + 5³ + 3³ = 153).",
        "hint": "Bước 1: đếm số chữ số d của n. Bước 2: tách từng chữ số bằng % 10, tính chữ số mũ d (bằng vòng lặp nhỏ để giữ số nguyên chính xác), cộng vào tổng rồi so sánh với n ban đầu.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    printf(\"Nhap so nguyen khong am n: \");\n    scanf(\"%d\", &n);\n\n    int tmp = n, digits = 0;\n    do { digits++; tmp /= 10; } while (tmp > 0);\n\n    tmp = n;\n    int sum = 0;\n    while (tmp > 0) {\n        int d = tmp % 10, p = 1;\n        for (int i = 0; i < digits; i++) p *= d;\n        sum += p;\n        tmp /= 10;\n    }\n\n    if (sum == n) printf(\"%d la so Armstrong\\n\", n);\n    else          printf(\"%d KHONG la so Armstrong\\n\", n);\n    return 0;\n}"
      },
      {
        "prompt": "Viết chương trình đảo ngược một số nguyên dương bằng vòng lặp while (ví dụ: nhập 1234 in ra 4321).",
        "hint": "Khởi tạo rev = 0. Chừng nào n > 0: rev = rev * 10 + (n % 10); n /= 10;.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int n, rev = 0;\n    printf(\"Nhap so nguyen duong: \");\n    scanf(\"%d\", &n);\n\n    int orig = n;\n    while (n > 0) {\n        rev = rev * 10 + (n % 10);\n        n /= 10;\n    }\n    printf(\"So dao nguoc cua %d la %d\\n\", orig, rev);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch05",
    "number": "Chương 05",
    "group": "Mảng, Hàm & Công cụ",
    "title": "Mảng một chiều",
    "subtitle": "Khai báo, tổ chức bộ nhớ liên tiếp, khởi tạo, duyệt và các bài toán kinh điển trên mảng.",
    "summary": "Chương 05 giới thiệu cấu trúc dữ liệu mảng (Array) để lưu trữ và xử lý tập hợp nhiều phần tử cùng kiểu dưới một tên duy nhất. Bạn sẽ hiểu cơ chế địa chỉ liên tiếp trong bộ nhớ, cảnh báo sống còn về việc C không tự kiểm tra tràn chỉ số, sự khác biệt giữa #define và const, cùng các mẫu thuật toán như tìm min/max, đảo mảng tại chỗ và mảng song song tính CPI.",
    "objectives": [
      "Khai báo, khởi tạo, nhập xuất và truy cập phần tử mảng một chiều với chỉ số bắt đầu từ 0 đến size - 1.",
      "Tính được địa chỉ phần tử x[i] trong bộ nhớ liên tiếp từ địa chỉ gốc và kích thước phần tử.",
      "Nhận thức rõ việc C không kiểm tra vượt biên mảng và không hỗ trợ gán (=) hay so sánh nội dung (==) trực tiếp giữa hai mảng.",
      "So sánh việc dùng #define macro và const int để quản lý kích thước mảng linh hoạt.",
      "Cài đặt thành thạo các mẫu xử lý mảng: tìm min/max, đảo ngược tại chỗ, tính trung bình và quản lý mảng song song."
    ],
    "sections": [
      {
        "heading": "1. Khái niệm, Khai báo và Tổ chức bộ nhớ của Mảng",
        "content": "<p>Thay vì khai báo hàng trăm biến rời rạc, <strong>mảng (array)</strong> lưu trữ một nhóm giá trị <strong>cùng kiểu dữ liệu</strong> dưới một tên duy nhất.</p><ul><li><strong>Cú pháp:</strong> <code>type array_name[size];</code> với <code>size</code> là hằng số nguyên chỉ số phần tử tối đa.</li><li><strong>Chỉ số (Index):</strong> Trong C, chỉ số luôn bắt đầu từ <code>0</code> và phần tử cuối cùng có chỉ số là <code>size - 1</code>. Mỗi phần tử <code>marks[i]</code> hoạt động hệt như một biến thông thường.</li><li><strong>Lưu trữ liên tiếp trong bộ nhớ (Contiguous Memory):</strong> Nếu địa chỉ gốc của mảng <code>x</code> là <code>base</code> và mỗi phần tử chiếm <code>k = sizeof(type)</code> byte, thì <strong><code>&amp;x[i] = base + i * k</code></strong>. Chính cấu trúc liên tiếp này giúp truy cập ngẫu nhiên <code>x[i]</code> có thời gian hằng số O(1).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int marks[5];            // 5 phần tử: marks[0] .. marks[4]\n    marks[0] = 72;\n    marks[4] = 76;\n\n    // Kiểm chứng địa chỉ liên tiếp: cách nhau đúng sizeof(int) = 4 byte\n    printf(\"Dia chi marks[0]: %p\\n\", (void *)&marks[0]);\n    printf(\"Dia chi marks[1]: %p\\n\", (void *)&marks[1]);\n    printf(\"Dia chi marks[2]: %p\\n\", (void *)&marks[2]);\n    return 0;\n}",
        "codeCaption": "Khai báo mảng và kiểm chứng cách bố trí liên tiếp trong bộ nhớ"
      },
      {
        "heading": "2. Khởi tạo, Nhập và Xuất mảng",
        "content": "<p>Bạn không thể truyền cả mảng vào <code>scanf</code> hay <code>printf</code> để tự động nhập/xuất từng phần tử số — mọi thao tác nhập xuất đều phải đi qua vòng lặp.</p><ul><li><strong>Khởi tạo đầy đủ:</strong> <code>int marks[5] = {72, 83, 65, 80, 76};</code></li><li><strong>Bỏ trống kích thước:</strong> <code>int flag[] = {1, 1, 1, 0};</code> — trình biên dịch tự đếm số phần tử (ở đây là 4).</li><li><strong>Khởi tạo một phần / toàn 0:</strong> <code>int a[10] = {0};</code> gán tất cả phần tử còn lại bằng <code>0</code>.</li><li><strong>Nhập/xuất qua vòng lặp:</strong> Dùng <code>scanf(\"%d\", &amp;a[j]);</code> (vẫn bắt buộc có dấu <code>&amp;</code> trước <code>a[j]</code>).</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int marks[5] = {72, 83, 65, 80, 76};\n    int flag[]   = {1, 1, 1, 0};          // Tự suy kích thước = 4\n    int zeros[5] = {0};                   // Toàn bộ 5 phần tử đều bằng 0\n\n    printf(\"Danh sach diem: \");\n    for (int j = 0; j < 5; j++) {\n        printf(\"%d \", marks[j]);\n    }\n    printf(\"\\nSo phan tu cua flag: %zu\\n\", sizeof(flag) / sizeof(flag[0]));\n    return 0;\n}",
        "codeCaption": "Các cách khởi tạo mảng và duyệt in mảng bằng vòng lặp for"
      },
      {
        "heading": "3. Cảnh báo: Không kiểm tra tràn mảng, Sao chép và So sánh mảng",
        "content": "<p>Đây là 3 đặc trưng rất dễ gây lỗi của mảng trong ngôn ngữ C:</p><ul><li><strong>Không kiểm tra biên tự động (No Bounds Checking):</strong> Viết <code>int marks[10]; marks[14] = -3;</code> vẫn biên dịch bình thường nhưng sẽ ghi đè ra ngoài vùng nhớ của mảng, âm thầm làm hỏng biến lân cận hoặc gây crash khó lường. Lập trình viên chịu trách nhiệm giữ chỉ số trong <code>[0, size - 1]</code>.</li><li><strong>Không gán trực tiếp cả mảng:</strong> Lệnh <code>a = b;</code> là <strong>lỗi cú pháp</strong>. Muốn sao chép mảng phải dùng vòng lặp chép từng phần tử <code>a[j] = b[j]</code>.</li><li><strong>Không so sánh nội dung bằng <code>==</code>:</strong> Biểu thức <code>a == b</code> hợp lệ về cú pháp nhưng lại so sánh <strong>địa chỉ gốc của hai mảng</strong> (luôn sai với hai mảng khác nhau), chứ không so sánh từng phần tử!</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int b[5] = {10, 20, 30, 40, 50};\n    int a[5];\n\n    // a = b;  // LỖI BIÊN DỊCH: không thể gán trực tiếp mảng!\n    // Cách đúng: sao chép từng phần tử\n    for (int j = 0; j < 5; j++) {\n        a[j] = b[j];\n    }\n\n    // So sánh nội dung hai mảng đúng cách\n    int equal = 1;\n    for (int j = 0; j < 5; j++) {\n        if (a[j] != b[j]) { equal = 0; break; }\n    }\n    printf(\"Noi dung giong nhau? %d (a==b so dia chi: %d)\\n\", equal, a == b);\n    return 0;\n}",
        "codeCaption": "Cách sao chép và so sánh nội dung mảng đúng chuẩn trong C"
      },
      {
        "heading": "4. Quản lý kích thước mảng: #define Macro vs const",
        "content": "<p>Để tránh lặp lại các \"con số ma thuật\" (magic numbers) rải rác khắp code, ta khai báo kích thước mảng tại một nơi duy nhất bằng <code>#define</code> hoặc <code>const</code>.</p><table><thead><tr><th>Đặc điểm</th><th><code>#define SIZE 10</code></th><th><code>const int size = 10;</code></th></tr></thead><tbody><tr><td>Cơ chế</td><td>Tiền xử lý thay thế văn bản thuần túy trước khi biên dịch</td><td>Biến hằng có kiểu dữ liệu rõ ràng</td></tr><tr><td>Bộ nhớ &amp; Debugger</td><td>Không chiếm ô nhớ, không thấy tên trong debugger</td><td>Được kiểm tra kiểu, nhìn thấy được trong debugger</td></tr><tr><td>Dùng làm kích thước mảng</td><td>Luôn là hằng biên dịch (an toàn mọi chuẩn C89/C99/C11)</td><td>Trong C chuẩn (C99+), tạo VLA nếu cục bộ; không dùng được cho mảng có danh sách khởi tạo tĩnh ở C cũ</td></tr></tbody></table><p><strong>Kỹ thuật linh hoạt khi chạy thực tế:</strong> Khai báo mảng có sức chứa đủ lớn (vd <code>#define MAX 100; int a[MAX];</code>) rồi đọc số phần tử thực tế <code>n &lt;= MAX</code> từ người dùng.</p>",
        "code": "#include <stdio.h>\n#define MAX_N 100\n\nint main(void) {\n    int n, a[MAX_N], sum = 0;\n    printf(\"Nhap so phan tu n (<= %d): \", MAX_N);\n    scanf(\"%d\", &n);\n\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &a[i]);\n        sum += a[i];   // Đọc và cộng dồn trong cùng 1 vòng lặp\n    }\n    printf(\"Trung binh = %.2f\\n\", ((float) sum) / n);\n    return 0;\n}",
        "codeCaption": "Dùng #define định nghĩa sức chứa tối đa và tính trung bình cộng mảng"
      },
      {
        "heading": "5. Các mẫu thuật toán kinh điển trên mảng",
        "content": "<p>Ba mẫu bài toán quan trọng nhất trong slide Chương 05 cần thuộc lòng để áp dụng nhanh khi đi thi:</p><ul><li><strong>Tìm Min / Max:</strong> Khởi tạo <code>minV = maxV = a[0]</code>, sau đó duyệt <code>i</code> từ <code>1</code> đến <code>N - 1</code> và cập nhật mỗi khi gặp phần tử nhỏ hơn hoặc lớn hơn.</li><li><strong>Đảo ngược mảng tại chỗ (In-place Reverse):</strong> Duyệt <code>i</code> từ <code>0</code> đến <strong><code>i &lt; N / 2</code></strong>, hoán đổi cặp đối xứng <code>a[i]</code> và <code>a[N - 1 - i]</code>. Không tốn thêm mảng phụ!</li><li><strong>Mảng song song (Parallel Arrays):</strong> Dùng chung một chỉ số <code>i</code> để đồng bộ nhiều thông tin của cùng đối tượng — ví dụ <code>grade[i]</code> và <code>credit[i]</code> lưu điểm và số tín chỉ của môn thứ <code>i</code> để tính điểm trung bình tích lũy <code>CPI = (double) gpSum / creditSum</code>.</li></ul>",
        "code": "#include <stdio.h>\n#define N 6\n\nint main(void) {\n    int a[N] = {12, 4, 9, 45, 2, 17};\n    int minV = a[0], maxV = a[0];\n\n    for (int i = 1; i < N; i++) {\n        if (a[i] < minV) minV = a[i];\n        if (a[i] > maxV) maxV = a[i];\n    }\n    printf(\"min = %d, max = %d\\n\", minV, maxV);\n\n    // Đảo ngược mảng tại chỗ: chỉ chạy đến N / 2\n    for (int i = 0; i < N / 2; i++) {\n        int tmp = a[i];\n        a[i] = a[N - 1 - i];\n        a[N - 1 - i] = tmp;\n    }\n    printf(\"Mang sau khi dao: \");\n    for (int i = 0; i < N; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Tìm min/max và đảo ngược mảng tại chỗ không dùng mảng phụ"
      }
    ],
    "pitfalls": [
      "Lỗi lệch 1 đơn vị (Off-by-one): mảng cỡ N chỉ có chỉ số 0..N-1, viết vòng lặp for (i = 0; i <= N; i++) sẽ truy cập a[N] vượt ngoài biên mảng.",
      "Khởi tạo max = 0 hoặc min = 0 thay vì a[0]: sẽ cho kết quả sai hoàn toàn nếu mảng chứa toàn số âm (khi tìm max) hoặc toàn số dương lớn hơn 0 (khi tìm min).",
      "Cố dùng a = b để sao chép mảng (lỗi biên dịch) hoặc dùng if (a == b) để so sánh nội dung hai mảng (thực chất chỉ so sánh hai địa chỉ gốc, luôn sai!).",
      "Trong thuật toán đảo ngược mảng tại chỗ, cho vòng lặp chạy i < N thay vì i < N / 2: mỗi cặp bị hoán đổi 2 lần khiến mảng quay lại y hệt ban đầu.",
      "Quên toán tử & khi đọc phần tử mảng: viết scanf(\"%d\", a[i]) thay vì scanf(\"%d\", &a[i])."
    ],
    "exercises": [
      {
        "prompt": "Tìm phần tử lớn thứ hai trong một mảng số nguyên (n >= 2) mà KHÔNG sắp xếp mảng.",
        "hint": "Dùng hai biến first và second (khởi tạo bằng INT_MIN từ <limits.h>). Duyệt mảng: nếu a[i] > first thì second = first; first = a[i]; ngược lại nếu a[i] > second && a[i] < first thì cập nhật second = a[i].",
        "solutionCode": "#include <stdio.h>\n#include <limits.h>\n\nint main(void) {\n    int a[] = {12, 45, 7, 45, 23, 38};\n    int n = sizeof(a) / sizeof(a[0]);\n    int first = INT_MIN, second = INT_MIN;\n\n    for (int i = 0; i < n; i++) {\n        if (a[i] > first) {\n            second = first;\n            first = a[i];\n        } else if (a[i] > second && a[i] < first) {\n            second = a[i];\n        }\n    }\n    if (second == INT_MIN)\n        printf(\"Khong co phan tu lon thu hai phan biet.\\n\");\n    else\n        printf(\"Lon nhat = %d, Lon thu hai = %d\\n\", first, second);\n    return 0;\n}"
      },
      {
        "prompt": "Loại bỏ các giá trị trùng lặp ra khỏi một mảng đã sắp xếp tăng dần (giữ nguyên thứ tự tăng dần tại chỗ).",
        "hint": "Dùng kỹ thuật hai chỉ số (two pointers): writeIdx = 1; duyệt readIdx từ 1..n-1, mỗi khi a[readIdx] != a[writeIdx - 1] thì ghi a[writeIdx++] = a[readIdx].",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {1, 1, 2, 3, 3, 3, 5, 8, 8};\n    int n = sizeof(a) / sizeof(a[0]);\n\n    int newLen = (n > 0) ? 1 : 0;\n    for (int i = 1; i < n; i++) {\n        if (a[i] != a[newLen - 1]) {\n            a[newLen++] = a[i];\n        }\n    }\n\n    printf(\"Mang sau khi bo trung (%d phan tu): \", newLen);\n    for (int i = 0; i < newLen; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
      },
      {
        "prompt": "Trộn (merge) hai mảng đã sắp xếp tăng dần thành một mảng duy nhất vẫn sắp xếp tăng dần.",
        "hint": "Dùng chỉ số i duyệt mảng A, j duyệt mảng B, k ghi vào mảng C. So sánh A[i] và B[j], lấy phần tử nhỏ hơn ghi vào C[k++]; sau đó chép nốt phần còn thừa của mảng chưa hết.",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {2, 5, 9, 14}, n1 = 4;\n    int b[] = {1, 5, 6, 12, 20}, n2 = 5;\n    int c[9];\n    int i = 0, j = 0, k = 0;\n\n    while (i < n1 && j < n2) {\n        if (a[i] <= b[j]) c[k++] = a[i++];\n        else              c[k++] = b[j++];\n    }\n    while (i < n1) c[k++] = a[i++];\n    while (j < n2) c[k++] = b[j++];\n\n    printf(\"Mang sau khi tron: \");\n    for (int idx = 0; idx < k; idx++) printf(\"%d \", c[idx]);\n    printf(\"\\n\");\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch06",
    "number": "Chương 06",
    "group": "Mảng, Hàm & Công cụ",
    "title": "Hàm (Functions)",
    "subtitle": "Phân rã chương trình thành các khối logic tái sử dụng, phạm vi biến, cơ chế truyền tham số và tiền xử lý.",
    "summary": "Chương 06 dạy cách tổ chức chương trình theo tư duy module bằng hàm: định nghĩa, khai báo nguyên mẫu (prototype), phạm vi cục bộ/toàn cục và cơ chế truyền tham trị (call by value) mặc định của C. Bạn cũng sẽ hiểu cách giả lập truyền tham chiếu bằng con trỏ để trả về nhiều giá trị, cách truyền mảng vào hàm, và cách sử dụng header file cùng #define macro an toàn.",
    "objectives": [
      "Định nghĩa hàm, khai báo nguyên mẫu (prototype), phân biệt tham số hình thức và đối số thực sự, cũng như hàm trả về giá trị với hàm void.",
      "Phân biệt vòng đời, phạm vi (scope) của biến cục bộ và biến toàn cục, nhận diện hiện tượng che khuất biến (shadowing).",
      "Giải thích bản chất truyền tham trị (call by value) trong C và cách truyền địa chỉ qua con trỏ để thay đổi biến gốc hoặc trả về nhiều kết quả.",
      "Truyền mảng vào hàm đúng chuẩn (truyền kèm kích thước) và hiểu vì sao sửa phần tử mảng trong hàm làm thay đổi mảng gốc.",
      "Sử dụng file tiêu đề (#include <...> vs #include \"...\") và viết macro #define có tham số an toàn bằng ngoặc đơn."
    ],
    "sections": [
      {
        "heading": "1. Khái niệm Hàm, Lợi ích và Cấu trúc định nghĩa",
        "content": "<p><strong>Hàm (Function)</strong> là một đoạn chương trình độc lập thực hiện một nhiệm vụ cụ thể. Bốn lợi ích cốt lõi: <strong>Tính module (Modularity)</strong>, <strong>Dễ đọc (Readability)</strong>, <strong>Tái sử dụng (Reuse)</strong> và <strong>Trừu tượng hóa (Abstraction)</strong> (người gọi chỉ cần biết hàm làm GÌ, không cần biết làm NHƯ THẾ NÀO).</p><ul><li><strong>Cấu trúc:</strong> Gồm phần tiêu đề (header: kiểu trả về, tên hàm, danh sách <em>tham số hình thức — formal parameters</em>) và phần thân (body trong <code>{ }</code>).</li><li><strong>Lời gọi hàm (Call):</strong> Các giá trị truyền vào tại nơi gọi gọi là <em>đối số thực sự — actual arguments</em>, được ghép cặp với tham số hình thức <strong>theo vị trí</strong> (C sẽ tự ép kiểu nếu khác kiểu nhưng tương thích).</li><li><strong>Nguyên mẫu hàm (Function Prototype):</strong> Khi muốn đặt <code>main()</code> trước phần định nghĩa hàm phụ, ta khai báo prototype ở đầu file (vd <code>int max(int, int);</code> — tên tham số trong prototype không bắt buộc, chỉ cần đúng kiểu).</li><li><strong><code>return</code> và <code>void</code>:</strong> Một hàm có thể chứa nhiều lệnh <code>return</code> nhưng mỗi lần gọi chỉ thực thi đúng một lệnh. Hàm <code>void</code> không trả về giá trị (có thể bỏ qua <code>return</code> hoặc viết <code>return;</code>).</li></ul>",
        "code": "#include <stdio.h>\n\nint maxTwo(int a, int b);          // Prototype (khai báo trước)\nvoid printGrade(int score);\n\nint main(void) {\n    printf(\"Max = %d\\n\", maxTwo(3, 7));   // 3, 7 là đối số thực sự\n    printGrade(92);\n    return 0;\n}\n\nint maxTwo(int a, int b) {         // Định nghĩa đầy đủ\n    return (a > b) ? a : b;\n}\n\nvoid printGrade(int score) {\n    if (score >= 90) { printf(\"Loai A\\n\"); return; }\n    printf(\"Khong phai A\\n\");\n}",
        "codeCaption": "Khai báo prototype, định nghĩa hàm có giá trị trả về và hàm void"
      },
      {
        "heading": "2. Phạm vi biến (Scope): Cục bộ vs Toàn cục",
        "content": "<p><strong>Phạm vi (Scope)</strong> là vùng mã nguồn nơi một tên biến có thể nhìn thấy và sử dụng được.</p><ul><li><strong>Biến cục bộ (Local variables):</strong> Khai báo bên trong thân hàm (kể cả tham số hình thức). Chỉ truy cập được trong hàm đó, được tạo mới hoàn toàn ở mỗi lần gọi và tự hủy khi hàm kết thúc. Hai hàm khác nhau dùng trùng tên biến cục bộ không hề ảnh hưởng nhau.</li><li><strong>Biến toàn cục (Global variables):</strong> Khai báo ngoài tất cả các hàm (kể cả <code>main</code>), có phạm vi toàn tệp nguồn.</li><li><strong>Che khuất biến (Variable Shadowing):</strong> Nếu biến cục bộ trùng tên với biến toàn cục, bên trong hàm đó <strong>biến cục bộ sẽ che khuất biến toàn cục</strong> — mọi thay đổi chỉ tác động lên biến cục bộ. Nên hạn chế dùng biến toàn cục mà ưu tiên truyền tham số tường minh.</li></ul>",
        "code": "#include <stdio.h>\n\nint x = 1;                 // Biến toàn cục\n\nvoid myfunc(void) {\n    int x = 2;             // Biến cục bộ che khuất (shadows) biến toàn cục x\n    printf(\"Trong myfunc: x = %d\\n\", x);   // In ra 2\n}\n\nint main(void) {\n    myfunc();\n    printf(\"Trong main  : x = %d\\n\", x);   // Biến toàn cục vẫn là 1\n    return 0;\n}",
        "codeCaption": "Minh họa biến toàn cục, biến cục bộ và hiện tượng Variable Shadowing"
      },
      {
        "heading": "3. Truyền tham trị (Call by Value) & Giả lập Tham chiếu bằng Con trỏ",
        "content": "<p><strong>Quy tắc bất di bất dịch của C:</strong> Mọi đối số đều được truyền theo <strong>giá trị (Call by Value)</strong> — hàm được gọi chỉ nhận một <em>bản sao</em> của đối số. Sửa đổi tham số bên trong hàm <strong>KHÔNG làm thay đổi biến gốc</strong> ở nơi gọi (ví dụ viết <code>swap(int x, int y)</code> sẽ hoàn toàn vô tác dụng với biến trong <code>main</code>).</p><p><strong>Giả lập truyền tham chiếu bằng con trỏ:</strong> Tuy C không có tham chiếu thật, ta truyền <strong>địa chỉ</strong> của biến (<code>&amp;x</code>) vào tham số kiểu con trỏ (<code>int *a</code>), rồi sửa giá trị thông qua <code>*a</code>. Đây cũng là kỹ thuật tiêu chuẩn để một hàm C \"trả về\" cùng lúc nhiều kết quả (như vừa trả về <code>min</code> vừa trả về <code>max</code>).</p>",
        "code": "#include <stdio.h>\n\nvoid addOneWrong(int a)  { a = a + 1; }     // Chỉ sửa bản sao cục bộ\nvoid addOneRight(int *a) { *a = *a + 1; }   // Sửa trực tiếp qua địa chỉ\n\n// Trả về 2 kết quả (min và max) thông qua 2 con trỏ đầu ra\nvoid minMax(int arr[], int n, int *minOut, int *maxOut) {\n    *minOut = *maxOut = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] < *minOut) *minOut = arr[i];\n        if (arr[i] > *maxOut) *maxOut = arr[i];\n    }\n}\n\nint main(void) {\n    int x = 2;\n    addOneWrong(x);  printf(\"Sau addOneWrong: x = %d\\n\", x);  // Vẫn là 2\n    addOneRight(&x); printf(\"Sau addOneRight: x = %d\\n\", x);  // Đổi thành 3\n\n    int data[] = {5, 8, 1, 9, 3}, lo, hi;\n    minMax(data, 5, &lo, &hi);\n    printf(\"min = %d, max = %d\\n\", lo, hi);\n    return 0;\n}",
        "codeCaption": "So sánh truyền tham trị với truyền con trỏ và trả về nhiều giá trị qua tham số con trỏ"
      },
      {
        "heading": "4. Truyền Mảng vào Hàm",
        "content": "<p>Khác với biến đơn, khi truyền một mảng vào hàm, <strong>toàn bộ nội dung mảng KHÔNG bị sao chép</strong> — thứ thực sự được truyền đi là <strong>địa chỉ của phần tử đầu tiên</strong>.</p><ul><li>Hai dạng khai báo tham số <code>void func(int a[])</code> và <code>void func(int *a)</code> hoàn toàn tương đương nhau — không cần ghi kích thước trong <code>[]</code>.</li><li>Vì hàm chỉ nhận địa chỉ gốc nên nó <strong>không biết mảng có bao nhiêu phần tử</strong> → lập trình viên luôn phải truyền kèm kích thước <code>int n</code> như một tham số riêng.</li><li>Mọi thay đổi lên <code>a[i]</code> bên trong hàm sẽ <strong>thay đổi trực tiếp mảng gốc của caller</strong> (khác với việc truyền riêng một phần tử <code>a[3]</code> chỉ truyền bản sao giá trị).</li></ul>",
        "code": "#include <stdio.h>\n\n// Thay đổi trực tiếp từng phần tử của mảng gốc thành lập phương\nvoid cube(int a[], int size) {\n    for (int j = 0; j < size; j++) {\n        a[j] = a[j] * a[j] * a[j];\n    }\n}\n\nint main(void) {\n    int x[4] = {1, 2, 3, 4};\n    cube(x, 4);   // Truyền tên mảng (địa chỉ phần tử đầu) và kích thước\n    for (int i = 0; i < 4; i++) printf(\"%d \", x[i]);   // 1 8 27 64\n    printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Truyền mảng vào hàm để biến đổi trực tiếp dữ liệu tại chỗ"
      },
      {
        "heading": "5. File Tiêu đề (Headers) và Macro tiền xử lý #define",
        "content": "<p>Các chỉ thị bắt đầu bằng dấu <code>#</code> được bộ <strong>tiền xử lý (preprocessor)</strong> xử lý bằng cách thay thế văn bản <em>trước khi</em> trình biên dịch chạy.</p><ul><li><code>#include &lt;header.h&gt;</code>: Tìm kiếm file tiêu đề trong thư mục hệ thống của trình biên dịch (như <code>stdio.h</code>, <code>stdlib.h</code>, <code>ctype.h</code>).</li><li><code>#include \"myheader.h\"</code>: Tìm kiếm file tiêu đề tự viết trong thư mục dự án hiện tại trước.</li><li><strong>Macro có tham số <code>#define</code>:</strong> Vì chỉ thay thế văn bản thuần túy chứ không tính giá trị đối số trước như hàm thật, nên viết <code>#define sqr(x) x * x</code> cực kỳ nguy hiểm: <code>sqr(a + b)</code> sẽ bung ra thành <code>a + b * a + b</code>! <strong>Quy tắc vàng:</strong> Luôn bọc ngoặc đơn quanh MỖI tham số và toàn bộ thân macro: <code>#define SQR(x) ((x) * (x))</code>.</li></ul>",
        "code": "#include <stdio.h>\n#define PI 3.14159\n#define BAD_SQR(x)  x * x          // NGUY HIỂM: thiếu ngoặc!\n#define GOOD_SQR(x) ((x) * (x))    // AN TOÀN: đủ ngoặc đơn\n\nint main(void) {\n    // BAD_SQR(3 + 2)  bung thành: 3 + 2 * 3 + 2 = 11 (SAI!)\n    // GOOD_SQR(3 + 2) bung thành: ((3 + 2) * (3 + 2)) = 25 (ĐÚNG)\n    printf(\"BAD_SQR(3+2)  = %d\\n\", BAD_SQR(3 + 2));\n    printf(\"GOOD_SQR(3+2) = %d\\n\", GOOD_SQR(3 + 2));\n    return 0;\n}",
        "codeCaption": "Bẫy mở rộng văn bản của macro #define thiếu ngoặc và cách viết chuẩn"
      }
    ],
    "pitfalls": [
      "Viết hàm swap(int a, int b) dùng truyền tham trị nhưng kỳ vọng biến trong main() bị hoán đổi: hàm chỉ đổi hai bản sao rồi hủy đi. Phải truyền con trỏ void swap(int *a, int *b).",
      "Gọi hàm phụ trong main() khi hàm phụ định nghĩa bên dưới mà quên khai báo Function Prototype ở đầu file.",
      "Tính kích thước mảng bằng sizeof(a) / sizeof(a[0]) bên trong một hàm nhận tham số int a[]: trong hàm, a đã suy biến thành con trỏ int*, nên sizeof(a) chỉ trả về kích thước con trỏ (4 hoặc 8 byte) chứ không phải kích thước mảng!",
      "Viết macro có tham số thiếu ngoặc như #define SQR(x) x*x hoặc truyền biểu thức có tác dụng phụ như SQR(i++) (làm i bị tăng hai lần!).",
      "Khai báo biến cục bộ trùng tên với biến toàn cục khiến biến toàn cục bị che khuất (shadowed), làm chương trình cập nhật nhầm biến."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm int power(int base, int exp) tính base^exp (với exp >= 0) mà không dùng hàm pow() của math.h.",
        "hint": "Khởi tạo result = 1, lặp exp lần nhân dồn result *= base rồi trả về result. Trường hợp exp = 0 tự động trả về 1.",
        "solutionCode": "#include <stdio.h>\n\nint power(int base, int exp) {\n    int result = 1;\n    for (int i = 0; i < exp; i++) {\n        result *= base;\n    }\n    return result;\n}\n\nint main(void) {\n    printf(\"2^0 = %d\\n\", power(2, 0));\n    printf(\"2^5 = %d\\n\", power(2, 5));\n    printf(\"3^4 = %d\\n\", power(3, 4));\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm void swap(int *a, int *b) hoán đổi giá trị của hai biến số nguyên bằng con trỏ và kiểm chứng trong main().",
        "hint": "Bên trong hàm dùng biến tạm int tmp = *a; *a = *b; *b = tmp;. Tại main() truyền địa chỉ swap(&x, &y).",
        "solutionCode": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int tmp = *a;\n    *a = *b;\n    *b = tmp;\n}\n\nint main(void) {\n    int x = 10, y = 25;\n    printf(\"Truoc swap: x = %d, y = %d\\n\", x, y);\n    swap(&x, &y);\n    printf(\"Sau swap  : x = %d, y = %d\\n\", x, y);\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm int isPalindrome(int n) trả về 1 nếu số nguyên không âm n là số đối xứng (đọc xuôi ngược giống nhau, vd 12321), ngược lại trả về 0.",
        "hint": "Nếu n < 0 trả về 0. Đảo ngược các chữ số của n thành biến rev, rồi trả về (rev == original).",
        "solutionCode": "#include <stdio.h>\n\nint isPalindrome(int n) {\n    if (n < 0) return 0;\n    int orig = n, rev = 0;\n    while (n > 0) {\n        rev = rev * 10 + (n % 10);\n        n /= 10;\n    }\n    return (rev == orig);\n}\n\nint main(void) {\n    printf(\"12321 -> %d\\n\", isPalindrome(12321));\n    printf(\"1234  -> %d\\n\", isPalindrome(1234));\n    printf(\"0     -> %d\\n\", isPalindrome(0));\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch07",
    "number": "Chương 07",
    "group": "Mảng, Hàm & Công cụ",
    "title": "Kiểm thử Đơn vị Hàm (Unit Testing)",
    "subtitle": "Tư duy Arrange-Act-Assert, cơ chế assert(), tự viết macro/harness, test vectors và framework Unity.",
    "summary": "Chương 07 giới thiệu kỹ thuật kiểm thử tự động cho các hàm C — kỹ năng quan trọng trong phát triển phần mềm hiện đại và hệ thống nhúng. Bạn sẽ tìm hiểu từ macro chuẩn assert() và cách nó hoạt động bên trong, tự xây dựng macro MY_ASSERT và bộ test vector bằng struct, tư duy TDD/Regression Testing cho tới cách sử dụng hoàn chỉnh framework Unity.",
    "objectives": [
      "Trình bày khái niệm Unit Test, mô hình Arrange-Act-Assert (AAA) và nguyên tắc bao phủ trường hợp biên cùng mọi nhánh thực thi.",
      "Giải thích cách macro assert() hoạt động bên trong (#expr, __FILE__, __LINE__, __func__, NDEBUG) và tự viết macro assert an toàn với do { ... } while (0).",
      "Xây dựng bộ kiểm thử Pass/Fail harness và bảng Test Vectors bằng mảng struct để chạy hàng loạt ca kiểm thử trong một vòng lặp.",
      "Hiểu khái niệm Kiểm thử hồi quy (Regression Testing) và chu trình Phát triển hướng kiểm thử TDD (Red → Green → Refactor).",
      "Thiết lập, biên dịch và viết test suite với Unity Test Framework (setUp, tearDown, UNITY_BEGIN, RUN_TEST, UNITY_END và các macro TEST_ASSERT_*)."
    ],
    "sections": [
      {
        "heading": "1. Khái niệm Unit Test và Cấu trúc Arrange–Act–Assert (AAA)",
        "content": "<p>Nhập lại dữ liệu bằng tay sau mỗi lần sửa code rất tốn công và dễ sót lỗi. <strong>Kiểm thử đơn vị (Unit Testing)</strong> tự động hóa việc kiểm tra từng đơn vị nhỏ nhất (thường là một hàm) với đầu vào xác định và so sánh tự động với kết quả kỳ vọng — vừa phát hiện lỗi sớm, vừa đóng vai trò tài liệu sống và giúp tự tin tái cấu trúc (refactor) mã nguồn.</p><ul><li><strong>Arrange (Chuẩn bị):</strong> Thiết lập dữ liệu đầu vào và trạng thái cần thiết.</li><li><strong>Act (Thực thi):</strong> Gọi hàm cần kiểm thử đúng một lần.</li><li><strong>Assert (Khẳng định):</strong> So sánh kết quả thực tế với kỳ vọng; báo lỗi rõ ràng nếu sai lệch.</li></ul><p>Quy ước đặt tên hàm kiểm thử: <code>void test_&lt;tenHam&gt;(void)</code> và gọi lần lượt tất cả các hàm test trong <code>main()</code>.</p>",
        "code": "#include <assert.h>\n#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\n\nvoid test_add(void) {\n    // 1. Arrange: chuẩn bị đầu vào\n    int a = 2, b = 3;\n    // 2. Act: gọi hàm cần kiểm thử\n    int result = add(a, b);\n    // 3. Assert: kiểm tra kết quả kỳ vọng\n    assert(result == 5);\n    assert(add(-1, 1) == 0);\n    printf(\"test_add: OK\\n\");\n}\n\nint main(void) {\n    test_add();\n    return 0;\n}",
        "codeCaption": "Cấu trúc một Unit Test chuẩn theo mô hình Arrange-Act-Assert"
      },
      {
        "heading": "2. Giải phẫu assert() và Tự viết Macro MY_ASSERT",
        "content": "<p><code>assert(condition)</code> trong <code>&lt;assert.h&gt;</code> <strong>không phải hàm thật mà là một MACRO</strong>. Nếu điều kiện sai, nó in biểu thức bị lỗi, tên file, số dòng rồi gọi <code>abort()</code> dừng ngay chương trình. Nếu định nghĩa <code>#define NDEBUG</code> trước <code>#include &lt;assert.h&gt;</code>, mọi lệnh <code>assert()</code> sẽ bị vô hiệu hóa (chỉ dùng cho bản phát hành release, tuyệt đối không dùng khi chạy test).</p><ul><li><strong>Toán tử chuỗi hóa <code>#expr</code> (stringification):</strong> Tự động biến đoạn mã <code>expr</code> thành chuỗi ký tự để in thông báo lỗi mà không phải gõ lại hai lần.</li><li><strong>Macro định sẵn của trình biên dịch:</strong> <code>__FILE__</code> (tên tệp), <code>__LINE__</code> (số dòng), <code>__func__</code> (tên hàm hiện tại).</li><li><strong>Tự viết macro <code>MY_ASSERT</code>:</strong> Để <em>đếm số ca pass/fail và tiếp tục chạy hết bộ test</em> thay vì dừng ngang như <code>assert()</code>. Luôn bọc thân macro nhiều câu lệnh trong <strong><code>do { ... } while (0)</code></strong> để <code>MY_ASSERT(x);</code> hoạt động an toàn như một câu lệnh đơn trong mọi khối <code>if/else</code>.</li></ul>",
        "code": "#include <stdio.h>\n\nint g_total = 0, g_passed = 0;\n\n// Macro assert tự viết: in lỗi rồi tiếp tục chạy, bọc an toàn trong do-while(0)\n#define MY_ASSERT(expr) do {                                        \\\n    g_total++;                                                      \\\n    if (expr) { g_passed++; }                                       \\\n    else printf(\"FAIL %s:%d: %s\\n\", __FILE__, __LINE__, #expr);    \\\n} while (0)\n\nint square(int n) { return n * n; }\n\nint main(void) {\n    MY_ASSERT(square(3) == 9);\n    MY_ASSERT(square(0) == 0);\n    MY_ASSERT(square(-4) == 16);\n    printf(\"%d/%d assertions passed\\n\", g_passed, g_total);\n    return (g_passed == g_total) ? 0 : 1;   // Exit code chuẩn cho CI\n}",
        "codeCaption": "Tự viết macro MY_ASSERT sử dụng #expr, __FILE__, __LINE__ và do { ... } while (0)"
      },
      {
        "heading": "3. Kiểm thử Biên, Bao phủ Nhánh và Bộ Test Harness",
        "content": "<p>Chỉ kiểm thử các trường hợp thông thường (\"happy path\") rất dễ bỏ sót lỗi. Một bộ kiểm thử tốt cần đảm bảo:</p><ul><li><strong>Trường hợp biên (Edge Cases):</strong> Số 0, số âm, giá trị nhỏ nhất/lớn nhất; với mảng và chuỗi là rỗng, 1 phần tử và kích thước tối đa.</li><li><strong>Bao phủ mọi nhánh thực thi (Multiple Return Paths):</strong> Mỗi nhánh <code>if/else</code>, thoát vòng lặp hay <code>switch</code> phải được kích hoạt ít nhất một lần. Ví dụ hàm <code>isPrime()</code> có 3 nhánh độc lập: <code>n &lt; 2</code> (quá nhỏ), tìm thấy ước (hợp số), và không có ước (nguyên tố).</li><li><strong>Test Harness <code>check(name, expected, actual)</code>:</strong> Hàm phụ trợ in rõ giá trị kỳ vọng vs thực tế và thống kê tổng số PASS/FAIL sau khi chạy hết tất cả các test.</li></ul>",
        "code": "#include <stdio.h>\n\nint isPrime(int n) {\n    if (n < 2) return 0;                 // Nhánh 1: quá nhỏ\n    for (int i = 2; i * i <= n; i++)\n        if (n % i == 0) return 0;        // Nhánh 2: có ước\n    return 1;                            // Nhánh 3: nguyên tố\n}\n\nint passed = 0, total = 0;\nvoid check(const char *name, int expected, int actual) {\n    total++;\n    if (expected == actual) { passed++; printf(\"PASS: %s\\n\", name); }\n    else printf(\"FAIL: %s (ky vong %d, thuc te %d)\\n\", name, expected, actual);\n}\n\nint main(void) {\n    check(\"0 khong nguyen to\", 0, isPrime(0));\n    check(\"2 la nguyen to\",    1, isPrime(2));\n    check(\"9 chia het cho 3\",  0, isPrime(9));\n    check(\"17 la nguyen to\",   1, isPrime(17));\n    printf(\"Tong ket: %d/%d tests passed\\n\", passed, total);\n    return 0;\n}",
        "codeCaption": "Bộ Pass/Fail test harness kiểm thử đủ 3 nhánh trả về của hàm isPrime()"
      },
      {
        "heading": "4. Tổ chức Kiểm thử bằng Bảng Test Vectors",
        "content": "<p>Thay vì lặp đi lặp lại hàng chục lời gọi <code>check(...)</code> rời rạc, ta gom dữ liệu kiểm thử thành một <strong>bảng Test Vectors</strong>:</p><ul><li>Mỗi dòng (một <strong>test vector</strong>) là một <code>struct</code> chứa tên ca kiểm thử, các tham số đầu vào và giá trị kỳ vọng.</li><li>Thu thập tất cả các dòng vào một mảng và dùng <strong>một vòng lặp duy nhất</strong> (với số dòng tự tính bằng <code>sizeof(cases) / sizeof(cases[0])</code>) để chạy toàn bộ bảng.</li><li><strong>Nguyên tắc thiết kế bảng tốt:</strong> Bao phủ đủ 3 họ dữ liệu (typical, boundary, invalid); ghi chú tên từng dòng; và <strong>tính giá trị kỳ vọng độc lập bằng tay/đặc tả</strong> (không chạy hàm rồi chép ngược kết quả!).</li></ul>",
        "code": "#include <stdio.h>\n\nint power(int base, int exp) {\n    int res = 1;\n    for (int i = 0; i < exp; i++) res *= base;\n    return res;\n}\n\ntypedef struct { const char *name; int base, exp, expected; } PowerCase;\n\nint main(void) {\n    PowerCase cases[] = {\n        {\"truong hop thuong\",  2, 3,  8},\n        {\"bien: so mu 0\",      2, 0,  1},\n        {\"bien: co so 0\",      0, 5,  0},\n        {\"co so am\",          -2, 2,  4},\n    };\n    int n = sizeof(cases) / sizeof(cases[0]), failures = 0;\n    for (int i = 0; i < n; i++) {\n        int actual = power(cases[i].base, cases[i].exp);\n        int ok = (actual == cases[i].expected);\n        printf(\"%s - %s\\n\", ok ? \"PASS\" : \"FAIL\", cases[i].name);\n        if (!ok) failures++;\n    }\n    printf(\"Ket qua: %d/%d passed\\n\", n - failures, n);\n    return failures ? 1 : 0;\n}",
        "codeCaption": "Chạy tự động bảng test vector cho hàm power() bằng mảng struct"
      },
      {
        "heading": "5. Kiểm thử Hồi quy (Regression Testing) và TDD",
        "content": "<p><strong>Kiểm thử hồi quy (Regression Testing):</strong> Một <em>regression</em> là lỗi tái xuất hiện trên phần code trước đây từng chạy đúng. Hãy giữ lại toàn bộ test cũ và chạy lại <strong>toàn bộ bộ test</strong> sau mỗi thay đổi để tạo lưới an toàn bảo vệ chương trình.</p><p><strong>Phát triển hướng kiểm thử — TDD (Test-Driven Development):</strong> Đảo ngược trình tự thông thường qua vòng lặp 3 bước:</p><ul><li><strong>1. Red (Đỏ):</strong> Viết bài kiểm thử TRƯỚC khi viết hàm → chạy thử để chắc chắn test báo lỗi (thậm chí chưa biên dịch được).</li><li><strong>2. Green (Xanh):</strong> Viết đoạn code đơn giản tối thiểu vừa đủ để test đó pass.</li><li><strong>3. Refactor (Tái cấu trúc):</strong> Dọn dẹp, tối ưu mã nguồn đồng thời chạy lại test liên tục để bảo đảm không làm hỏng tính đúng đắn.</li></ul>",
        "code": "/* Minh họa chu trình TDD và Regression Testing */\n// Bước 1 (RED): viết test trước khi có hàm square()\n// assert(square(4) == 16);\n\n// Bước 2 (GREEN): cài đặt tối thiểu để pass\nint square(int n) { return n * n; }\n\n// Bước 3 (REFACTOR + REGRESSION): chạy lại TOÀN BỘ bộ test cũ lẫn mới\n/*\nint main(void) {\n    test_add();       // viết tháng trước\n    test_isPrime();   // viết tuần trước\n    test_square();    // viết hôm nay\n    return 0;\n}\n*/",
        "codeCaption": "Chu trình 3 bước Red-Green-Refactor của TDD và chạy toàn bộ bộ test hồi quy"
      },
      {
        "heading": "6. Framework Kiểm thử Unity cho Ngôn ngữ C",
        "content": "<p><strong>Unity</strong> là framework unit-testing viết hoàn toàn bằng C thuần, cực nhẹ (chỉ gồm đúng 3 tệp: <code>unity.h</code>, <code>unity_internals.h</code>, <code>unity.c</code>), rất phổ biến trong lập trình C và hệ thống nhúng. Biên dịch trực tiếp bằng GCC: <code>gcc test_mathops.c mathops.c unity/unity.c -Iunity -o test_runner</code>.</p><table><thead><tr><th>Macro / Hàm Unity</th><th>Công dụng</th></tr></thead><tbody><tr><td><code>TEST_ASSERT_TRUE(cond)</code> / <code>FALSE</code></td><td>Kiểm tra biểu thức đúng / sai cơ bản</td></tr><tr><td><code>TEST_ASSERT_EQUAL_INT(exp, act)</code></td><td>So sánh số nguyên, báo rõ <code>Expected X Was Y</code></td></tr><tr><td><code>TEST_ASSERT_EQUAL_STRING(exp, act)</code></td><td>So sánh nội dung chuỗi C (không bao giờ dùng <code>==</code>)</td></tr><tr><td><code>TEST_ASSERT_FLOAT_WITHIN(delta, exp, act)</code></td><td>So sánh số thực trong khoảng sai số <code>delta</code></td></tr><tr><td><code>setUp(void)</code> / <code>tearDown(void)</code></td><td>Chạy tự động TRƯỚC và SAU mỗi test để reset/dọn tài nguyên</td></tr><tr><td><code>UNITY_BEGIN()</code> / <code>RUN_TEST(fn)</code> / <code>UNITY_END()</code></td><td>Khởi chạy bộ test, ghi nhận từng hàm test và trả về số lỗi (dùng cho CI)</td></tr></tbody></table>",
        "code": "// test_mathops.c — Biên dịch: gcc test_mathops.c mathops.c unity.c -I. -o test_runner\n#include \"unity.h\"\n#include \"mathops.h\"    // Khai báo: int power(int base, int exp);\n\nvoid setUp(void)    { /* Khởi tạo / reset trạng thái trước mỗi test */ }\nvoid tearDown(void) { /* Giải phóng tài nguyên sau mỗi test */ }\n\nvoid test_power_typical(void)       { TEST_ASSERT_EQUAL_INT(8, power(2, 3)); }\nvoid test_power_exponent_zero(void) { TEST_ASSERT_EQUAL_INT(1, power(2, 0)); }\nvoid test_power_base_zero(void)     { TEST_ASSERT_EQUAL_INT(0, power(0, 5)); }\n\nint main(void) {\n    UNITY_BEGIN();\n    RUN_TEST(test_power_typical);\n    RUN_TEST(test_power_exponent_zero);\n    RUN_TEST(test_power_base_zero);\n    return UNITY_END();   // Trả về 0 nếu mọi test pass, >0 nếu có lỗi\n}",
        "codeCaption": "Một tệp kiểm thử Unity hoàn chỉnh với setUp, tearDown và RUN_TEST"
      }
    ],
    "pitfalls": [
      "Dùng toán tử == để so sánh số thực float/double (dễ sai vì sai số làm tròn) hoặc so sánh hai chuỗi C (so sánh địa chỉ thay vì nội dung): phải dùng sai số tolerance (fabs(a-b) <= eps / TEST_ASSERT_FLOAT_WITHIN) và strcmp() / TEST_ASSERT_EQUAL_STRING.",
      "Tự viết macro assert gồm nhiều câu lệnh mà không bọc trong do { ... } while (0): khi dùng trong lệnh if (cond) MY_ASSERT(x); else ... sẽ gây lỗi cú pháp hoặc lệch logic.",
      "Chia sẻ biến toàn cục bị thay đổi giữa các hàm test mà không reset trong setUp(): khiến kết quả test sau phụ thuộc ngầm vào thứ tự chạy của test trước.",
      "Định nghĩa NDEBUG khi biên dịch file kiểm thử: toàn bộ các lệnh assert() chuẩn bị xóa sạch khiến bộ test luôn báo qua dù code bị sai!",
      "Chạy thử hàm cần test rồi chép kết quả làm giá trị expected thay vì tự tính độc lập theo đặc tả: nếu hàm vốn có bug thì bài test sẽ hợp thức hóa luôn bug đó."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm isPalindrome(const char *s) kiểm tra chuỗi đối xứng và tổ chức bộ kiểm thử dạng bảng Test Vectors bao phủ: chuỗi rỗng, 1 ký tự, chuỗi đối xứng và chuỗi không đối xứng.",
        "hint": "Dùng hai chỉ số l = 0 và r = strlen(s) - 1 tiến vào giữa; nếu s[l] != s[r] trả về 0. Tạo struct { const char *name; const char *input; int expected; } rồi chạy qua một vòng lặp.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\nint isPalindrome(const char *s) {\n    int l = 0, r = (int)strlen(s) - 1;\n    while (l < r) {\n        if (s[l] != s[r]) return 0;\n        l++; r--;\n    }\n    return 1;\n}\n\ntypedef struct { const char *name; const char *input; int expected; } PalCase;\n\nint main(void) {\n    PalCase cases[] = {\n        {\"chuoi rong\",       \"\",       1},\n        {\"mot ky tu\",        \"a\",      1},\n        {\"doi xung chan\",    \"abba\",   1},\n        {\"doi xung le\",      \"madam\",  1},\n        {\"khong doi xung\",   \"hello\",  0},\n    };\n    int n = sizeof(cases) / sizeof(cases[0]), fails = 0;\n    for (int i = 0; i < n; i++) {\n        int got = isPalindrome(cases[i].input);\n        if (got == cases[i].expected) printf(\"PASS: %s\\n\", cases[i].name);\n        else { fails++; printf(\"FAIL: %s (exp %d, got %d)\\n\", cases[i].name, cases[i].expected, got); }\n    }\n    return fails ? 1 : 0;\n}"
      },
      {
        "prompt": "Tự viết macro ASSERT_EQ(expected, actual) sử dụng #actual, __FILE__, __LINE__ và do { ... } while (0) để in cả hai giá trị khi lệch nhau, rồi áp dụng kiểm thử hàm power().",
        "hint": "Lưu expected và actual vào hai biến cục bộ bên trong khối do { ... } while (0) để tránh đánh giá biểu thức actual hai lần (nếu actual là lời gọi hàm).",
        "solutionCode": "#include <stdio.h>\n\nint g_total = 0, g_failed = 0;\n\n#define ASSERT_EQ(expected, actual) do {                                        \\\n    int _exp = (expected);                                                      \\\n    int _act = (actual);                                                        \\\n    g_total++;                                                                  \\\n    if (_exp != _act) {                                                         \\\n        g_failed++;                                                             \\\n        printf(\"FAIL %s:%d [%s]: expected %d, got %d\\n\",                        \\\n               __FILE__, __LINE__, #actual, _exp, _act);                        \\\n    }                                                                           \\\n} while (0)\n\nint power(int base, int exp) {\n    int r = 1;\n    for (int i = 0; i < exp; i++) r *= base;\n    return r;\n}\n\nint main(void) {\n    ASSERT_EQ(1, power(2, 0));\n    ASSERT_EQ(8, power(2, 3));\n    ASSERT_EQ(0, power(0, 4));\n    printf(\"Passed %d/%d\\n\", g_total - g_failed, g_total);\n    return g_failed ? 1 : 0;\n}"
      },
      {
        "prompt": "Viết hàm harness checkEqualFloat(const char *name, double expected, double actual, double tolerance) để so sánh kết quả số thực an toàn theo sai số cho phép.",
        "hint": "Dùng fabs(expected - actual) <= tolerance (từ <math.h>) thay vì phép so sánh bằng ==.",
        "solutionCode": "#include <stdio.h>\n#include <math.h>\n\nint g_pass = 0, g_all = 0;\n\nvoid checkEqualFloat(const char *name, double expected, double actual, double tol) {\n    g_all++;\n    if (fabs(expected - actual) <= tol) {\n        g_pass++;\n        printf(\"PASS: %s\\n\", name);\n    } else {\n        printf(\"FAIL: %s (expected %.6lf, got %.6lf, tol %.6lf)\\n\",\n               name, expected, actual, tol);\n    }\n}\n\nint main(void) {\n    checkEqualFloat(\"0.1 + 0.2 == 0.3\", 0.3, 0.1 + 0.2, 1e-9);\n    checkEqualFloat(\"sqrt(2)\", 1.414213, sqrt(2.0), 1e-5);\n    printf(\"Summary: %d/%d passed\\n\", g_pass, g_all);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch08",
    "number": "Chương 08",
    "group": "Mảng, Hàm & Công cụ",
    "title": "Makefile và Tự động hóa Biên dịch",
    "subtitle": "Sử dụng GNU Make để biên dịch từng phần, liên kết, chạy kiểm thử và dọn dẹp dự án C nhiều tệp.",
    "summary": "Chương 08 hướng dẫn cách tự động hóa quy trình xây dựng (build) cho các dự án C nhiều tệp bằng GNU Make. Bạn sẽ nắm cấu trúc quy tắc (target, prerequisite, recipe), biến và biến tự động ($@, $<, $^), biên dịch tách tệp đối tượng (.o) bằng pattern rule, khai báo .PHONY, theo dõi phụ thuộc header và tích hợp chạy unit test chỉ với một lệnh make.",
    "objectives": [
      "Giải thích cơ chế so sánh dấu thời gian (timestamp) của GNU Make để chỉ biên dịch lại những tệp nguồn thay đổi.",
      "Viết đúng cú pháp quy tắc Makefile (target, prerequisites, recipe thụt lề bằng phím TAB) và định nghĩa biến CC, CFLAGS.",
      "Sử dụng thành thạo 3 biến tự động ($@, $<, $^), quy tắc mẫu (%.o: %.c) và phép thay thế SRCS/OBJS.",
      "Thiết kế nhiều target (all, test, clean), giải thích vai trò bắt buộc của .PHONY và quản lý phụ thuộc file tiêu đề (.h).",
      "Vận dụng các tùy chọn dòng lệnh của make (make target, make -B, make -j4, ghi đè biến từ dòng lệnh)."
    ],
    "sections": [
      {
        "heading": "1. Tại sao dùng Makefile và Giải phẫu một Quy tắc (Rule)",
        "content": "<p>Gõ tay lệnh <code>gcc</code> sau mỗi lần sửa mã nguồn rất dễ quên biên dịch lại tệp đã sửa hoặc quên liên kết lại tệp <code>.o</code>. <strong>GNU Make</strong> giải quyết triệt để bằng cách đọc tệp tên <code>Makefile</code> (chữ M viết hoa) và <strong>so sánh dấu thời gian chỉnh sửa (timestamp)</strong> để chỉ biên dịch lại những gì cũ hơn.</p><ul><li><strong>Cấu trúc 1 quy tắc:</strong> <code>target: prerequisite1 prerequisite2</code> (dòng phụ thuộc), theo sau là các dòng <strong>recipe</strong> (lệnh thực thi).</li><li><strong>Quy tắc TAB bắt buộc:</strong> Mỗi dòng recipe PHẢI thụt lề bằng một ký tự <strong>TAB thật</strong> (dùng dấu cách sẽ báo lỗi <code>missing separator</code>!).</li><li><strong>Khi nào target được build lại?</strong> Khi tệp <code>target</code> chưa tồn tại, HOẶC có ít nhất một <code>prerequisite</code> mới hơn <code>target</code>.</li><li>Gõ lệnh <code>make</code> không kèm tham số sẽ luôn thực thi <strong>target đầu tiên</strong> tìm thấy trong tệp (theo quy ước đặt tên là <code>all</code>).</li></ul>",
        "code": "# Makefile tối giản biên dịch 1 tệp nguồn hello.c\n# Lưu ý: dòng lệnh bên dưới PHẢI thụt lề bằng ký tự TAB!\n\nCC = gcc\nCFLAGS = -Wall -Wextra -std=c11\n\nhello: hello.c\n\t$(CC) $(CFLAGS) hello.c -o hello\n\nclean:\n\trm -f hello\n\n.PHONY: clean",
        "codeCaption": "Makefile tối giản sử dụng biến CC, CFLAGS và target clean"
      },
      {
        "heading": "2. Biến trong Makefile và Biến tự động ($@, $<, $^)",
        "content": "<p>Biến giúp khai báo tên trình biên dịch (<code>CC</code>) và cờ cảnh báo (<code>CFLAGS = -Wall -Wextra -std=c11</code>) tại một nơi duy nhất, tham chiếu bằng <code>$(NAME)</code>.</p><ul><li><strong>Phân biệt <code>=</code> và <code>:=</code>:</strong> Phép gán <code>=</code> là <em>recursively expanded</em> (đánh giá trễ mỗi khi được dùng); phép gán <code>:=</code> là <em>simply expanded</em> (đánh giá một lần ngay tại chỗ).</li></ul><p><strong>3 biến tự động (Automatic Variables) quan trọng nhất:</strong></p><table><thead><tr><th>Biến tự động</th><th>Ý nghĩa trong quy tắc hiện tại</th><th>Ví dụ với <code>app: main.o math.o</code></th></tr></thead><tbody><tr><td><code>$@</code></td><td>Tên của <strong>target</strong> hiện tại</td><td><code>app</code></td></tr><tr><td><code>$&lt;</code></td><td>Tên của <strong>prerequisite ĐẦU TIÊN</strong></td><td><code>main.o</code></td></tr><tr><td><code>$^</code></td><td><strong>TẤT CẢ prerequisites</strong>, cách nhau bởi dấu cách</td><td><code>main.o math.o</code></td></tr></tbody></table>",
        "code": "CC     := gcc\nCFLAGS := -Wall -Wextra -std=c11\n\n# Dùng $< (prerequisite đầu tiên) và $@ (tên target)\nhello: hello.c\n\t$(CC) $(CFLAGS) $< -o $@\n# Khi chạy sẽ bung thành: gcc -Wall -Wextra -std=c11 hello.c -o hello",
        "codeCaption": "Viết quy tắc tổng quát không lặp tên tệp nhờ biến tự động $< và $@"
      },
      {
        "heading": "3. Biên dịch đa tệp (.o), Pattern Rule và SRCS / OBJS",
        "content": "<p>Với dự án nhiều tệp C, ta tách làm 2 bước: (1) Biên dịch riêng từng tệp <code>.c</code> thành tệp đối tượng <code>.o</code> bằng cờ <code>gcc -c</code>; (2) Liên kết (link) toàn bộ các tệp <code>.o</code> thành tệp thực thi cuối cùng. Lợi ích lớn: khi chỉ sửa 1 tệp <code>.c</code>, chỉ tệp đó cần biên dịch lại, các tệp <code>.o</code> khác được tái sử dụng ngay!</p><ul><li><strong>Pattern Rule (<code>%.o: %.c</code>):</strong> Dấu <code>%</code> đóng vai trò ký tự đại diện khớp với mọi tên tệp — một quy tắc mẫu duy nhất thay thế cho hàng chục quy tắc rời rạc.</li><li><strong>Tự sinh danh sách <code>OBJS</code>:</strong> Liệt kê tất cả tệp nguồn trong <code>SRCS</code>, rồi dùng phép thế hậu tố <code>OBJS = $(SRCS:.c=.o)</code> để tự động tạo danh sách <code>.o</code> tương ứng. Khi thêm tệp nguồn mới, chỉ cần sửa đúng 1 dòng <code>SRCS</code>.</li></ul>",
        "code": "CC     = gcc\nCFLAGS = -Wall -Wextra -std=c11\nSRCS   = main.c mathops.c\nOBJS   = $(SRCS:.c=.o)     # Tự suy ra: main.o mathops.o\n\ncalc: $(OBJS)\n\t$(CC) $(OBJS) -o $@\n\n# Pattern rule: biên dịch bất kỳ file X.c nào thành X.o\n%.o: %.c\n\t$(CC) $(CFLAGS) -c $< -o $@",
        "codeCaption": "Dùng SRCS/OBJS và pattern rule %.o: %.c cho dự án nhiều tệp"
      },
      {
        "heading": "4. Đa Target (all, test, clean) và Khai báo .PHONY",
        "content": "<p>Một <code>Makefile</code> hoàn chỉnh thường định nghĩa đồng thời 3 nhóm target: <code>all</code> (build chương trình chính), <code>test</code> (build và chạy bộ Unit Test từ Chương 07), và <code>clean</code> (xóa toàn bộ tệp sinh ra như <code>*.o</code>, binary để sẵn sàng build sạch bằng <code>make clean &amp;&amp; make</code>).</p><ul><li><strong>Tại sao PHẢI khai báo <code>.PHONY: all test clean</code>?</strong> Các target này là tên lệnh chứ không phải tên tệp thực tế. Nếu không khai báo <code>.PHONY</code> mà trong thư mục vô tình tồn tại một tệp tên là <code>clean</code>, lệnh <code>make clean</code> sẽ tưởng target đã \"up to date\" và <strong>im lặng không chạy gì cả</strong>!</li><li><strong>Target <code>clean</code> an toàn:</strong> Dùng <code>rm -f</code> để không báo lỗi nếu tệp đã bị xóa trước đó, và tuyệt đối chỉ xóa tệp do quá trình build sinh ra (không bao giờ xóa <code>*.c</code> hay <code>*.h</code>).</li><li><strong>Target <code>test</code> tích hợp CI:</strong> Nếu chương trình test trả về mã khác 0 (hoặc abort do <code>assert</code>), <code>make test</code> sẽ lập tức báo thất bại.</li></ul>",
        "code": "CC     = gcc\nCFLAGS = -Wall -Wextra -std=c11\nSRCS   = main.c mathops.c\nOBJS   = $(SRCS:.c=.o)\nTARGET = calc\n\nall: $(TARGET)\n\n$(TARGET): $(OBJS)\n\t$(CC) $(OBJS) -o $@\n\n%.o: %.c mathops.h\n\t$(CC) $(CFLAGS) -c $< -o $@\n\ntest: test_mathops\n\t./test_mathops\n\ntest_mathops: test_mathops.o mathops.o\n\t$(CC) $^ -o $@\n\nclean:\n\trm -f *.o $(TARGET) test_mathops\n\n.PHONY: all test clean",
        "codeCaption": "Makefile hoàn chỉnh cho dự án nhiều tệp tích hợp build, test và clean"
      },
      {
        "heading": "5. Phụ thuộc Header và Các tùy chọn dòng lệnh của Make",
        "content": "<p><strong>Phụ thuộc tệp tiêu đề (Header Dependencies):</strong> Nếu <code>mathops.c</code> có <code>#include \"mathops.h\"</code> nhưng quy tắc <code>%.o: %.c</code> không liệt kê <code>mathops.h</code>, thì khi bạn chỉ sửa file <code>.h</code>, <code>make</code> sẽ không biên dịch lại <code>mathops.o</code> (gây lỗi \"đã sửa bug nhưng chạy vẫn sai\"). Giải pháp cơ bản là liệt kê header vào prerequisites (<code>%.o: %.c mathops.h</code>); các dự án lớn tự sinh danh sách phụ thuộc bằng cờ <code>gcc -MMD -MP</code>.</p><table><thead><tr><th>Lệnh dòng lệnh</th><th>Tác dụng</th></tr></thead><tbody><tr><td><code>make</code></td><td>Build target mặc định (target đầu tiên, thường là <code>all</code>)</td></tr><tr><td><code>make test</code> / <code>make clean</code></td><td>Chạy riêng target được chỉ định và các phụ thuộc của nó</td></tr><tr><td><code>make -B</code></td><td>Ép build lại toàn bộ từ đầu, bỏ qua kiểm tra timestamp</td></tr><tr><td><code>make -j4</code></td><td>Chạy tối đa 4 quy tắc độc lập song song để tăng tốc biên dịch</td></tr><tr><td><code>make CFLAGS=-O2</code></td><td>Ghi đè giá trị biến chỉ cho lần chạy này mà không sửa Makefile</td></tr></tbody></table>",
        "code": "# Một số thao tác thường dùng với GNU Make trên terminal:\n$ make                    # Build chương trình chính (target all)\n$ make test               # Biên dịch và chạy bộ Unit Test\n$ make clean && make      # Dọn sạch và biên dịch lại hoàn toàn\n$ make -B                 # Ép build lại mọi tệp bất chấp timestamp\n$ make -j4                # Biên dịch song song 4 luồng các file .o độc lập\n$ make CFLAGS=\"-O2 -Wall\" # Ghi đè cờ tối ưu chỉ trong lần chạy này",
        "codeCaption": "Các lệnh GNU Make thiết yếu trong quy trình lập trình hằng ngày"
      }
    ],
    "pitfalls": [
      "Thụt lề dòng recipe bằng phím Space (dấu cách) thay vì phím TAB: GNU Make lập tức dừng và báo lỗi 'Makefile:N: *** missing separator. Stop.'.",
      "Quên khai báo .PHONY cho các target lệnh như all, clean, test: nếu thư mục có tệp trùng tên (vd tệp tên 'clean'), lệnh make clean sẽ không bao giờ chạy.",
      "Bỏ sót tệp tiêu đề (.h) trong danh sách prerequisites của quy tắc .o: khi thay đổi struct hoặc prototype trong file .h, các tệp .o cũ không được biên dịch lại gây lỗi runtime khó hiểu.",
      "Nhầm lẫn giữa gán trễ (=) và gán tức thì (:=), đặc biệt khi tự tham chiếu lại biến (như CFLAGS = $(CFLAGS) -g sẽ gây lỗi đệ quy vô hạn nếu dùng dấu = thay vì += hoặc :=).",
      "Viết sai lệnh xóa trong target clean (vd nhầm ký tự đại diện) khiến xóa luôn tệp mã nguồn .c hoặc .h."
    ],
    "exercises": [
      {
        "prompt": "Viết Makefile hoàn chỉnh cho dự án game gồm 3 tệp nguồn (main.c, board.c, rules.c) dùng chung tệp tiêu đề game.h, sử dụng SRCS/OBJS, pattern rule %.o: %.c, biến tự động và target clean.",
        "hint": "Khai báo SRCS = main.c board.c rules.c, OBJS = $(SRCS:.c=.o). Đặt game.h vào prerequisites của %.o: %.c game.h. Dùng $^ khi link và $<, $@ khi compile.",
        "solutionCode": "CC     = gcc\nCFLAGS = -Wall -Wextra -std=c11 -g\nSRCS   = main.c board.c rules.c\nOBJS   = $(SRCS:.c=.o)\nTARGET = guessGame\n\nall: $(TARGET)\n\n$(TARGET): $(OBJS)\n\t$(CC) $^ -o $@\n\n%.o: %.c game.h\n\t$(CC) $(CFLAGS) -c $< -o $@\n\nclean:\n\trm -f $(OBJS) $(TARGET)\n\n.PHONY: all clean"
      },
      {
        "prompt": "Mở rộng Makefile trên để thêm target run (chỉ build chương trình nếu cần, rồi chạy nó với dữ liệu đầu vào chuyển hướng từ tệp sample_input.txt).",
        "hint": "Cho target run phụ thuộc vào $(TARGET), recipe gọi ./$(TARGET) < sample_input.txt và thêm run vào .PHONY.",
        "solutionCode": "CC     = gcc\nCFLAGS = -Wall -Wextra -std=c11\nSRCS   = main.c board.c rules.c\nOBJS   = $(SRCS:.c=.o)\nTARGET = guessGame\n\nall: $(TARGET)\n\n$(TARGET): $(OBJS)\n\t$(CC) $^ -o $@\n\n%.o: %.c game.h\n\t$(CC) $(CFLAGS) -c $< -o $@\n\nrun: $(TARGET)\n\t./$(TARGET) < sample_input.txt\n\nclean:\n\trm -f $(OBJS) $(TARGET)\n\n.PHONY: all run clean"
      },
      {
        "prompt": "Viết Makefile cho module chuỗi vowels.c/vowels.h có tích hợp target test biên dịch và chạy tệp Unity test test_vowels.c (thư mục unity/ chứa unity.c và unity.h).",
        "hint": "Thêm cờ -Iunity khi biên dịch để tìm thấy unity.h; target test phụ thuộc test_runner và thực thi ./test_runner.",
        "solutionCode": "CC     = gcc\nCFLAGS = -Wall -Wextra -std=c11 -Iunity\n\ntest: test_runner\n\t./test_runner\n\ntest_runner: test_vowels.o vowels.o unity/unity.o\n\t$(CC) $^ -o $@\n\n%.o: %.c vowels.h\n\t$(CC) $(CFLAGS) -c $< -o $@\n\nunity/unity.o: unity/unity.c unity/unity.h\n\t$(CC) $(CFLAGS) -c $< -o $@\n\nclean:\n\trm -f *.o unity/*.o test_runner\n\n.PHONY: test clean"
      }
    ]
  },
  {
    "id": "ch09",
    "number": "Chương 09",
    "group": "Mảng, Hàm & Công cụ",
    "title": "Đệ quy (Recursion)",
    "subtitle": "Hàm tự gọi chính nó: điều kiện dừng, ngăn xếp lời gọi (Call Stack) và các bài toán kinh điển.",
    "summary": "Chương 09 khám phá kỹ thuật đệ quy — giải bài toán lớn bằng cách quy về phiên bản nhỏ hơn của chính nó. Bạn sẽ nắm vững hai thành phần bắt buộc (base case và recursive case), cơ chế khung ngăn xếp (stack frame) trong Call Stack, phân tích chi phí cây lời gọi Fibonacci, giải bài toán Tháp Hà Nội, lũy thừa nhanh O(log n) và so sánh đánh đổi giữa đệ quy với vòng lặp.",
    "objectives": [
      "Phân biệt đệ quy trực tiếp/gián tiếp và luôn xác định đúng hai phần bắt buộc: điều kiện dừng (base case) và bước đệ quy (recursive case).",
      "Truy vết cơ chế đẩy/lấy khung ngăn xếp (Call Stack) cho từng lời gọi đệ quy và giải thích nguyên nhân lỗi Stack Overflow.",
      "Cài đặt các bài toán đệ quy chuẩn: giai thừa, Fibonacci, tổ hợp C(n, r), UCLN Euclid, tổng chữ số, in chữ số ngược và lũy thừa nhanh O(log n).",
      "Trình bày tư duy giải và cài đặt bài toán Tháp Hà Nội (Tower of Hanoi) với công thức số bước tối thiểu 2^n - 1.",
      "So sánh ưu/nhược điểm giữa Đệ quy và Vòng lặp, đồng thời tránh 3 lỗi đệ quy phổ biến nhất."
    ],
    "sections": [
      {
        "heading": "1. Khái niệm Đệ quy, Base Case và Tư duy Quy nạp",
        "content": "<p><strong>Đệ quy (Recursion)</strong> là kỹ thuật hàm tự gọi lại chính nó — trực tiếp (<code>X</code> gọi <code>X</code>) hoặc gián tiếp (<code>X</code> gọi <code>Y</code>, <code>Y</code> gọi <code>X</code>) — để giải quyết một phiên bản nhỏ hơn của cùng bài toán.</p><p><strong>Mọi hàm đệ quy đúng đắn bắt buộc có 2 phần:</strong></p><ul><li><strong>Điều kiện dừng (Base Case):</strong> Trường hợp cơ sở đã biết sẵn đáp án trực tiếp, không gọi đệ quy tiếp — đảm bảo hàm dừng lại.</li><li><strong>Bước đệ quy (Recursive Case):</strong> Thu nhỏ kích thước bài toán tiến gần về base case rồi tự gọi lại hàm.</li></ul><p><strong>Cách thiết kế hàm đệ quy theo quy nạp toán học:</strong> (1) Viết base case trước tiên; (2) Tự hỏi \"Nếu giả sử lời gọi đệ quy đã giải đúng bài toán nhỏ hơn, tôi kết hợp nó thế nào để ra đáp án bài toán hiện tại?\"; (3) <em>Tin tưởng</em> vào lời gọi đệ quy thay vì cố lần mò từng tầng bên trong.</p>",
        "code": "#include <stdio.h>\n\n// 1. Tính giai thừa n!\nlong long fact(int n) {\n    if (n <= 1) return 1;          // Base case: 0! = 1! = 1\n    return n * fact(n - 1);        // Recursive case\n}\n\n// 2. In các chữ số của số nguyên không âm theo thứ tự ngược (2860 -> 0682)\nvoid printReverse(int j) {\n    if (j < 10) { printf(\"%d\", j); return; }   // Base case: 1 chữ số\n    printf(\"%d\", j % 10);                      // In chữ số cuối\n    printReverse(j / 10);                      // Đệ quy phần còn lại\n}\n\nint main(void) {\n    printf(\"4! = %lld\\n\", fact(4));\n    printf(\"Dao nguoc 2860: \"); printReverse(2860); printf(\"\\n\");\n    return 0;\n}",
        "codeCaption": "Hai hàm đệ quy chuẩn xác với base case và recursive case rõ ràng"
      },
      {
        "heading": "2. Ngăn xếp lời gọi (Call Stack) và Truy vết fact(4)",
        "content": "<p>Mỗi khi một hàm được gọi (dù đệ quy hay không), hệ thống tạo một <strong>khung ngăn xếp (stack frame / activation record)</strong> lưu bản sao riêng của các tham số, biến cục bộ và địa chỉ trả về, rồi đẩy vào <strong>Call Stack</strong> theo nguyên tắc <strong>LIFO (Vào sau – Ra trước)</strong>.</p><ul><li><strong>Chiều đi xuống (Push):</strong> <code>fact(4)</code> gọi <code>fact(3)</code> → gọi <code>fact(2)</code> → gọi <code>fact(1)</code> (đạt base case). Mỗi tầng giữ một bản sao <code>n</code> hoàn toàn độc lập!</li><li><strong>Chiều quay lui (Pop):</strong> <code>fact(1)</code> trả <code>1</code> → <code>fact(2)</code> tính <code>2 * 1 = 2</code> → <code>fact(3)</code> tính <code>3 * 2 = 6</code> → <code>fact(4)</code> tính <code>4 * 6 = 24</code>.</li><li><strong>Lỗi tràn ngăn xếp (Stack Overflow):</strong> Nếu thiếu base case hoặc đệ quy quá sâu, Call Stack bị đầy hết bộ nhớ và chương trình sẽ bị hệ điều hành ép dừng đột ngột (crash).</li></ul>",
        "code": "/* Truy vết Call Stack cho fact(4):\n   PUSH fact(4) -> chờ 4 * fact(3)\n     PUSH fact(3) -> chờ 3 * fact(2)\n       PUSH fact(2) -> chờ 2 * fact(1)\n         PUSH fact(1) -> BASE CASE trả về 1 (POP)\n       POP fact(2) -> trả về 2 * 1 = 2\n     POP fact(3) -> trả về 3 * 2 = 6\n   POP fact(4) -> trả về 4 * 6 = 24\n*/\n#include <stdio.h>\n\nint fact(int n) {\n    int result;               // Mỗi tầng đệ quy có 1 biến result riêng trên Stack\n    if (n <= 1) return 1;\n    result = n * fact(n - 1);\n    return result;\n}\n\nint main(void) {\n    printf(\"fact(4) = %d\\n\", fact(4));\n    return 0;\n}",
        "codeCaption": "Cơ chế đẩy/lấy khung ngăn xếp (Call Stack) trong quá trình chạy fact(4)"
      },
      {
        "heading": "3. Các bài toán kinh điển và Bài học từ Cây lời gọi Fibonacci",
        "content": "<p>Nhiều định nghĩa toán học dịch thẳng sang hàm đệ quy rất tự nhiên:</p><ul><li><strong>Fibonacci:</strong> <code>Fib(0) = 0</code>, <code>Fib(1) = 1</code>, <code>Fib(n) = Fib(n - 1) + Fib(n - 2)</code> với <code>n &gt; 1</code>.</li><li><strong>Tổ hợp <code>C(n, r)</code> (Tam giác Pascal):</strong> <code>C(n, 0) = C(n, n) = 1</code>; <code>C(n, r) = C(n - 1, r) + C(n - 1, r - 1)</code> với <code>n &gt; r &gt; 0</code>.</li><li><strong>UCLN Euclid:</strong> <code>gcd(a, 0) = a</code>; <code>gcd(a, b) = gcd(b, a % b)</code> với <code>b &gt; 0</code>.</li></ul><p><strong>Cảnh báo hiệu năng trên cây lời gọi Fibonacci:</strong> Để tính <code>fib(4)</code>, hàm gọi <code>fib(3)</code> và <code>fib(2)</code> — nhưng bên trong <code>fib(3)</code> lại phải tính lại <code>fib(2)</code> một lần nữa! Riêng <code>fib(4)</code> đã phát sinh tới <strong>9 lời gọi hàm</strong>. Sự lặp lại bài toán con (overlapping subproblems) khiến đệ quy Fibonacci ngây thơ có độ phức tạp hàm mũ O(2ⁿ) cực chậm.</p>",
        "code": "#include <stdio.h>\n\nint calls = 0;\nint fib(int n) {\n    calls++;\n    if (n < 2) return n;\n    return fib(n - 1) + fib(n - 2);\n}\n\n// UCLN Euclid đệ quy: gcd(48,18) -> gcd(18,12) -> gcd(12,6) -> gcd(6,0) = 6\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\n\nint main(void) {\n    printf(\"fib(4) = %d (tong so loi goi = %d)\\n\", fib(4), calls);\n    printf(\"gcd(48, 18) = %d\\n\", gcd(48, 18));\n    return 0;\n}",
        "codeCaption": "Đếm số lời gọi lặp lại trong Fibonacci đệ quy và cài đặt UCLN Euclid"
      },
      {
        "heading": "4. Tháp Hà Nội (Tower of Hanoi) và Lũy thừa nhanh O(log n)",
        "content": "<p><strong>Tháp Hà Nội:</strong> Có 3 cọc <code>F</code> (nguồn — From), <code>T</code> (đích — To), <code>A</code> (trung gian — Aux) và <code>n</code> đĩa kích thước khác nhau. Quy tắc: mỗi lần chỉ chuyển 1 đĩa và không bao giờ đặt đĩa lớn lên trên đĩa nhỏ.</p><ul><li><strong>Chiến lược đệ quy 3 bước:</strong> (1) Chuyển <code>n - 1</code> đĩa trên cùng từ <code>F → A</code> (dùng <code>T</code> làm trung gian); (2) Chuyển đĩa lớn nhất thứ <code>n</code> trực tiếp từ <code>F → T</code>; (3) Chuyển <code>n - 1</code> đĩa từ <code>A → T</code> (dùng <code>F</code> làm trung gian).</li><li><strong>Số bước di chuyển tối thiểu:</strong> Đúng bằng <strong>2ⁿ − 1</strong> (tính nhanh bằng phép dịch bit <code>(1 &lt;&lt; n) - 1</code>). Với <code>n = 64</code> đĩa, 2⁶⁴ − 1 bước là con số khổng lồ (truyền thuyết Tháp Brahma).</li></ul><p><strong>Lũy thừa nhanh (Fast Exponentiation):</strong> Khi số mũ <code>exp</code> chẵn, tính <code>half = power(base, exp / 2)</code> rồi trả về <code>half * half</code> — chia đôi số mũ sau mỗi bước, giảm độ phức tạp từ O(n) xuống <strong>O(log n)</strong>.</p>",
        "code": "#include <stdio.h>\n\nvoid toh(int n, char from, char to, char aux) {\n    if (n == 0) return;                         // Base case\n    toh(n - 1, from, aux, to);                  // Bước 1: n-1 đĩa F -> A\n    printf(\"Chuyen dia %d: %c -> %c\\n\", n, from, to); // Bước 2: đĩa n F -> T\n    toh(n - 1, aux, to, from);                  // Bước 3: n-1 đĩa A -> T\n}\n\nlong long fastPow(int base, int exp) {\n    if (exp == 0) return 1;\n    if (exp % 2 == 0) {\n        long long half = fastPow(base, exp / 2);\n        return half * half;                     // O(log n)\n    }\n    return base * fastPow(base, exp - 1);\n}\n\nint main(void) {\n    int n = 3;\n    toh(n, 'A', 'C', 'B');\n    printf(\"Tong so buoc = %d\\n\", (1 << n) - 1);\n    printf(\"2^10 = %lld\\n\", fastPow(2, 10));\n    return 0;\n}",
        "codeCaption": "Giải bài toán Tháp Hà Nội và tính lũy thừa nhanh O(log n) bằng đệ quy"
      },
      {
        "heading": "5. So sánh Đệ quy vs Vòng lặp (Iteration)",
        "content": "<p>Mọi thuật toán đệ quy về lý thuyết đều có thể chuyển sang dạng lặp (sử dụng vòng lặp và/hoặc cấu trúc ngăn xếp tường minh). Đặc biệt, <strong>đệ quy đuôi (tail recursion)</strong> — khi lời gọi đệ quy là thao tác cuối cùng của hàm — chuyển sang vòng lặp rất dễ dàng.</p><table><thead><tr><th>Tiêu chí</th><th>Đệ quy (Recursion)</th><th>Vòng lặp (Iteration)</th></tr></thead><tbody><tr><td>Điểm chung</td><td colspan=\"2\">Đều thực hiện lặp, đều cần điều kiện dừng, đều có thể chạy vô hạn nếu viết sai</td></tr><tr><td>Hiệu năng &amp; Bộ nhớ</td><td>Tốn chi phí gọi hàm và cấp phát stack frame mỗi tầng (nguy cơ Stack Overflow)</td><td>Nhanh hơn, tốn bộ nhớ hằng số O(1) cho biến điều khiển</td></tr><tr><td>Độ ngắn gọn &amp; Dễ đọc</td><td>Rất tự nhiên cho bài toán phân cấp/chia để trị (Tháp Hà Nội, cây, tìm kiếm nhị phân)</td><td>Tốt nhất cho bài toán tuyến tính đơn giản (tổng, giai thừa, Fibonacci)</td></tr></tbody></table><p>Hãy lựa chọn dựa trên sự đánh đổi giữa <strong>độ dễ đọc/chứng minh tính đúng đắn</strong> và <strong>yêu cầu hiệu năng</strong>.</p>",
        "code": "#include <stdio.h>\n\n// Phiên bản lặp cho Fibonacci: O(n) thời gian, O(1) bộ nhớ (nhanh hơn rất nhiều!)\nlong long fibIter(int n) {\n    if (n < 2) return n;\n    long long a = 0, b = 1;\n    for (int i = 2; i <= n; i++) {\n        long long c = a + b;\n        a = b;\n        b = c;\n    }\n    return b;\n}\n\nint main(void) {\n    printf(\"fibIter(40) = %lld\\n\", fibIter(40));\n    return 0;\n}",
        "codeCaption": "Cài đặt lặp cho Fibonacci khắc phục hoàn toàn chi phí hàm mũ của đệ quy ngây thơ"
      }
    ],
    "pitfalls": [
      "Quên điều kiện dừng (base case): hàm tự gọi mãi không dừng cho tới khi cạn bộ nhớ Call Stack và crash với lỗi Stack Overflow.",
      "Điều kiện dừng không thể chạm tới với một số đầu vào: ví dụ đặt base case là (n == 0) nhưng mỗi bước giảm n - 2 từ một số lẻ (3 -> 1 -> -1 -> -3...), hoặc gọi fact(-5) với điều kiện n == 0.",
      "Dùng toán tử hậu tố n-- bên trong lời gọi đệ quy như fact(n--): hậu tố truyền chính giá trị n cũ vào lời gọi con trước khi giảm, gây đệ quy vô hạn (hoặc hành vi không xác định). Phải luôn dùng n - 1.",
      "Lạm dụng đệ quy ngây thơ cho Fibonacci hay C(n, r) với n lớn (vd n = 45): số lời gọi bùng nổ theo hàm mũ O(2^n) làm chương trình treo rất lâu.",
      "Đảo nhầm thứ tự 3 cọc (from, to, aux) trong hai lời gọi đệ quy của Tháp Hà Nội khiến đĩa di chuyển sai luật."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm đệ quy int sumDigits(int n) tính tổng các chữ số của một số nguyên không âm.",
        "hint": "Base case: nếu n == 0 trả về 0. Recursive case: trả về (n % 10) + sumDigits(n / 10).",
        "solutionCode": "#include <stdio.h>\n\nint sumDigits(int n) {\n    if (n == 0) return 0;                  // Base case\n    return (n % 10) + sumDigits(n / 10);   // Recursive case\n}\n\nint main(void) {\n    int n = 20265;\n    printf(\"Tong chu so cua %d = %d\\n\", n, sumDigits(n));\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm đệ quy kiểm tra một chuỗi ký tự có phải chuỗi đối xứng (palindrome) hay không mà KHÔNG dùng bất kỳ vòng lặp nào.",
        "hint": "Viết hàm phụ isPalRec(const char *s, int left, int right): nếu left >= right trả về 1; nếu s[left] != s[right] trả về 0; ngược lại trả về isPalRec(s, left + 1, right - 1).",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\nint isPalRec(const char *s, int left, int right) {\n    if (left >= right) return 1;              // Base case: đã kiểm tra hết\n    if (s[left] != s[right]) return 0;        // Base case: phát hiện khác nhau\n    return isPalRec(s, left + 1, right - 1);  // Thu hẹp hai đầu\n}\n\nint isPalindrome(const char *s) {\n    return isPalRec(s, 0, (int)strlen(s) - 1);\n}\n\nint main(void) {\n    printf(\"racecar -> %d\\n\", isPalindrome(\"racecar\"));\n    printf(\"hcmut   -> %d\\n\", isPalindrome(\"hcmut\"));\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm đệ quy tính tổ hợp C(n, r) theo hệ thức truy hồi tam giác Pascal và cài đặt tìm kiếm nhị phân đệ quy trên mảng đã sắp xếp.",
        "hint": "Với C(n, r): nếu r == 0 || r == n trả về 1; ngược lại trả về nCr(n-1, r) + nCr(n-1, r-1). Với tìm kiếm nhị phân: nếu low > high trả về -1; xét mid = low + (high - low) / 2.",
        "solutionCode": "#include <stdio.h>\n\n// 1. Tổ hợp C(n, r) theo tam giác Pascal\nint nCr(int n, int r) {\n    if (r < 0 || r > n) return 0;\n    if (r == 0 || r == n) return 1;\n    return nCr(n - 1, r) + nCr(n - 1, r - 1);\n}\n\n// 2. Tìm kiếm nhị phân đệ quy trên mảng tăng dần\nint binarySearch(const int a[], int low, int high, int target) {\n    if (low > high) return -1;                   // Không tìm thấy\n    int mid = low + (high - low) / 2;\n    if (a[mid] == target) return mid;\n    if (target < a[mid])  return binarySearch(a, low, mid - 1, target);\n    return binarySearch(a, mid + 1, high, target);\n}\n\nint main(void) {\n    printf(\"C(5, 2) = %d\\n\", nCr(5, 2));\n    int arr[] = {3, 7, 12, 19, 25, 41};\n    printf(\"Vi tri cua 19: %d\\n\", binarySearch(arr, 0, 5, 19));\n    return 0;\n}"
      }
    ]
  }
];
