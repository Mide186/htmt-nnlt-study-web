// Auto-generated study data: Chapters 10-18 & Computer Systems Topics (HTMT 01-02)
window.CHAPTERS_PART2 = [
  {
    "id": "ch10",
    "number": "Chương 10",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Chuỗi ký tự (Strings)",
    "subtitle": "Mảng ký tự, ký tự kết thúc '\\0', thao tác chuỗi thủ công và thư viện <string.h>",
    "summary": "Chuỗi trong ngôn ngữ C không phải là một kiểu dữ liệu nguyên thủy riêng biệt mà là mảng một chiều các phần tử kiểu char kết thúc bằng ký tự đặc biệt null ('\\0'). Chương này trình bày cách khai báo, nhập/xuất an toàn, các mẫu thuật toán duyệt chuỗi thủ công (tính độ dài, kiểm tra đối xứng, đếm ký tự, xóa ký tự trùng lặp, sao chép đệ quy) và bộ hàm chuẩn trong <string.h>.",
    "objectives": [
      "Hiểu bản chất chuỗi C là mảng char kết thúc bởi ký tự null '\\0' và quy tắc cấp phát dư ít nhất 1 byte.",
      "Phân biệt rõ hằng ký tự 'a' (1 byte) với hằng chuỗi \"a\" (2 byte gồm 'a' và '\\0').",
      "Sử dụng đúng scanf(\"%s\", ...), fgets() và getchar() để nhập chuỗi có hoặc không có khoảng trắng.",
      "Cài đặt thành thạo các thuật toán chuỗi cơ bản: đếm ký tự, kiểm tra Palindrome, xóa trùng lặp tại chỗ, sao chép đệ quy.",
      "Vận dụng chính xác strlen(), strcmp(), strcpy(), strcat() trong <string.h> và tránh các lỗi tràn bộ đệm, so sánh địa chỉ."
    ],
    "sections": [
      {
        "heading": "10.1. Mảng ký tự và ký tự kết thúc '\\0' (Null Terminator)",
        "content": "<p>Giống như <code>int a[10];</code> gom nhóm các số nguyên, <code>char x[10];</code> gom nhóm các ký tự. Tuy nhiên, một mảng <code>char</code> chỉ thực sự được xem là <strong>chuỗi C (C string)</strong> khi nó kết thúc bằng ký tự đặc biệt <strong>null</strong> <code>'\\0'</code> (mã ASCII bằng <code>0</code>).</p><ul><li><code>'\\0'</code> đóng vai trò dấu mốc báo cho <code>printf(\"%s\")</code> và các hàm chuỗi biết phải dừng ở đâu.</li><li><strong>Quy tắc kích thước:</strong> Kích thước khai báo của mảng phải lớn hơn độ dài chuỗi tối đa <strong>ít nhất 1 phần tử</strong> để chứa <code>'\\0'</code>. Ví dụ chuỗi <code>\"array\"</code> có 5 ký tự nên mảng cần tối thiểu 6 phần tử: <code>x[0]='a'</code> .. <code>x[4]='y'</code>, <code>x[5]='\\0'</code>.</li><li>Nếu thiếu <code>'\\0'</code>, các hàm xử lý chuỗi sẽ đọc tràn sang vùng nhớ kế cận gây in ra ký tự rác hoặc lỗi chương trình.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    char x[] = {'a', 'r', 'r', 'a', 'y', '\\0'};\n    printf(\"%s\\n\", x); // In ra: array\n    return 0;\n}",
        "codeCaption": "Khởi tạo chuỗi từng ký tự và bắt buộc kết thúc bằng '\\0'"
      },
      {
        "heading": "10.2. Hằng chuỗi (String Literals) và phân biệt '' với \"\"",
        "content": "<p>Ngôn ngữ C phân biệt nghiêm ngặt giữa dấu nháy đơn <code>''</code> (cho 1 ký tự) và dấu nháy kép <code>\"\"</code> (cho chuỗi ký tự):</p><table><thead><tr><th>Biểu thức</th><th>Ý nghĩa</th><th>Kích thước (<code>sizeof</code>)</th><th>Nội dung bộ nhớ</th></tr></thead><tbody><tr><td><code>'a'</code></td><td>Một hằng ký tự (giá trị ASCII = 97)</td><td>1 byte (với biến <code>char</code>)</td><td><code>97</code></td></tr><tr><td><code>\"a\"</code></td><td>Một hằng chuỗi độ dài 1</td><td>2 byte</td><td><code>{'a', '\\0'}</code></td></tr><tr><td><code>\"\"</code></td><td>Chuỗi rỗng độ dài 0</td><td>1 byte</td><td><code>{'\\0'}</code></td></tr><tr><td><code>\"array\"</code></td><td>Hằng chuỗi độ dài 5</td><td>6 byte</td><td><code>{'a','r','r','a','y','\\0'}</code></td></tr></tbody></table><p>Khi viết <code>char x[] = \"array\";</code>, trình biên dịch tự động đếm độ dài và chèn thêm <code>'\\0'</code> vào cuối mảng. Ngoài ra, hằng chuỗi có thể được truy cập trực tiếp như mảng: <code>\"abcdefgh\"[4]</code> cho kết quả là ký tự <code>'e'</code> (chỉ số bắt đầu từ 0).</p>",
        "code": "char x[] = \"array\";   // Trình biên dịch tự thêm '\\0' -> kích thước 6 byte\nchar c = 'a';          // 1 byte\nchar s[] = \"a\";        // 2 byte: 'a' và '\\0'\nchar empty[] = \"\";     // 1 byte: chỉ có '\\0'\nprintf(\"%c\\n\", \"abcdefgh\"[4]); // In ra: e",
        "codeCaption": "Sự khác nhau giữa hằng ký tự và hằng chuỗi trong C"
      },
      {
        "heading": "10.3. Đọc chuỗi từ bàn phím: scanf(), fgets() và getchar()",
        "content": "<p>Có ba cách phổ biến để đọc chuỗi từ bàn phím, mỗi cách có hành vi khác nhau với khoảng trắng và ký tự xuống dòng:</p><ul><li><code>scanf(\"%s\", str);</code> — Đọc các ký tự liên tiếp và <strong>dừng ngay khi gặp khoảng trắng</strong> (space, tab, newline), sau đó tự động thêm <code>'\\0'</code>. Lưu ý: tên mảng <code>str</code> đã là địa chỉ đầu mảng nên <strong>không dùng toán tử <code>&</code></strong>.</li><li><code>fgets(str, size, stdin);</code> — Cách <strong>an toàn nhất</strong> để đọc cả dòng có chứa khoảng trắng. Đọc tối đa <code>size - 1</code> ký tự hoặc dừng khi gặp <code>'\\n'</code> (ký tự <code>'\\n'</code> được giữ lại trong chuỗi), luôn gắn <code>'\\0'</code> và tránh tràn bộ đệm.</li><li>Đọc thủ công bằng vòng lặp <code>getchar()</code> cho đến khi gặp <code>'\\n'</code> hoặc <code>EOF</code>, rồi tự gán <code>str[i] = '\\0'</code>.</li><li><em>Ghi chú về đề thi cũ:</em> Hàm <code>gets(s)</code> từng xuất hiện trong các đề thi C cũ để đọc chuỗi có khoảng trắng (như <code>\"Xin chao 2024\"</code>), nhưng đã bị loại bỏ khỏi chuẩn C11 vì không kiểm tra kích thước mảng (nguy cơ tràn bộ đệm). Trong bài viết mới luôn ưu tiên <code>fgets()</code>.</li></ul>",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[50], line[100];\n    scanf(\"%49s\", word);         // Đọc 1 từ, giới hạn 49 ký tự cho an toàn\n    getchar();                   // Xóa '\\n' còn sót trong bộ đệm nhập\n    fgets(line, sizeof(line), stdin); // Đọc cả dòng gồm khoảng trắng\n    line[strcspn(line, \"\\n\")] = '\\0'; // Xóa '\\n' cuối dòng nếu có\n    printf(\"Tu: %s | Dong: %s\\n\", word, line);\n    return 0;\n}",
        "codeCaption": "Nhập 1 từ bằng scanf và nhập cả dòng an toàn bằng fgets"
      },
      {
        "heading": "10.4. Thao tác chuỗi thủ công: Độ dài, Palindrome & Đếm ký tự",
        "content": "<p>Mọi thuật toán duyệt chuỗi cơ bản đều dựa trên vòng lặp dừng tại điều kiện <code>str[i] != '\\0'</code>:</p><ul><li><strong>Tính độ dài thủ công:</strong> tăng <code>len</code> từ <code>0</code> chừng nào <code>str[len] != '\\0'</code>. Giá trị cuối cùng của <code>len</code> là số ký tự trước <code>'\\0'</code>.</li><li><strong>Kiểm tra chuỗi đối xứng (Palindrome):</strong> dùng <strong>kỹ thuật hai con trỏ (two-pointer)</strong> với <code>i = 0</code> ở đầu và <code>j = len - 1</code> ở cuối, tiến dần vào giữa. Nếu tồn tại bất kỳ cặp nào có <code>s[i] != s[j]</code> thì không đối xứng (ví dụ <code>\"madam\"</code>, <code>\"adabcbada\"</code> là palindrome).</li><li><strong>Đếm tần suất / nguyên âm:</strong> duyệt một lượt <code>str[i] != '\\0'</code>, đưa về chữ thường bằng <code>tolower()</code> (hoặc kiểm tra khoảng mã ASCII) rồi tăng biến đếm hoặc mảng đếm tương ứng <code>counts[j]</code>.</li></ul>",
        "code": "#include <stdio.h>\n#include <ctype.h>\n\nint myStrlen(const char s[]) {\n    int len = 0;\n    while (s[len] != '\\0') len++;\n    return len;\n}\n\nint isPalindrome(const char s[]) {\n    int i = 0, j = myStrlen(s) - 1;\n    while (i < j) {\n        if (s[i] != s[j]) return 0;\n        i++;\n        j--;\n    }\n    return 1;\n}\n\nint countVowels(const char s[]) {\n    int vowels = 0;\n    for (int i = 0; s[i] != '\\0'; i++) {\n        char c = tolower((unsigned char)s[i]);\n        if (c=='a' || c=='e' || c=='i' || c=='o' || c=='u') vowels++;\n    }\n    return vowels;\n}",
        "codeCaption": "Tính độ dài thủ công, kiểm tra Palindrome và đếm nguyên âm"
      },
      {
        "heading": "10.5. Xóa ký tự trùng lặp tại chỗ & Sao chép chuỗi đệ quy",
        "content": "<p>Hai kỹ thuật xử lý chuỗi quan trọng trong giáo trình giúp rèn luyện tư duy chỉ số ghi/đọc (in-place compaction) và đệ quy:</p><ul><li><strong>Xóa ký tự trùng lặp liên tiếp</strong> (<code>\"mississippi\"</code> &rarr; <code>\"misisipi\"</code>): dùng chỉ số ghi <code>idx = 0</code> và biến <code>prev</code> nhớ ký tự gần nhất đã giữ. Nếu <code>str[i] != prev</code> thì ghi <code>str[idx++] = str[i]</code> và cập nhật <code>prev = str[i]</code>. Cuối vòng lặp bắt buộc gán <code>str[idx] = '\\0'</code>.</li><li><strong>Xóa TẤT CẢ ký tự trùng lặp</strong> (<code>\"mississippi\"</code> &rarr; <code>\"misp\"</code>): với mỗi <code>str[i]</code>, kiểm tra ngược trong đoạn đã giữ <code>str[0..idx-1]</code>; chỉ giữ nếu chưa từng xuất hiện.</li><li><strong>Sao chép chuỗi đệ quy:</strong> mô phỏng <code>strcpy()</code> từ nguyên lý gốc — sao chép <code>dest[idx] = src[idx]</code>; nếu vừa sao chép xong <code>'\\0'</code> (trường hợp cơ sở) thì dừng, ngược lại đệ quy với <code>idx + 1</code>.</li></ul>",
        "code": "void remConsecutiveDups(char str[]) {\n    int idx = 0;\n    char prev = '\\0';\n    for (int i = 0; str[i] != '\\0'; i++) {\n        if (prev != str[i]) {\n            str[idx++] = str[i];\n            prev = str[i];\n        }\n    }\n    str[idx] = '\\0'; // Đóng chuỗi sau khi nén tại chỗ\n}\n\nvoid copyRec(const char src[], char dest[], int idx) {\n    dest[idx] = src[idx];\n    if (src[idx] == '\\0') return; // Base case\n    copyRec(src, dest, idx + 1);\n}",
        "codeCaption": "Nén chuỗi xóa trùng lặp liên tiếp tại chỗ và sao chép chuỗi đệ quy"
      },
      {
        "heading": "10.6. Thư viện chuẩn <string.h>: strlen, strcmp, strcpy, strcat",
        "content": "<p>Khác với mảng số nguyên (luôn phải truyền thêm kích thước <code>n</code>), các hàm trong <code>&lt;string.h&gt;</code> không cần tham số độ dài vì chúng tự dừng khi gặp <code>'\\0'</code>:</p><table><thead><tr><th>Hàm</th><th>Chức năng &amp; Giá trị trả về</th><th>Lưu ý quan trọng</th></tr></thead><tbody><tr><td><code>strlen(s)</code></td><td>Trả về số ký tự trước <code>'\\0'</code> (kiểu <code>size_t</code>).</td><td><strong>Không tính <code>'\\0'</code></strong>; khác hoàn toàn <code>sizeof(s)</code>.</td></tr><tr><td><code>strcmp(s1, s2)</code></td><td>So sánh theo thứ tự từ điển (mã ASCII): <code>0</code> nếu bằng nhau, <code>&lt;0</code> nếu <code>s1 &lt; s2</code>, <code>&gt;0</code> nếu <code>s1 &gt; s2</code>.</td><td>So sánh từng ký tự nên <code>\"20\" &lt; \"9\"</code> (vì <code>'2' &lt; '9'</code>). Kiểm tra bằng nhau: <code>strcmp(a, b) == 0</code> hoặc <code>!strcmp(a, b)</code>.</td></tr><tr><td><code>strcpy(dest, src)</code></td><td>Sao chép <code>src</code> (gồm cả <code>'\\0'</code>) đè vào <code>dest</code>.</td><td>Không thể viết <code>name = \"An\";</code> sau khi khai báo — phải dùng <code>strcpy</code>.</td></tr><tr><td><code>strcat(dest, src)</code></td><td>Nối <code>src</code> vào cuối <code>dest</code>, ghi đè <code>'\\0'</code> cũ và thêm <code>'\\0'</code> mới.</td><td><code>dest</code> bắt buộc đủ dung lượng chứa cả hai chuỗi + <code>'\\0'</code>.</td></tr></tbody></table>",
        "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[] = \"HCMUT\";\n    char b[20] = \"BK \";\n    strcat(b, a); // b thanh \"BK HCMUT\"\n    printf(\"Chuoi: %s | strlen=%zu | sizeof=%zu\\n\", b, strlen(b), sizeof(b));\n\n    if (strcmp(b, \"BK HCMUT\") == 0)\n        printf(\"Khop chuoi!\\n\");\n    printf(\"strcmp(\\\"20\\\", \\\"9\\\") = %d\\n\", strcmp(\"20\", \"9\")); // Am (< 0)\n    return 0;\n}",
        "codeCaption": "Minh họa strlen, sizeof, strcat và strcmp trong <string.h>"
      }
    ],
    "pitfalls": [
      "So sánh hai chuỗi bằng toán tử == (ví dụ if (str1 == str2)) sẽ so sánh ĐỊA CHỈ vùng nhớ của hai mảng chứ không phải nội dung -> luôn cho kết quả sai (Unequal). Phải dùng strcmp(str1, str2) == 0.",
      "Nhầm lẫn giữa strlen(s) và sizeof(s): với char s[20] = \"HTMTC\"; thì strlen(s) == 5 (số ký tự thực, không tính '\\0') còn sizeof(s) == 20 (tổng kích thước mảng đã cấp phát).",
      "Gán chuỗi bằng dấu = sau khi khai báo (char s[20]; s = \"ABC\";) gây lỗi biên dịch vì tên mảng là hằng địa chỉ; hoặc gán từng ký tự s[0]='A'; s[1]='B'; s[2]='C'; mà quên gán s[3]='\\0'.",
      "Gọi strcat(dest, src) hoặc strcpy(dest, src) khi mảng dest không đủ chỗ chứa dẫn đến tràn bộ đệm (buffer overflow) và ghi đè lên các biến lân cận.",
      "Dùng scanf(\"%s\", s) để nhập họ tên hoặc câu có dấu cách: scanf dừng ngay tại khoảng trắng đầu tiên, bỏ lại phần sau trong bộ đệm nhập."
    ],
    "exercises": [
      {
        "prompt": "Viết chương trình nhập một chuỗi tối đa 100 ký tự (có thể chứa khoảng trắng), sau đó đếm và in ra số lượng chữ cái (A–Z, a–z), số lượng chữ số (0–9) và số lượng ký tự khác (dạng bài thi cuối kỳ HK251).",
        "hint": "Dùng fgets() để đọc cả dòng và nhớ loại bỏ ký tự '\\n' ở cuối trước khi đếm để không tính nhầm '\\n' vào nhóm ký tự khác.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[105];\n    int letters = 0, digits = 0, others = 0;\n\n    printf(\"Moi nhap chuoi: \");\n    if (fgets(s, sizeof(s), stdin) == NULL) return 0;\n    s[strcspn(s, \"\\n\")] = '\\0';\n\n    for (int i = 0; s[i] != '\\0'; i++) {\n        char c = s[i];\n        if ((c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z'))\n            letters++;\n        else if (c >= '0' && c <= '9')\n            digits++;\n        else\n            others++;\n    }\n    printf(\"So luong chu cai: %d\\n\", letters);\n    printf(\"So luong chu so: %d\\n\", digits);\n    printf(\"So luong ky tu khac: %d\\n\", others);\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm kiểm tra hai chuỗi có phải là đảo chữ (anagram) của nhau hay không (ví dụ \"listen\" và \"silent\"), không phân biệt độ dài khác nhau trả về 0.",
        "hint": "Dùng một mảng đếm tần suất 256 phần tử (theo mã ASCII): tăng đếm với từng ký tự của s1, giảm đếm với từng ký tự của s2, rồi kiểm tra mọi phần tử mảng đếm đều bằng 0.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\nint isAnagram(const char s1[], const char s2[]) {\n    if (strlen(s1) != strlen(s2)) return 0;\n    int freq[256] = {0};\n    for (int i = 0; s1[i] != '\\0'; i++) {\n        freq[(unsigned char)s1[i]]++;\n        freq[(unsigned char)s2[i]]--;\n    }\n    for (int i = 0; i < 256; i++)\n        if (freq[i] != 0) return 0;\n    return 1;\n}\n\nint main(void) {\n    printf(\"%d\\n\", isAnagram(\"listen\", \"silent\")); // 1\n    printf(\"%d\\n\", isAnagram(\"hello\", \"world\"));   // 0\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm lai ghép xen kẽ 2 chuỗi cùng độ dài s1 và s2 thành chuỗi kết quả res (ví dụ \"Abcd\" và \"mgKh\" -> \"AmbgcKdh\", đề thi HK211).",
        "hint": "Với mỗi chỉ số i từ 0 đến len - 1, đặt res[2*i] = s1[i] và res[2*i + 1] = s2[i], sau cùng gắn res[2*len] = '\\0'.",
        "solutionCode": "#include <stdio.h>\n#include <string.h>\n\nvoid interleave(const char s1[], const char s2[], char res[]) {\n    int n = (int)strlen(s1);\n    for (int i = 0; i < n; i++) {\n        res[2 * i]     = s1[i];\n        res[2 * i + 1] = s2[i];\n    }\n    res[2 * n] = '\\0';\n}\n\nint main(void) {\n    char s1[100], s2[100], res[200];\n    printf(\"Moi nhap chuoi 1: \");\n    scanf(\"%99s\", s1);\n    do {\n        printf(\"Moi nhap chuoi 2 (cung do dai): \");\n        scanf(\"%99s\", s2);\n    } while (strlen(s1) != strlen(s2));\n    interleave(s1, s2, res);\n    printf(\"Chuoi tao thanh la: %s\\n\", res);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch11",
    "number": "Chương 11",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Con trỏ & Cấp phát bộ nhớ động",
    "subtitle": "Địa chỉ bộ nhớ, toán tử & và *, số học con trỏ, truyền tham chiếu và malloc/realloc/free",
    "summary": "Con trỏ là công cụ mạnh mẽ nhất của ngôn ngữ C, cho phép lưu trữ và thao tác trực tiếp trên địa chỉ bộ nhớ. Chương này giải thích bản chất địa chỉ biến, khai báo và giải tham chiếu con trỏ, mối quan hệ mật thiết giữa con trỏ và mảng, hệ số nhân (scale factor), mô phỏng truyền tham chiếu cho hàm và quản lý bộ nhớ động trên Heap.",
    "objectives": [
      "Hiểu khái niệm địa chỉ bộ nhớ, sử dụng đúng toán tử lấy địa chỉ (&) và toán tử giải tham chiếu (*).",
      "Truy vết chính xác giá trị biến và địa chỉ khi có nhiều con trỏ cùng thao tác trên vùng nhớ.",
      "Nắm vững quan hệ mảng – con trỏ, hệ số nhân (scale factor), phân biệt a+1 và &a+1, các phép toán con trỏ hợp lệ/bất hợp lệ.",
      "Dùng con trỏ để mô phỏng truyền tham chiếu (swap), trả về nhiều giá trị từ hàm và trả về con trỏ an toàn.",
      "Cấp phát, thay đổi kích thước và giải phóng bộ nhớ động an toàn với malloc(), realloc(), free()."
    ],
    "sections": [
      {
        "heading": "11.1. Địa chỉ bộ nhớ, toán tử & và khai báo con trỏ",
        "content": "<p>Trong bộ nhớ máy tính, mỗi byte có một địa chỉ duy nhất. Một biến chiếm một hoặc nhiều byte liên tiếp (<code>char</code>: 1 byte, <code>int</code>: thường 4 byte, <code>double</code>: 8 byte) và được định danh bằng <strong>địa chỉ của byte đầu tiên</strong>.</p><ul><li><strong>Toán tử lấy địa chỉ <code>&amp;</code>:</strong> trả về địa chỉ của biến hoặc phần tử mảng (ví dụ <code>&amp;x</code>, <code>&amp;a[5]</code>). <strong>Cấm</strong> áp dụng lên hằng số (<code>&amp;123</code>) hay biểu thức (<code>&amp;(x+y)</code>).</li><li><strong>Con trỏ (Pointer):</strong> là biến dùng để lưu địa chỉ của biến khác. Cú pháp: <code>data_type *pointer_name;</code>.</li><li><strong>Giải tham chiếu (Dereference) <code>*p</code>:</strong> truy cập trực tiếp giá trị đang lưu tại địa chỉ mà <code>p</code> nắm giữ.</li><li>Ngay sau khi khai báo, con trỏ cục bộ chứa địa chỉ rác — luôn khởi tạo <code>int *p = NULL;</code> nếu chưa gán địa chỉ ngay.</li><li><strong>Lưu ý kích thước con trỏ:</strong> Mọi biến con trỏ (<code>int *</code>, <code>char *</code>, <code>double *</code>) trên cùng một hệ thống đều có <strong>kích thước bằng nhau</strong> (4 byte trên 32-bit, 8 byte trên 64-bit) vì chúng đều chỉ lưu một địa chỉ!</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 7, b = 3;\n    int *x = &a, *y = &b;\n    *x = 20;         // a doi thanh 20\n    *y = *x + 3;     // b doi thanh 23\n    y = x;           // y gio cung tro toi a (khong tro b nua)\n    printf(\"a=%d, b=%d, *y=%d\\n\", a, b, *y); // a=20, b=23, *y=20\n    return 0;\n}",
        "codeCaption": "Truy vết hai con trỏ cùng thao tác trên biến a và b"
      },
      {
        "heading": "11.2. Khớp kiểu con trỏ, ép kiểu & con trỏ hằng",
        "content": "<p>Mỗi con trỏ có kiểu dữ liệu mục tiêu riêng để trình biên dịch biết cần đọc bao nhiêu byte khi giải tham chiếu <code>*p</code> và nhảy bao nhiêu byte khi cộng/trừ con trỏ:</p><ul><li>Gán địa chỉ <code>float</code> cho <code>int *</code> mà không ép kiểu là sai kiểu (type mismatch). Nếu thực sự muốn đọc từng byte raw (như trong các câu hỏi thi đọc byte thấp theo chuẩn Little-Endian), phải ép kiểu tường minh: <code>char *p = (char *)&amp;a;</code>.</li><li><strong>Con trỏ hằng vs Con trỏ tới hằng:</strong><ul><li><code>const int *p = &amp;a;</code> — Không được sửa <code>*p</code> (giá trị đích là hằng), nhưng được đổi <code>p = &amp;b;</code>.</li><li><code>int * const p = &amp;a;</code> — Được sửa <code>*p = 10;</code>, nhưng <strong>CẤM đổi <code>p = &amp;b;</code></strong> (bản thân địa chỉ <code>p</code> là hằng — bẫy đề thi HTMT-2!).</li></ul></li></ul>",
        "code": "int a = 0x2812; // Little-Endian: byte thap 0x12 (18) luu o dia chi thap nhat\nchar *pchar = (char *)&a;\nprintf(\"Byte thap nhat = %d\\n\", *pchar); // In ra: 18 (0x12)\n\nint x = 1, y = 2;\nint * const pint = &x;\n*pint = 99;     // Hop le: sua gia tri x\n// pint = &y;   // LOI BIEN DICH: pint la con tro hang!",
        "codeCaption": "Ép kiểu con trỏ đọc byte thấp (Little-Endian) và con trỏ hằng"
      },
      {
        "heading": "11.3. Con trỏ, Mảng và phân biệt a vs &a",
        "content": "<p>Tên một mảng được trình biên dịch xem như một <strong>hằng con trỏ</strong> trỏ tới phần tử đầu tiên của mảng đó:</p><ul><li>Với <code>int x[5];</code>, biểu thức <code>x</code> và <code>&amp;x[0]</code> có cùng giá trị địa chỉ và cùng kiểu <code>int *</code>.</li><li>Nếu <code>p = x;</code> thì <code>p + i</code> tương đương <code>&amp;x[i]</code>, và <code>*(p + i)</code> tương đương hoàn toàn với <code>x[i]</code> và <code>p[i]</code>.</li><li><strong>Bẫy kinh điển <code>a</code> vs <code>&amp;a</code>:</strong> Tuy <code>a</code> và <code>&amp;a</code> in ra cùng một giá trị địa chỉ, nhưng <strong>kiểu của chúng khác nhau</strong>:<ul><li><code>a</code> có kiểu <code>int *</code> (con trỏ tới 1 phần tử <code>int</code>) &rarr; <code>a + 1</code> tiến thêm <code>sizeof(int)</code> (4 byte).</li><li><code>&amp;a</code> có kiểu <code>int (*)[5]</code> (con trỏ tới <strong>cả mảng 5 phần tử</strong>) &rarr; <code>&amp;a + 1</code> nhảy qua toàn bộ <code>5 * sizeof(int)</code> (20 byte)!</li></ul></li></ul>",
        "code": "int a[5] = {10, 20, 30, 40, 50};\nint *p = a;          // Tuong duong p = &a[0]\nprintf(\"%d %d\\n\", *(p + 2), p[3]); // 30 40\np++;                 // p tro sang a[1] (tang 4 byte)\nprintf(\"%d\\n\", *p);  // 20\nprintf(\"a+1 = %p | &a+1 = %p\\n\", (void*)(a + 1), (void*)(&a + 1));",
        "codeCaption": "Quan hệ tương đương giữa mảng với con trỏ và sự khác biệt giữa a+1 và &a+1"
      },
      {
        "heading": "11.4. Số học con trỏ & Hệ số nhân (Scale Factor)",
        "content": "<p>Khi cộng <code>1</code> vào con trỏ <code>p</code>, địa chỉ không tăng thêm 1 byte mà tăng thêm <strong><code>sizeof(kiểu_mà_p_trỏ_tới)</code></strong> — gọi là <strong>hệ số nhân (scale factor)</strong>:</p><table><thead><tr><th>Kiểu con trỏ</th><th>Scale factor (64-bit phổ biến)</th><th>Ý nghĩa khi <code>p++</code></th></tr></thead><tbody><tr><td><code>char *</code></td><td>1 byte</td><td>Nhảy sang <code>char</code> kế tiếp</td></tr><tr><td><code>int *</code> / <code>float *</code></td><td>4 byte</td><td>Nhảy sang <code>int</code> / <code>float</code> kế tiếp</td></tr><tr><td><code>double *</code></td><td>8 byte</td><td>Nhảy sang <code>double</code> kế tiếp</td></tr></tbody></table><ul><li><strong>Phép toán HỢP LỆ:</strong> <code>p + k</code>, <code>p - k</code>, <code>p++</code>, <code>p--</code>, so sánh <code>p1 &lt; p2</code> và <strong>hiệu hai con trỏ cùng mảng</strong> <code>p2 - p1</code> (trả về số phần tử nằm giữa hai con trỏ).</li><li><strong>Phép toán BẤT HỢP LỆ:</strong> cộng hai con trỏ (<code>p1 + p2</code>), nhân hoặc chia con trỏ với một số (<code>p * 2</code>, <code>p / 2</code>).</li></ul>",
        "code": "int arr[] = {10, 20, 30, 40, 50};\nint *p1 = &arr[1]; // tro 20\nint *p2 = &arr[4]; // tro 50\nprintf(\"So phan tu cach nhau: %td\\n\", p2 - p1); // 3 (khong phai 12 byte!)",
        "codeCaption": "Hiệu hai con trỏ trong cùng mảng cho ra số phần tử (tự chia cho scale factor)"
      },
      {
        "heading": "11.5. Con trỏ và Hàm: Truyền tham chiếu & Trả về con trỏ an toàn",
        "content": "<p>Ngôn ngữ C luôn truyền tham số theo giá trị (pass-by-value). Để hàm có thể thay đổi biến gốc của nơi gọi hoặc trả về nhiều kết quả cùng lúc, ta truyền <strong>địa chỉ</strong> của biến vào tham số con trỏ:</p><ul><li><strong>Hoán đổi giá trị:</strong> <code>void swap(int *a, int *b)</code> nhận <code>&amp;x, &amp;y</code> và thay đổi trực tiếp <code>*a</code>, <code>*b</code>.</li><li><strong>Trả về nhiều kết quả:</strong> truyền thêm các con trỏ đầu ra (output parameters), ví dụ tính đồng thời thương và số dư hoặc tổng và tích.</li><li><strong>Tương đương nguyên mẫu:</strong> <code>void f(int a[])</code>, <code>void f(int a[100])</code> và <code>void f(int *a)</code> hoàn toàn giống nhau — đều truyền con trỏ <code>int *</code>.</li><li><strong>Quy tắc vàng khi hàm trả về con trỏ:</strong> <strong>TUYỆT ĐỐI KHÔNG</strong> trả về địa chỉ của biến cục bộ <code>auto</code> (vì vùng nhớ bị hủy ngay khi hàm kết thúc). Chỉ được trả về con trỏ trỏ vào mảng do nơi gọi truyền vào, biến <code>static</code>, hoặc vùng nhớ cấp phát động <code>malloc</code>.</li></ul>",
        "code": "void swap(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}\n\nvoid divmod(int a, int b, int *q, int *r) {\n    *q = a / b;\n    *r = a % b;\n}\n\n// An toan: tra ve con tro tro VAO BEN TRONG chuoi s[] cua caller\nchar *firstUpper(char s[]) {\n    while (*s) {\n        if (*s >= 'A' && *s <= 'Z') return s;\n        s++;\n    }\n    return NULL;\n}",
        "codeCaption": "Hoán đổi bằng con trỏ, trả về nhiều giá trị và hàm trả về con trỏ hợp lệ"
      },
      {
        "heading": "11.6. Cấp phát bộ nhớ động trên Heap: malloc, calloc, realloc, free",
        "content": "<p>Mảng tĩnh có kích thước cố định lúc biên dịch (gây lãng phí hoặc thiếu bộ nhớ). Thư viện <code>&lt;stdlib.h&gt;</code> cung cấp các hàm cấp phát động trên vùng nhớ <strong>Heap</strong> ngay trong lúc chạy:</p><ul><li><code>malloc(size_t bytes)</code>: cấp phát khối nhớ gồm <code>bytes</code> byte (nội dung ban đầu là giá trị rác), trả về <code>void *</code> hoặc <code>NULL</code> nếu hết bộ nhớ.</li><li><code>calloc(n, sizeof(T))</code>: cấp phát cho <code>n</code> phần tử kiểu <code>T</code> và <strong>khởi tạo toàn bộ bằng 0</strong>.</li><li><code>realloc(ptr, new_bytes)</code>: thay đổi kích thước khối nhớ cũ, giữ nguyên dữ liệu cũ (di chuyển sang khối mới nếu cần). Nếu thất bại, trả về <code>NULL</code> và khối cũ vẫn còn nguyên (nên gán vào biến tạm trước khi ghi đè <code>ptr</code>!).</li><li><code>free(ptr)</code>: trả bộ nhớ lại cho hệ điều hành. Quên gọi <code>free()</code> gây <strong>rò rỉ bộ nhớ (memory leak)</strong>; dùng tiếp <code>ptr</code> sau khi <code>free()</code> là lỗi <strong>con trỏ lơ lửng (dangling pointer)</strong> — nên gán <code>ptr = NULL;</code> ngay sau khi giải phóng.</li></ul>",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 5;\n    int *arr = (int *)malloc(n * sizeof(int));\n    if (arr == NULL) return 1;\n\n    for (int i = 0; i < n; i++) arr[i] = i + 1;\n\n    int *tmp = (int *)realloc(arr, 10 * sizeof(int));\n    if (tmp == NULL) { free(arr); return 1; }\n    arr = tmp;\n\n    free(arr);\n    arr = NULL; // Tranh dangling pointer\n    return 0;\n}",
        "codeCaption": "Cấp phát động với malloc, mở rộng an toàn với realloc và giải phóng với free"
      }
    ],
    "pitfalls": [
      "Giải tham chiếu con trỏ chưa khởi tạo (int *x; *x = 100;): trình biên dịch có thể KHÔNG báo lỗi cú pháp, nhưng chương trình sẽ ghi đè vùng nhớ rác và crash (Segmentation Fault) khi chạy!",
      "Khai báo int *p, q; chỉ tạo p là con trỏ int* còn q là biến int thường! Dấu * gắn với từng tên biến, muốn cả hai là con trỏ phải viết int *p, *q;.",
      "Hàm trả về địa chỉ của biến cục bộ auto (return &localVar;) tạo ra con trỏ lơ lửng gây hành vi không xác định (Undefined Behavior).",
      "Ghi nhầm *(b + 1) thay vì *(b + i) trong vòng lặp (bẫy kinh điển đề 1133 câu 33!) hoặc nhầm kích thước con trỏ: sizeof(int*) luôn bằng sizeof(char*).",
      "Gán trực tiếp p = realloc(p, newSize); nếu realloc thất bại trả về NULL thì ta mất luôn địa chỉ khối nhớ cũ (gây rò rỉ bộ nhớ)."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm đảo ngược mảng số nguyên tại chỗ CHỈ sử dụng số học con trỏ (không dùng toán tử chỉ số []).",
        "hint": "Dùng hai con trỏ left = a và right = a + n - 1, lặp khi left < right để hoán đổi *left và *right rồi tăng left++, giảm right--.",
        "solutionCode": "#include <stdio.h>\n\nvoid reverseArray(int *a, int n) {\n    int *left = a;\n    int *right = a + n - 1;\n    while (left < right) {\n        int tmp = *left;\n        *left = *right;\n        *right = tmp;\n        left++;\n        right--;\n    }\n}\n\nint main(void) {\n    int a[] = {1, 2, 3, 4, 5};\n    reverseArray(a, 5);\n    for (int *p = a; p < a + 5; p++) printf(\"%d \", *p);\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm tính độ dài chuỗi bằng số học con trỏ (không dùng strlen và không dùng chỉ số mảng).",
        "hint": "Lưu con trỏ bắt đầu p = s, tăng p++ cho tới khi *p == '\\0', rồi trả về p - s.",
        "solutionCode": "#include <stdio.h>\n\nint ptrStrlen(const char *s) {\n    const char *p = s;\n    while (*p != '\\0') p++;\n    return (int)(p - s);\n}\n\nint main(void) {\n    printf(\"Length = %d\\n\", ptrStrlen(\"HCMUT C\")); // 7\n    return 0;\n}"
      },
      {
        "prompt": "Viết chương trình cấp phát động một mảng gồm n số nguyên bằng malloc(), nhập giá trị, sau đó mở rộng mảng thêm 5 phần tử bằng realloc(), nhập nốt 5 phần tử mới, in toàn bộ và giải phóng bộ nhớ.",
        "hint": "Kiểm tra NULL sau cả malloc lẫn realloc; gán kết quả realloc vào biến con trỏ tạm trước khi gán lại cho arr.",
        "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    printf(\"Nhap n: \");\n    scanf(\"%d\", &n);\n    int *a = (int *)malloc(n * sizeof(int));\n    if (!a) return 1;\n    for (int i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n\n    int *tmp = (int *)realloc(a, (n + 5) * sizeof(int));\n    if (!tmp) { free(a); return 1; }\n    a = tmp;\n    printf(\"Nhap them 5 so: \");\n    for (int i = n; i < n + 5; i++) scanf(\"%d\", &a[i]);\n\n    for (int i = 0; i < n + 5; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    free(a);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch12",
    "number": "Chương 12",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Mảng hai chiều (Two-Dimensional Arrays)",
    "subtitle": "Ma trận, bố trí bộ nhớ theo hàng (row-major), truyền hàm, chuyển vị và cấp phát 2 chiều động",
    "summary": "Mảng hai chiều biểu diễn các bảng dữ liệu hoặc ma trận theo cấu trúc hàng × cột. Chương này làm rõ cách C lưu mảng 2 chiều thành một khối tuyến tính theo thứ tự hàng (row-major), công thức tính địa chỉ phần tử, quy tắc bắt buộc khi truyền mảng 2 chiều vào hàm, kỹ thuật chuyển vị ma trận tại chỗ không bị đảo ngược hai lần và 4 mô hình cấp phát động mảng 2 chiều.",
    "objectives": [
      "Khai báo, khởi tạo, nhập và xuất mảng hai chiều (ma trận) bằng vòng lặp lồng nhau.",
      "Hiểu thứ tự lưu trữ theo hàng (row-major order) và tính được địa chỉ của phần tử x[i][j] trong bộ nhớ.",
      "Nắm vững lý do bắt buộc phải khai báo số cột khi truyền mảng 2 chiều vào hàm.",
      "Cài đặt đúng các phép toán ma trận: cộng ma trận, nhân ma trận và chuyển vị tại chỗ (j bắt đầu từ i).",
      "Phân biệt 4 dạng biểu diễn mảng 2 chiều (tĩnh/động) và cấp phát/giải phóng đúng chuẩn với int **."
    ],
    "sections": [
      {
        "heading": "12.1. Khai báo, khởi tạo và truy cập mảng 2 chiều",
        "content": "<p>Mảng 2 chiều có thể hình dung như một bảng gồm nhiều hàng, mỗi hàng bản chất là một mảng 1 chiều. Cú pháp khai báo: <code>type array_name[row_size][col_size];</code>.</p><ul><li>Chỉ số đầu tiên chọn <strong>hàng</strong> (<code>0 .. row_size - 1</code>), chỉ số thứ hai chọn <strong>cột</strong> (<code>0 .. col_size - 1</code>).</li><li>Có thể khởi tạo trực tiếp bằng cặp ngoặc nhọn lồng nhau theo từng hàng: <code>int x[2][3] = {{1, 2, 3}, {4, 5, 6}};</code>. Các phần tử thiếu tự động bằng <code>0</code>.</li><li>Khi nhập/xuất ma trận, dùng hai vòng lặp lồng nhau: vòng ngoài duyệt hàng <code>i</code>, vòng trong duyệt cột <code>j</code>, in <code>'\\n'</code> sau mỗi vòng trong để hiển thị dạng bảng.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 3; j++)\n            printf(\"%4d\", m[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}",
        "codeCaption": "Khởi tạo và in ma trận 2×3 theo từng hàng"
      },
      {
        "heading": "12.2. Bố trí bộ nhớ theo hàng (Row-Major Order)",
        "content": "<p>Bộ nhớ máy tính là một dãy tuyến tính một chiều. Ngôn ngữ C lưu mảng 2 chiều liên tiếp <strong>từng hàng một (Row-Major Order)</strong>: hết hàng 0 rồi đến hàng 1, hàng 2, ...</p><ul><li>Với mảng <code>x[r][c]</code> có mỗi phần tử chiếm <code>k = sizeof(type)</code> byte, địa chỉ của phần tử <code>x[i][j]</code> là:</li><li><strong><code>Addr(x[i][j]) = Base(x) + (i * c + j) * k</code></strong></li><li>Chỉ số cột <code>j</code> (chỉ số cuối) biến thiên nhanh nhất khi đi tuần tự trong bộ nhớ.</li><li>Chính vì công thức địa chỉ phụ thuộc vào <code>c</code> (số cột) mà không cần <code>r</code> (số hàng), trình biên dịch <strong>luôn cần biết chính xác số cột</strong> để tính vị trí <code>x[i][j]</code>.</li></ul>",
        "code": "// Vi du: int x[3][4]; gia su x nam tai dia chi 1000 va sizeof(int) = 4\n// x[0][0] -> 1000 + (0*4 + 0)*4 = 1000\n// x[1][2] -> 1000 + (1*4 + 2)*4 = 1024\n// x[2][3] -> 1000 + (2*4 + 3)*4 = 1044",
        "codeCaption": "Tính địa chỉ phần tử mảng 2 chiều theo công thức Row-Major"
      },
      {
        "heading": "12.3. Truyền mảng 2 chiều vào hàm & Cộng ma trận",
        "content": "<p>Tương tự mảng 1 chiều, khi truyền mảng 2 chiều vào hàm, C chỉ truyền địa chỉ đầu mảng (không sao chép nội dung):</p><ul><li>Trong khai báo tham số hàm, kích thước chiều thứ nhất (số hàng) <strong>có thể bỏ trống</strong>, nhưng kích thước chiều thứ hai (số cột) <strong>BẮT BUỘC phải ghi rõ</strong>.</li><li><code>void add(int a[][15], int b[10][15], int r, int c)</code> — hai cách viết <code>a[][15]</code> và <code>b[10][15]</code> hoàn toàn tương đương nhau về mặt kiểu tham số (đều là <code>int (*)[15]</code>).</li><li>Phép cộng hai ma trận cùng kích thước: <code>res[i][j] = a[i][j] + b[i][j]</code> với mọi <code>i, j</code>.</li></ul>",
        "code": "#define R 2\n#define C 3\n\nvoid addMatrix(int a[][C], int b[][C], int res[][C]) {\n    for (int i = 0; i < R; i++)\n        for (int j = 0; j < C; j++)\n            res[i][j] = a[i][j] + b[i][j];\n}",
        "codeCaption": "Truyền mảng 2 chiều vào hàm bắt buộc ghi rõ số cột C"
      },
      {
        "heading": "12.4. Chuyển vị ma trận tại chỗ (In-Place Matrix Transpose)",
        "content": "<p>Chuyển vị (Transpose) biến hàng thành cột: <code>T[j][i] = M[i][j]</code>. Với ma trận vuông cấp <code>N × N</code>, ta có thể chuyển vị tại chỗ mà không cần mảng phụ, nhưng phải cực kỳ cẩn thận với giới hạn vòng lặp trong:</p><ul><li><strong>Lỗi kinh điển:</strong> Nếu cho cả <code>i</code> và <code>j</code> chạy từ <code>0</code> đến <code>N - 1</code>, mỗi cặp <code>(i, j)</code> sẽ bị hoán đổi <strong>hai lần</strong> (một lần tại <code>(i, j)</code> và một lần nữa tại <code>(j, i)</code>) &rarr; ma trận quay về nguyên trạng ban đầu!</li><li><strong>Cách viết đúng:</strong> chỉ duyệt tam giác trên bằng cách cho <strong><code>j</code> bắt đầu từ <code>i</code></strong> (hoặc <code>i + 1</code>): <code>for (j = i; j &lt; N; j++)</code>.</li><li>Với ma trận <strong>không vuông</strong> (<code>m × n</code>, <code>m != n</code>), không thể chuyển vị trực tiếp vào chính mảng cũ mà cần ma trận kết quả mới kích thước <code>n × m</code>.</li></ul>",
        "code": "#define N 3\n\nvoid transpose(int x[][N]) {\n    for (int i = 0; i < N; i++) {\n        for (int j = i + 1; j < N; j++) { // Chi duyet tam giac tren!\n            int t = x[i][j];\n            x[i][j] = x[j][i];\n            x[j][i] = t;\n        }\n    }\n}",
        "codeCaption": "Chuyển vị ma trận vuông tại chỗ: chỉ hoán đổi khi j > i"
      },
      {
        "heading": "12.5. Bốn cách biểu diễn mảng 2 chiều & Cấp phát động",
        "content": "<p>Tùy nhu cầu cố định hay linh hoạt số hàng/số cột lúc chạy, C hỗ trợ 4 biểu diễn mảng 2 chiều khác nhau:</p><table><thead><tr><th>Khai báo</th><th>Số hàng</th><th>Số cột</th><th>Ghi chú sử dụng</th></tr></thead><tbody><tr><td><code>int a[5][10];</code></td><td>Tĩnh (5)</td><td>Tĩnh (10)</td><td>Một khối nhớ liên tiếp trên Stack/Static.</td></tr><tr><td><code>int (*b)[10];</code></td><td>Động</td><td>Tĩnh (10)</td><td>Con trỏ tới mảng 10 phần tử: <code>b = malloc(r * sizeof(*b));</code>.</td></tr><tr><td><code>int *c[5];</code></td><td>Tĩnh (5)</td><td>Động</td><td>Mảng 5 con trỏ hàng; mỗi hàng có thể dài khác nhau (mảng răng cưa).</td></tr><tr><td><code>int **d;</code></td><td>Động</td><td>Động</td><td>Cấp phát 2 bước: mảng con trỏ hàng trước, rồi cấp phát từng hàng.</td></tr></tbody></table><p><strong>Quy tắc giải phóng mảng <code>int **q</code>:</strong> phải dùng vòng lặp <code>free(q[i])</code> cho <strong>từng hàng trước</strong>, sau đó mới gọi <code>free(q)</code>. Giải phóng ngược thứ tự sẽ làm mất địa chỉ các hàng và gây rò rỉ bộ nhớ!</p>",
        "code": "#include <stdlib.h>\n\nint **allocMatrix(int rows, int cols) {\n    int **q = (int **)malloc(rows * sizeof(int *));\n    if (!q) return NULL;\n    for (int i = 0; i < rows; i++)\n        q[i] = (int *)malloc(cols * sizeof(int));\n    return q;\n}\n\nvoid freeMatrix(int **q, int rows) {\n    for (int i = 0; i < rows; i++)\n        free(q[i]); // Giai phong tung hang truoc\n    free(q);        // Giai phong mang con tro hang sau cung\n}",
        "codeCaption": "Cấp phát và giải phóng mảng 2 chiều hoàn toàn động với int **"
      }
    ],
    "pitfalls": [
      "Quên khai báo kích thước cột trong tham số hàm (ví dụ void f(int a[][])) -> lỗi biên dịch ngay lập tức vì trình biên dịch không tính được bước nhảy hàng.",
      "Chuyển vị ma trận tại chỗ nhưng viết vòng trong for (j = 0; j < n; j++) thay vì j = i + 1 -> hoán đổi 2 lần khiến ma trận không hề thay đổi!",
      "Nhầm lẫn kiểu int a[5][10] với int **p: mảng 2 chiều tĩnh KHÔNG tự chuyển thành int ** khi truyền vào hàm; gán trực tiếp sẽ gây lỗi kiểu / crash.",
      "Giải phóng mảng động int **q bằng duy nhất lệnh free(q) mà quên vòng lặp free(q[i]) -> rò rỉ toàn bộ bộ nhớ các hàng.",
      "Nhầm thứ tự phân tích khai báo: int (*b)[10] là 1 con trỏ trỏ tới mảng 10 int, còn int *c[10] là mảng gồm 10 con trỏ int*."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm kiểm tra một ma trận vuông cấp n×n có phải là ma trận đối xứng (M[i][j] == M[j][i] với mọi i, j) hay không.",
        "hint": "Chỉ cần kiểm tra nửa tam giác trên (i từ 0 đến n-1, j từ i+1 đến n-1). Hễ gặp M[i][j] != M[j][i] thì trả về 0 ngay.",
        "solutionCode": "#include <stdio.h>\n#define MAX 20\n\nint isSymmetric(int m[][MAX], int n) {\n    for (int i = 0; i < n; i++)\n        for (int j = i + 1; j < n; j++)\n            if (m[i][j] != m[j][i]) return 0;\n    return 1;\n}\n\nint main(void) {\n    int m[MAX][MAX] = {{1, 2, 3}, {2, 5, 4}, {3, 4, 9}};\n    printf(\"Doi xung? %s\\n\", isSymmetric(m, 3) ? \"Co\" : \"Khong\");\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm tính tổng đường chéo chính và tổng đường chéo phụ của một ma trận vuông n×n.",
        "hint": "Đường chéo chính gồm các phần tử m[i][i]; đường chéo phụ gồm các phần tử m[i][n - 1 - i]. Dùng 2 tham số con trỏ để trả về cả 2 tổng.",
        "solutionCode": "#include <stdio.h>\n#define MAX 20\n\nvoid diagonalSums(int m[][MAX], int n, int *mainSum, int *antiSum) {\n    *mainSum = 0;\n    *antiSum = 0;\n    for (int i = 0; i < n; i++) {\n        *mainSum += m[i][i];\n        *antiSum += m[i][n - 1 - i];\n    }\n}\n\nint main(void) {\n    int m[MAX][MAX] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    int d1, d2;\n    diagonalSums(m, 3, &d1, &d2);\n    printf(\"Chinh=%d, Phu=%d\\n\", d1, d2); // 15, 15\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm nhân hai ma trận tương thích A (m×n) và B (n×p) lưu kết quả vào C (m×p).",
        "hint": "Dùng 3 vòng lặp lồng nhau: i chạy 0..m-1, j chạy 0..p-1, khởi tạo C[i][j]=0 rồi cho k chạy 0..n-1 cộng dồn A[i][k] * B[k][j].",
        "solutionCode": "#include <stdio.h>\n#define MAX 20\n\nvoid mulMatrix(int A[][MAX], int B[][MAX], int C[][MAX], int m, int n, int p) {\n    for (int i = 0; i < m; i++) {\n        for (int j = 0; j < p; j++) {\n            C[i][j] = 0;\n            for (int k = 0; k < n; k++)\n                C[i][j] += A[i][k] * B[k][j];\n        }\n    }\n}\n\nint main(void) {\n    int A[MAX][MAX] = {{1, 2}, {3, 4}};\n    int B[MAX][MAX] = {{5, 6}, {7, 8}};\n    int C[MAX][MAX];\n    mulMatrix(A, B, C, 2, 2, 2);\n    for (int i = 0; i < 2; i++, printf(\"\\n\"))\n        for (int j = 0; j < 2; j++) printf(\"%4d\", C[i][j]);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch13",
    "number": "Chương 13",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Cấu trúc & Hợp nhất (Structures & Unions)",
    "subtitle": "Kiểu dữ liệu tự định nghĩa struct, typedef, toán tử mũi tên ->, căn lề padding và union",
    "summary": "Khi cần gom nhiều thông tin thuộc các kiểu dữ liệu khác nhau thành một thực thể logic (như hồ sơ sinh viên, số phức, tọa độ điểm), ngôn ngữ C cung cấp struct. Chương này bao quát cách định nghĩa struct/typedef, gán trực tiếp, căn lề bộ nhớ (padding), mảng cấu trúc, cấu trúc lồng nhau và tự trỏ, truyền struct qua con trỏ (->), và so sánh toàn diện với kiểu hợp nhất union.",
    "objectives": [
      "Định nghĩa kiểu dữ liệu struct, kết hợp với typedef và truy cập thành viên bằng toán tử chấm (.).",
      "Hiểu cơ chế gán struct, nguyên lý tính kích thước sizeof(struct) có xét đến bộ nhớ đệm căn lề (padding).",
      "Sử dụng thành thạo mảng cấu trúc, cấu trúc lồng nhau và cấu trúc tự trỏ (tiền đề cho danh sách liên kết).",
      "Truyền struct vào hàm bằng con trỏ và thao tác với toán tử mũi tên (->) thay vì sao chép nguyên khối.",
      "Phân biệt rõ cơ chế cấp phát vùng nhớ của struct và union, giải thích được cách union chia sẻ byte trên kiến trúc Little-Endian."
    ],
    "sections": [
      {
        "heading": "13.1. Định nghĩa struct, typedef và truy cập thành viên",
        "content": "<p>Mảng chỉ chứa các phần tử cùng kiểu, trong khi <code>struct</code> gom nhiều trường (member/field) có thể <strong>khác kiểu</strong> dưới một tên gọi chung:</p><ul><li>Định nghĩa khuôn mẫu <code>struct</code> <strong>chưa cấp phát bộ nhớ</strong>; bộ nhớ chỉ được cấp khi khai báo biến. Đừng quên dấu chấm phẩy <code>;</code> ngay sau ngoặc nhọn đóng <code>}</code>!</li><li>Dùng <code>typedef</code> để tạo bí danh ngắn gọn giúp không phải lặp lại từ khóa <code>struct</code> khi khai báo biến.</li><li>Truy cập thành viên bằng <strong>toán tử chấm <code>.</code></strong> (<code>a.xcoord</code>) và khởi tạo theo đúng thứ tự khai báo (<code>point a = {2.0, 1.0};</code>).</li></ul>",
        "code": "typedef struct {\n    float x, y;\n} Point;\n\nstruct student {\n    char name[30];\n    int roll;\n    float cpi;\n};\n\nPoint p1 = {2.0f, 1.0f};\np1.x = 3.2f;\nstruct student s1 = {\"An\", 101, 8.9f};",
        "codeCaption": "Định nghĩa struct kèm typedef, khởi tạo và truy cập trường bằng dấu chấm"
      },
      {
        "heading": "13.2. Gán cấu trúc & Kích thước sizeof(struct) (Padding)",
        "content": "<p>Hai tính chất cực kỳ hay gặp trong trắc nghiệm về <code>struct</code>:</p><ul><li><strong>Gán trực tiếp được, so sánh <code>==</code> KHÔNG được:</strong> Có thể viết <code>b = a;</code> để sao chép toàn bộ từng trường (kể cả mảng nằm bên trong struct!), nhưng <strong>cấm</strong> viết <code>if (a == b)</code> — muốn so sánh phải tự so từng trường.</li><li><strong>Kích thước và Căn lề (Structure Padding):</strong> <code>sizeof(struct)</code> bằng tổng kích thước các thành viên <em>cộng thêm các byte đệm (padding)</em> mà trình biên dịch chèn vào để căn lề dữ liệu (alignment, thường chia hết cho 4 hoặc 8) nhằm CPU đọc nhanh hơn.</li><li><em>Lưu ý khi làm đề thi HCMUT:</em> Với các câu hỏi kiểu <code>struct { float a[10], b; }</code> (các trường cùng kiểu 4 byte, không cần padding) thì <code>sizeof = 11 * 4 = 44</code> byte. Với <code>struct { char a; double b; }</code>, trên trình biên dịch hiện đại (64-bit có alignment 8) kích thước là 16 byte, còn trong một số đề cũ giả định không padding (packed) đáp án là <code>1 + 8 = 9</code> byte — cần chú ý các phương án của đề!</li><li>Nếu thành viên là con trỏ (<code>char *name</code> thay vì <code>char name[34]</code>), kích thước struct chỉ cộng thêm kích thước con trỏ chứ không phụ thuộc độ dài chuỗi.</li></ul>",
        "code": "#include <stdio.h>\n\nstruct def {\n    float x[7]; // 7 * 4 = 28 byte\n    float y;    // 4 byte\n};              // Tong = 32 byte (khong co padding)\n\nint main(void) {\n    struct def a = {{1, 2}, 3.5f}, b;\n    b = a; // Hop le: sao chep ca mang x[7] va bien y\n    printf(\"sizeof(struct def) = %zu\\n\", sizeof(struct def)); // 32\n    return 0;\n}",
        "codeCaption": "Gán nguyên khối struct và tính kích thước sizeof(struct)"
      },
      {
        "heading": "13.3. Mảng cấu trúc, cấu trúc lồng nhau và tự trỏ",
        "content": "<p>Cấu trúc có thể kết hợp linh hoạt với mảng và con trỏ để mô hình hóa dữ liệu phức tạp:</p><ul><li><strong>Mảng cấu trúc:</strong> <code>Student cls[100];</code> lưu danh sách sinh viên; truy cập <code>cls[5].roll</code>, <code>cls[2].name[0]</code>.</li><li><strong>Cấu trúc lồng nhau (Nested Struct):</strong> một struct chứa biến của struct khác, ví dụ <code>Triangle</code> chứa 3 <code>Point a, b, c</code>; truy cập nối tiếp <code>T.a.x</code>.</li><li><strong>Cấu trúc tự trỏ (Self-Referencing Struct):</strong> một struct <strong>không thể</strong> chứa trực tiếp biến có cùng kiểu với chính nó (kích thước vô hạn), nhưng <strong>CÓ THỂ chứa con trỏ</strong> trỏ tới kiểu của chính nó (<code>struct _node *next;</code>) vì con trỏ có kích thước cố định. Đây chính là viên gạch xây dựng Danh sách liên kết ở Chương 15.</li></ul>",
        "code": "typedef struct { float x, y; } Point;\ntypedef struct { Point a, b, c; float area; } Triangle;\n\ntypedef struct _stud {\n    int roll;\n    char name[30];\n    struct _stud *next; // Con tro tu tro -> hop le!\n} StudentNode;",
        "codeCaption": "Cấu trúc lồng nhau Triangle và cấu trúc tự trỏ StudentNode"
      },
      {
        "heading": "13.4. Struct với Hàm & Con trỏ (Toán tử mũi tên ->)",
        "content": "<p>Hàm trong C có thể nhận và trả về toàn bộ một <code>struct</code> theo tham trị, nhưng điều này sao chép toàn bộ dữ liệu (kém hiệu quả nếu struct lớn) và không sửa được biến gốc của nơi gọi.</p><ul><li>Giải pháp tối ưu: truyền <strong>con trỏ tới struct</strong> (<code>complex *c</code>).</li><li>Khi <code>ptr</code> là con trỏ trỏ đến struct, dùng <strong>toán tử mũi tên <code>-&gt;</code></strong> để truy cập thành viên: <code>ptr-&gt;re</code> là cách viết gọn của <code>(*ptr).re</code>.</li><li><strong>Lưu ý dấu ngoặc:</strong> toán tử <code>.</code> có độ ưu tiên cao hơn <code>*</code>, nên nếu viết không dùng mũi tên thì <strong>bắt buộc</strong> có ngoặc <code>(*ptr).re</code> (viết <code>*ptr.re</code> sẽ bị lỗi biên dịch!).</li></ul>",
        "code": "#include <stdio.h>\n\ntypedef struct { float re, im; } Complex;\n\nvoid addComplex(const Complex *a, const Complex *b, Complex *res) {\n    res->re = a->re + b->re; // Tuong duong (*res).re = (*a).re + (*b).re\n    res->im = a->im + b->im;\n}\n\nint main(void) {\n    Complex a = {1.5f, 2.0f}, b = {3.0f, -1.0f}, c;\n    addComplex(&a, &b, &c);\n    printf(\"(%.1f, %.1f)\\n\", c.re, c.im); // (4.5, 1.0)\n    return 0;\n}",
        "codeCaption": "Truyền struct bằng con trỏ và truy cập trường bằng toán tử ->"
      },
      {
        "heading": "13.5. Kiểu hợp nhất (Union) và cơ chế dùng chung bộ nhớ",
        "content": "<p><code>union</code> có cú pháp gần giống <code>struct</code> nhưng cách tổ chức bộ nhớ hoàn toàn khác biệt:</p><table><thead><tr><th>Tiêu chí</th><th><code>struct</code></th><th><code>union</code></th></tr></thead><tbody><tr><td>Cấp phát bộ nhớ</td><td>Mỗi thành viên có vùng nhớ riêng biệt</td><td><strong>Tất cả thành viên dùng chung 1 vùng nhớ</strong></td></tr><tr><td>Kích thước <code>sizeof</code></td><td>Tổng kích thước các thành viên (+ padding)</td><td>Bằng kích thước thành viên <strong>LỚN NHẤT</strong> (+ alignment)</td></tr><tr><td>Lưu trữ đồng thời</td><td>Lưu cùng lúc tất cả các trường</td><td>Tại một thời điểm chỉ hợp lệ <strong>1 trường</strong></td></tr></tbody></table><p>Thường đi kèm một biến <code>tag</code> (nhãn) để ghi nhớ trường nào đang chứa dữ liệu hợp lệ. Trong đề thi HCMUT, <code>union</code> còn thường dùng để kiểm tra cách lưu byte trên máy <strong>Little-Endian</strong> (byte thấp lưu ở chỉ số nhỏ trước):</p>",
        "code": "#include <stdio.h>\n\nunion Data {\n    int i;       // 4 byte\n    char ch[2];  // 2 byte -> dung chung 2 byte thap voi i\n};\n\nint main(void) {\n    union Data u;\n    u.i = 1025; // 1025 = 0x0401 -> Little-Endian: byte 0 la 0x01 (1), byte 1 la 0x04 (4)\n    printf(\"sizeof = %zu\\n\", sizeof(u));            // 4\n    printf(\"%d %d\\n\", u.ch[0], u.ch[1]);            // In ra: 1 4\n    return 0;\n}",
        "codeCaption": "Minh họa union dùng chung vùng nhớ (câu kinh điển đề thi HTMT-2)"
      }
    ],
    "pitfalls": [
      "Quên dấu chấm phẩy ; sau ngoặc nhọn đóng } khi định nghĩa struct hoặc union -> gây lỗi biên dịch dây chuyền ở dòng kế tiếp.",
      "Nhầm toán tử truy cập: biến struct thường dùng dấu chấm (p.x), con trỏ struct dùng dấu mũi tên (ptr->x). Viết *ptr.x là SAI cú pháp vì dấu chấm có độ ưu tiên cao hơn *.",
      "Dùng toán tử == để so sánh hai biến struct (if (s1 == s2)) -> C không hỗ trợ so sánh trực tiếp struct!",
      "Ghi đè dữ liệu trong union: khi gán u.i = 65; rồi đọc u.c thì đọc byte thấp nhất (65, tức ký tự 'A'), nhưng nếu sửa u.c thì các byte tương ứng của u.i cũng bị biến đổi theo.",
      "Tính sai sizeof(union): luôn lấy kích thước thành viên LỚN NHẤT (ví dụ union { char a; double x; } có kích thước 8 byte, KHÔNG phải 1 + 8 = 9 byte)."
    ],
    "exercises": [
      {
        "prompt": "Định nghĩa typedef struct { double x, y; } Point; và viết hàm distance(Point a, Point b) tính khoảng cách Euclid giữa 2 điểm bằng sqrt().",
        "hint": "Khoảng cách d = sqrt((a.x - b.x)^2 + (a.y - b.y)^2). Nhớ #include <math.h>.",
        "solutionCode": "#include <stdio.h>\n#include <math.h>\n\ntypedef struct { double x, y; } Point;\n\ndouble distance(Point a, Point b) {\n    double dx = a.x - b.x;\n    double dy = a.y - b.y;\n    return sqrt(dx * dx + dy * dy);\n}\n\nint main(void) {\n    Point p1 = {0.0, 0.0}, p2 = {3.0, 4.0};\n    printf(\"Distance = %.2f\\n\", distance(p1, p2)); // 5.00\n    return 0;\n}"
      },
      {
        "prompt": "Định nghĩa struct Employee { char name[30]; int id; double salary; } và viết hàm tăng lương thêm 10% cho toàn bộ nhân viên trong mảng.",
        "hint": "Truyền mảng Employee list[] và số lượng n vào hàm; trong vòng lặp cập nhật list[i].salary *= 1.10.",
        "solutionCode": "#include <stdio.h>\n\ntypedef struct {\n    char name[30];\n    int id;\n    double salary;\n} Employee;\n\nvoid giveRaise(Employee list[], int n) {\n    for (int i = 0; i < n; i++)\n        list[i].salary *= 1.10;\n}\n\nint main(void) {\n    Employee team[2] = {{\"An\", 1, 1000.0}, {\"Binh\", 2, 1500.0}};\n    giveRaise(team, 2);\n    for (int i = 0; i < 2; i++)\n        printf(\"%s: %.1f\\n\", team[i].name, team[i].salary);\n    return 0;\n}"
      },
      {
        "prompt": "Lưu danh sách n cuốn sách gồm { char title[50]; float price; } và viết hàm trả về con trỏ trỏ tới cuốn sách có giá cao nhất.",
        "hint": "Khởi tạo Employee/Book *best = &books[0]; duyệt từ i = 1..n-1, nếu books[i].price > best->price thì best = &books[i];.",
        "solutionCode": "#include <stdio.h>\n\ntypedef struct {\n    char title[50];\n    float price;\n} Book;\n\nBook *mostExpensive(Book books[], int n) {\n    if (n <= 0) return NULL;\n    Book *best = &books[0];\n    for (int i = 1; i < n; i++)\n        if (books[i].price > best->price) best = &books[i];\n    return best;\n}\n\nint main(void) {\n    Book lib[3] = {{\"C Basic\", 12.5f}, {\"Systems\", 29.0f}, {\"Algo\", 24.0f}};\n    Book *b = mostExpensive(lib, 3);\n    if (b) printf(\"Dat nhat: %s (%.2f)\\n\", b->title, b->price);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch14",
    "number": "Chương 14",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Xử lý tập tin & Tham số dòng lệnh",
    "subtitle": "FILE*, fopen/fclose, đọc ghi văn bản & nhị phân, phát hiện EOF, fseek/ftell và argc/argv",
    "summary": "Tập tin giúp chương trình lưu trữ dữ liệu bền vững trên bộ nhớ thứ cấp (ổ đĩa). Chương này trình bày đầy đủ vòng đời tập tin (mở, kiểm tra lỗi, đọc/ghi định dạng và từng ký tự, đóng tập tin), cách phát hiện EOF đúng tránh lặp dòng cuối, truy cập ngẫu nhiên bằng fseek/ftell, phân biệt file văn bản với file nhị phân (fread/fwrite) và truyền tham số dòng lệnh qua argc/argv.",
    "objectives": [
      "Mở, kiểm tra lỗi (NULL), thao tác và đóng tập tin an toàn bằng FILE*, fopen(), fclose(), exit().",
      "Phân biệt chính xác các chế độ mở file: \"r\", \"w\", \"a\", \"r+\", \"w+\", \"a+\" và chế độ nhị phân \"rb\", \"wb\".",
      "Đọc/ghi tập tin văn bản với fprintf(), fscanf(), fgets(), fgetc(), fputc() và phát hiện EOF đúng cách.",
      "Sử dụng fseek() và ftell() để di chuyển con trỏ vị trí tập tin và truy cập ngẫu nhiên bản ghi.",
      "Lưu/đọc cấu trúc nhị phân với fwrite()/fread() và xử lý tham số dòng lệnh với int main(int argc, char *argv[])."
    ],
    "sections": [
      {
        "heading": "14.1. Tập tin, con trỏ FILE*, fopen() và các chế độ mở",
        "content": "<p>Tập tin (file) là tập hợp dữ liệu có tên lưu bền vững trên ổ đĩa, chia thành <strong>tập tin văn bản (text)</strong> (con người đọc được bằng trình soạn thảo) và <strong>tập tin nhị phân (binary)</strong> (lưu raw byte như ảnh, file thực thi, struct).</p><p>C quản lý tập tin đang mở thông qua con trỏ <code>FILE *</code> trả về từ <code>fopen(filename, mode)</code>:</p><table><thead><tr><th>Mode</th><th>Ý nghĩa</th><th>Nếu file đã tồn tại</th><th>Nếu file chưa tồn tại</th></tr></thead><tbody><tr><td><code>\"r\"</code></td><td>Chỉ đọc (Read)</td><td>Mở ở đầu file</td><td>Trả về <code>NULL</code></td></tr><tr><td><code>\"w\"</code></td><td>Chỉ ghi (Write)</td><td><strong>XÓA SẠCH nội dung cũ!</strong></td><td>Tạo file mới</td></tr><tr><td><code>\"a\"</code></td><td>Ghi nối đuôi (Append)</td><td>Ghi tiếp vào cuối file</td><td>Tạo file mới</td></tr><tr><td><code>\"r+\" / \"w+\" / \"a+\"</code></td><td>Đọc và ghi</td><td>Giống <code>r/w/a</code> nhưng cho phép cả đọc &amp; ghi</td><td>Giống <code>r/w/a</code></td></tr></tbody></table><p>Luôn kiểm tra <code>if (fp == NULL)</code> ngay sau <code>fopen()</code>. Hàm <code>exit(status)</code> (trong <code>&lt;stdlib.h&gt;</code>) kết thúc chương trình ngay từ bất kỳ hàm nào (<code>0</code>: thành công, khác <code>0</code>: báo lỗi).</p>",
        "code": "#include <stdio.h>\n#include <stdlib.h>\n\nFILE *fp = fopen(\"data.txt\", \"r\");\nif (fp == NULL) {\n    fprintf(stderr, \"Khong the mo file!\\n\");\n    exit(1);\n}\n// ... xu ly file ...\nfclose(fp); // Bat buoc dong file de xa bo dem (flush buffer)",
        "codeCaption": "Mở file, kiểm tra lỗi với stderr/exit và đóng file an toàn"
      },
      {
        "heading": "14.2. Đọc/Ghi tập tin văn bản & 3 luồng chuẩn",
        "content": "<p>Thư viện chuẩn C duy trì một <strong>con trỏ vị trí nội bộ (file position indicator)</strong> tự động dịch chuyển về phía trước sau mỗi thao tác đọc/ghi:</p><ul><li><strong>Ghi định dạng / ký tự:</strong> <code>fprintf(fp, format, ...)</code> giống hệt <code>printf()</code> nhưng thêm tham số đầu <code>fp</code>; <code>fputc(c, fp)</code> ghi 1 ký tự.</li><li><strong>Đọc định dạng / dòng / ký tự:</strong> <code>fscanf(fp, format, ...)</code> đọc theo định dạng; <code>fgets(line, maxSize, fp)</code> đọc tối đa <code>maxSize - 1</code> ký tự (hoặc đến <code>'\\n'</code>, bao gồm cả <code>'\\n'</code>) và trả về <code>NULL</code> khi hết file; <code>fgetc(fp)</code> đọc 1 byte (trả về kiểu <code>int</code> để phân biệt với <code>EOF</code>).</li><li><strong>Ba luồng mở sẵn:</strong> <code>stdin</code> (bàn phím), <code>stdout</code> (màn hình), <code>stderr</code> (luồng báo lỗi). Thực chất <code>printf(...)</code> chính là <code>fprintf(stdout, ...)</code> và <code>scanf(...)</code> là <code>fscanf(stdin, ...)</code>.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen(\"students.txt\", \"w\");\n    if (!fp) return 1;\n    fprintf(fp, \"An 8.9\\nBinh 9.4\\n\");\n    fclose(fp);\n\n    fp = fopen(\"students.txt\", \"r\");\n    char name[30]; float cpi;\n    while (fscanf(fp, \"%29s %f\", name, &cpi) == 2)\n        printf(\"%s -> %.2f\\n\", name, cpi);\n    fclose(fp);\n    return 0;\n}",
        "codeCaption": "Ghi dữ liệu bằng fprintf và đọc lại bằng fscanf kiểm tra số mục khớp"
      },
      {
        "heading": "14.3. Phát hiện cuối tập tin (EOF) đúng chuẩn",
        "content": "<p>Một trong những lỗi phổ biến nhất khi lập trình file là lạm dụng hàm <code>feof(fp)</code> làm điều kiện vòng lặp:</p><ul><li><code>feof(fp)</code> chỉ trả về đúng <strong>SAU KHI một lệnh đọc trước đó đã chạm đáy file và thất bại</strong> — nó không biết trước được lệnh đọc tiếp theo có hết file hay chưa.</li><li>Do đó vòng lặp sai <code>while (!feof(fp)) { fscanf(...); ... }</code> sẽ <strong>xử lý lặp lại phần tử cuối cùng 2 lần</strong>!</li><li><strong>Mẫu chuẩn luôn đúng:</strong> đặt chính lệnh đọc vào điều kiện vòng lặp và kiểm tra giá trị trả về của nó (<code>!= EOF</code>, <code>== số_biến_cần_đọc</code>, hoặc <code>!= NULL</code> với <code>fgets</code>).</li></ul>",
        "code": "// SAI: while (!feof(fp)) { fscanf(fp, \"%d\", &x); sum += x; } // Lap so cuoi!\n\n// DUNG voi fscanf:\nint x, sum = 0;\nwhile (fscanf(fp, \"%d\", &x) == 1) {\n    sum += x;\n}\n\n// DUNG voi fgets:\nchar line[256];\nwhile (fgets(line, sizeof(line), fp) != NULL) {\n    printf(\"%s\", line);\n}",
        "codeCaption": "Cách kiểm tra EOF đúng chuẩn với fscanf và fgets"
      },
      {
        "heading": "14.4. Truy cập ngẫu nhiên: ftell() và fseek()",
        "content": "<p>Thay vì phải đọc tuần tự từ đầu file, C cung cấp cặp hàm nhảy trực tiếp tới bất kỳ vị trí byte nào:</p><ul><li><code>long ftell(FILE *fp)</code>: trả về vị trí byte hiện tại tính từ đầu file.</li><li><code>int fseek(FILE *fp, long offset, int from_where)</code>: dời con trỏ vị trí đi <code>offset</code> byte tính từ mốc <code>from_where</code>:<ul><li><code>SEEK_SET</code>: tính từ đầu file.</li><li><code>SEEK_CUR</code>: tính từ vị trí hiện tại.</li><li><code>SEEK_END</code>: tính từ cuối file.</li></ul></li><li><strong>Ứng dụng tra cứu trực tiếp:</strong> nếu mỗi bản ghi có độ rộng cố định <code>recordWidth</code> byte (ví dụ file nhị phân lưu struct hoặc file văn bản chuẩn độ rộng), bản ghi thứ <code>n</code> (tính từ 1) nằm ngay tại vị trí <code>(n - 1) * recordWidth</code>.</li></ul>",
        "code": "// Do kich thuoc file bang fseek + ftell\nfseek(fp, 0, SEEK_END);\nlong fileSize = ftell(fp);\nfseek(fp, 0, SEEK_SET); // Quay lai dau file\n\n// Nhay thang den ban ghi thu n (moi ban ghi rong 2 byte: 1 chu so + '\\n')\nfseek(fp, (long)(n - 1) * 2, SEEK_SET);\nfscanf(fp, \"%d\", &prime);",
        "codeCaption": "Tính kích thước tập tin và nhảy trực tiếp đến bản ghi thứ n với fseek"
      },
      {
        "heading": "14.5. Tập tin nhị phân (Binary Files): fread(), fwrite() & Sao chép byte",
        "content": "<p>Khác với chế độ text (lưu số thành chuỗi chữ số có độ rộng thay đổi), chế độ nhị phân (<code>\"rb\"</code>, <code>\"wb\"</code>) ghi thẳng các byte thô của biến/struct xuống đĩa:</p><ul><li><strong>Ưu điểm:</strong> gọn nhẹ, tốc độ nhanh, không cần ký tự phân cách, và mỗi bản ghi có kích thước cố định <code>sizeof(Record)</code> nên truy cập ngẫu nhiên bằng <code>fseek</code> cực kỳ dễ dàng.</li><li><code>fwrite(&amp;rec, sizeof(rec), count, fp)</code>: ghi <code>count</code> phần tử kích thước <code>sizeof(rec)</code> từ bộ nhớ ra file.</li><li><code>fread(&amp;rec, sizeof(rec), count, fp)</code>: đọc <code>count</code> phần tử từ file vào bộ nhớ, trả về số phần tử đọc thành công.</li><li><strong>Sao chép file tổng quát (áp dụng cho cả text lẫn binary):</strong> lặp <code>while ((c = fgetc(ifp)) != EOF) fputc(c, ofp);</code> — bắt buộc khai báo <strong><code>int c;</code></strong> (không dùng <code>char c;</code>).</li></ul>",
        "code": "typedef struct { int id; double score; } Record;\n\nRecord out = {101, 9.5}, in;\nFILE *bfp = fopen(\"rec.bin\", \"wb\");\nfwrite(&out, sizeof(Record), 1, bfp);\nfclose(bfp);\n\nbfp = fopen(\"rec.bin\", \"rb\");\nfread(&in, sizeof(Record), 1, bfp);\nfclose(bfp);",
        "codeCaption": "Ghi và đọc nguyên struct bằng fwrite/fread ở chế độ nhị phân"
      },
      {
        "heading": "14.6. Tham số dòng lệnh (argc, argv) & Chuyển hướng I/O",
        "content": "<p>Hàm <code>main</code> có thể nhận các chuỗi đối số người dùng gõ trên terminal:</p><ul><li><code>int main(int argc, char *argv[])</code>:<ul><li><code>argc</code> (argument count): tổng số đối số, <strong>tính cả tên chương trình</strong> (nên <code>argc &gt;= 1</code>).</li><li><code>argv[0]</code>: tên chương trình; <code>argv[1]</code>, <code>argv[2]</code>, ... là các tham số tiếp theo; <code>argv[argc]</code> luôn là <code>NULL</code>.</li><li>Ví dụ chạy <code>./a.out in.txt out.txt</code> &rarr; <code>argc = 3</code>, <code>argv[1] = \"in.txt\"</code>, <code>argv[2] = \"out.txt\"</code>.</li></ul></li><li><strong>Chuyển hướng I/O của Shell:</strong> <code>./a.out &lt; in.txt &gt; out.txt</code> nối <code>stdin</code> với <code>in.txt</code> và <code>stdout</code> với <code>out.txt</code> mà không cần sửa một dòng code nào trong chương trình.</li></ul>",
        "code": "#include <stdio.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 2) {\n        printf(\"Cach dung: %s <ten_file>\\n\", argv[0]);\n        return 1;\n    }\n    FILE *fp = fopen(argv[1], \"r\");\n    if (!fp) { perror(\"Loi mo file\"); return 1; }\n    int c;\n    while ((c = fgetc(fp)) != EOF) putchar(c);\n    fclose(fp);\n    return 0;\n}",
        "codeCaption": "Đọc tên tập tin từ tham số dòng lệnh argv[1] và in nội dung ra màn hình"
      }
    ],
    "pitfalls": [
      "Dùng while (!feof(fp)) làm điều kiện đọc -> xử lý lặp lại dòng/giá trị cuối cùng hai lần! Hãy kiểm tra trực tiếp kết quả trả về của fscanf/fgets/fgetc.",
      "Khai báo char c = fgetc(fp); thay vì int c = fgetc(fp); -> trên hệ thống char không dấu, c không bao giờ bằng EOF (-1) gây vòng lặp vô hạn, hoặc nhầm byte 0xFF trong file nhị phân là EOF.",
      "Mở file đang có dữ liệu quan trọng bằng chế độ \"w\" -> toàn bộ dữ liệu cũ bị xóa trắng ngay lập tức; muốn ghi thêm vào cuối phải dùng \"a\".",
      "Quên gọi fclose(fp) khiến dữ liệu còn nằm trong bộ đệm (buffer) chưa kịp ghi xuống đĩa, hoặc cạn kiệt số file mở tối đa của tiến trình.",
      "Truy cập argv[1] mà không kiểm tra argc >= 2 trước -> truy cập vào con trỏ NULL gây lỗi crash chương trình."
    ],
    "exercises": [
      {
        "prompt": "Viết chương trình đếm số dòng, số từ và số ký tự trong một tập tin văn bản (tên file truyền qua argv[1]).",
        "hint": "Đọc từng ký tự bằng int c = fgetc(fp); đếm dòng khi c == '\\n', dùng cờ trạng thái inWord để phát hiện thời điểm chuyển từ khoảng trắng sang ký tự không phải khoảng trắng.",
        "solutionCode": "#include <stdio.h>\n#include <ctype.h>\n\nint main(int argc, char *argv[]) {\n    if (argc < 2) return 1;\n    FILE *fp = fopen(argv[1], \"r\");\n    if (!fp) return 1;\n\n    int c, lines = 0, words = 0, chars = 0, inWord = 0;\n    while ((c = fgetc(fp)) != EOF) {\n        chars++;\n        if (c == '\\n') lines++;\n        if (isspace(c)) inWord = 0;\n        else if (!inWord) { inWord = 1; words++; }\n    }\n    fclose(fp);\n    printf(\"Lines: %d, Words: %d, Chars: %d\\n\", lines, words, chars);\n    return 0;\n}"
      },
      {
        "prompt": "Viết chương trình đọc một tập tin chứa các số nguyên (mỗi số cách nhau bởi khoảng trắng hoặc xuống dòng), tìm và in ra giá trị lớn nhất và nhỏ nhất.",
        "hint": "Đọc số đầu tiên trước để khởi tạo cả max và min; nếu file rỗng thì báo không có dữ liệu, ngược lại tiếp tục vòng lặp while (fscanf(fp, \"%d\", &x) == 1).",
        "solutionCode": "#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen(\"numbers.txt\", \"r\");\n    if (!fp) { printf(\"Khong mo duoc file\\n\"); return 1; }\n\n    int x, mn, mx;\n    if (fscanf(fp, \"%d\", &x) != 1) {\n        printf(\"File rong!\\n\");\n        fclose(fp);\n        return 0;\n    }\n    mn = mx = x;\n    while (fscanf(fp, \"%d\", &x) == 1) {\n        if (x < mn) mn = x;\n        if (x > mx) mx = x;\n    }\n    fclose(fp);\n    printf(\"Min = %d, Max = %d\\n\", mn, mx);\n    return 0;\n}"
      },
      {
        "prompt": "Lưu một mảng 3 sinh viên struct Student { char name[30]; int roll; float cpi; } xuống file nhị phân students.bin bằng fwrite(), sau đó đọc lại bằng fread() và in ra.",
        "hint": "Mở \"wb\" để gọi fwrite(cls, sizeof(Student), 3, fp), đóng file, rồi mở \"rb\" để gọi fread(loaded, sizeof(Student), 3, fp).",
        "solutionCode": "#include <stdio.h>\n\ntypedef struct { char name[30]; int roll; float cpi; } Student;\n\nint main(void) {\n    Student cls[3] = {{\"An\", 1, 8.9f}, {\"Binh\", 2, 9.4f}, {\"Chi\", 3, 8.2f}};\n    FILE *fp = fopen(\"students.bin\", \"wb\");\n    if (!fp) return 1;\n    fwrite(cls, sizeof(Student), 3, fp);\n    fclose(fp);\n\n    Student out[3];\n    fp = fopen(\"students.bin\", \"rb\");\n    if (!fp) return 1;\n    size_t n = fread(out, sizeof(Student), 3, fp);\n    fclose(fp);\n    for (size_t i = 0; i < n; i++)\n        printf(\"%d - %s - %.2f\\n\", out[i].roll, out[i].name, out[i].cpi);\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch15",
    "number": "Chương 15",
    "group": "Chuỗi, Con trỏ & Dữ liệu",
    "title": "Danh sách liên kết, Ngăn xếp & Hàng đợi",
    "subtitle": "Cấu trúc node động, tạo/duyệt/chèn/xóa, quản lý bộ nhớ an toàn, ADT Stack (LIFO) và Queue (FIFO)",
    "summary": "Danh sách liên kết (Linked List) là cấu trúc dữ liệu động kết nối các nút (node) rải rác trong Heap thông qua con trỏ. Chương này so sánh mảng với danh sách liên kết, trình bày chi tiết các thao tác tạo, duyệt, chèn (đầu/giữa/cuối), xóa nút, 4 lỗi bộ nhớ kinh điển và cách dùng danh sách liên kết để cài đặt hai kiểu dữ liệu trừu tượng cốt lõi: Ngăn xếp (Stack – LIFO) và Hàng đợi (Queue – FIFO).",
    "objectives": [
      "Thiết kế cấu trúc node tự trỏ, tạo danh sách và duyệt danh sách an toàn mà không làm mất con trỏ head.",
      "So sánh ưu/nhược điểm và độ phức tạp giữa Mảng và Danh sách liên kết; phân biệt danh sách đơn, vòng, kép.",
      "Cài đặt chính xác thuật toán chèn và xóa nút ở đầu, giữa, cuối danh sách sử dụng con trỏ cấp hai (node **head).",
      "Nhận diện và phòng tránh 4 lỗi kinh điển: memory leak, dangling pointer, NULL dereference và unchecked malloc.",
      "Hiểu khái niệm ADT và cài đặt Stack (LIFO) và Queue (FIFO với hai con trỏ front/rear) đạt độ phức tạp O(1)."
    ],
    "sections": [
      {
        "heading": "15.1. Khái niệm Danh sách liên kết, Cấu trúc Node & Phân loại",
        "content": "<p><strong>Danh sách liên kết (Linked List)</strong> gồm chuỗi các nút (<code>node</code>) cấp phát động trên Heap; mỗi nút chứa phần dữ liệu và con trỏ <code>next</code> trỏ tới nút tiếp theo, nút cuối cùng trỏ tới <code>NULL</code>.</p><ul><li>Luôn giữ con trỏ <code>head</code> trỏ tới nút đầu tiên — <strong>làm mất <code>head</code> là mất toàn bộ danh sách</strong> (memory leak).</li><li><strong>Ba loại phổ biến:</strong><ul><li><em>Danh sách liên kết đơn (Singly):</em> mỗi nút có 1 con trỏ <code>next</code>, nút cuối trỏ <code>NULL</code>.</li><li><em>Danh sách liên kết vòng (Circular):</em> nút cuối trỏ ngược về <code>head</code> (dùng cho lập lịch xoay vòng round-robin).</li><li><em>Danh sách liên kết kép (Doubly):</em> mỗi nút có cả <code>prev</code> và <code>next</code>, duyệt được hai chiều, thường giữ cả <code>head</code> và <code>tail</code>.</li></ul></li></ul>",
        "code": "typedef struct stud {\n    int roll;\n    char name[25];\n    int age;\n    struct stud *next; // Con tro tu tro den node ke tiep\n} node;\n\nnode *head = (node *)malloc(sizeof(node));\nif (head != NULL) {\n    head->roll = 25;\n    strcpy(head->name, \"Lan\");\n    head->age = 19;\n    head->next = NULL; // Bat buoc khoi tao next!\n}",
        "codeCaption": "Định nghĩa cấu trúc node tự trỏ và khởi tạo nút đầu tiên"
      },
      {
        "heading": "15.2. So sánh Mảng và Danh sách liên kết",
        "content": "<p>Lựa chọn giữa Mảng và Danh sách liên kết phụ thuộc trực tiếp vào mẫu thao tác của bài toán:</p><table><thead><tr><th>Tiêu chí</th><th>Mảng (Array)</th><th>Danh sách liên kết (Linked List)</th></tr></thead><tbody><tr><td>Kích thước</td><td>Cố định khi khai báo</td><td>Co giãn linh hoạt lúc chạy (<code>malloc/free</code>)</td></tr><tr><td>Bố trí bộ nhớ</td><td>Một khối liên tiếp</td><td>Các nút rải rác, tốn thêm 1 con trỏ/nút</td></tr><tr><td>Truy cập phần tử thứ <code>k</code></td><td><code>a[k]</code> &rarr; <strong>O(1)</strong></td><td>Đi qua <code>k</code> con trỏ &rarr; <strong>O(n)</strong></td></tr><tr><td>Chèn / Xóa ở đầu</td><td>Dịch chuyển cả mảng &rarr; <strong>O(n)</strong></td><td>Đổi 2 con trỏ &rarr; <strong>O(1)</strong></td></tr><tr><td>Chèn / Xóa ở cuối</td><td>O(1) nếu còn chỗ</td><td>O(n), hoặc <strong>O(1)</strong> nếu có con trỏ <code>tail</code></td></tr><tr><td>Tìm kiếm giá trị</td><td>O(n); <strong>O(log n)</strong> nếu đã sắp xếp</td><td>Luôn O(n) (không tìm kiếm nhị phân được)</td></tr></tbody></table>",
        "code": "// Mau duyet danh sach chuan (O(n)) - KHONG BAO GIO dich chuyen truc tiep head!\nvoid display(node *head) {\n    for (node *p = head; p != NULL; p = p->next) {\n        printf(\"%d (%s) -> \", p->roll, p->name);\n    }\n    printf(\"NULL\\n\");\n}",
        "codeCaption": "Mẫu duyệt chuẩn mọi danh sách liên kết (an toàn cả khi head == NULL)"
      },
      {
        "heading": "15.3. Tạo danh sách, Chèn nút (3 trường hợp) và Xóa nút",
        "content": "<p>Mọi hàm có khả năng làm thay đổi nút đầu tiên (chèn vào đầu, xóa nút đầu, tạo trên danh sách rỗng) đều phải nhận <strong>con trỏ cấp hai <code>node **head</code></strong> và được gọi bằng <code>&amp;head</code>.</p><ul><li><strong>Quy tắc vàng khi chèn nút mới <code>newNode</code>:</strong> <em>Nối <code>newNode-&gt;next</code> tới nút kế sau TRƯỚC, rồi mới bẻ con trỏ phía trước sang <code>newNode</code>.</em> Nếu làm ngược lại (<code>*head = newNode; newNode-&gt;next = *head;</code>), nút mới sẽ tự trỏ vào chính nó và làm mất toàn bộ phần sau!</li><li><strong>Chèn trước nút có khóa <code>rno</code> (nếu không thấy thì chèn cuối):</strong> dùng cặp con trỏ đuổi nhau <code>p</code> (nút hiện tại) và <code>q</code> (nút đứng ngay trước <code>p</code>). Khi dừng: gán <code>newNode-&gt;next = p;</code>; nếu <code>q == NULL</code> thì cập nhật <code>*head = newNode;</code>, ngược lại <code>q-&gt;next = newNode;</code>.</li><li><strong>Xóa nút có khóa <code>rno</code>:</strong> tìm nút <code>p</code> (kèm nút trước <code>q</code>). Nếu <code>p == NULL</code> thì không tìm thấy; ngược lại bỏ qua <code>p</code> (<code>*head = p-&gt;next</code> hoặc <code>q-&gt;next = p-&gt;next</code>) rồi mới gọi <code>free(p)</code>.</li></ul>",
        "code": "void insertBefore(node **head, node *newNode, int rno) {\n    node *p = *head, *q = NULL;\n    while (p != NULL && p->roll != rno) {\n        q = p; p = p->next;\n    }\n    newNode->next = p;       // Noi phia sau TRUOC\n    if (q == NULL) *head = newNode; // Chen dau hoac danh sach rong\n    else           q->next = newNode;\n}\n\nint deleteKey(node **head, int rno) {\n    node *p = *head, *q = NULL;\n    while (p != NULL && p->roll != rno) {\n        q = p; p = p->next;\n    }\n    if (p == NULL) return 0; // Khong tim thay\n    if (q == NULL) *head = p->next;\n    else           q->next = p->next;\n    free(p);                 // Giai phong bo nho\n    return 1;\n}",
        "codeCaption": "Thuật toán chèn và xóa nút tổng quát cho cả 3 vị trí (đầu, giữa, cuối)"
      },
      {
        "heading": "15.4. Bốn lỗi quản lý bộ nhớ kinh điển cần tránh",
        "content": "<p>Hầu hết các lỗi treo (crash) và rò rỉ bộ nhớ ở danh sách liên kết đều rơi vào 4 nhóm sau:</p><table><thead><tr><th>Loại lỗi</th><th>Code SAI</th><th>Code ĐÚNG</th></tr></thead><tbody><tr><td><strong>Memory leak</strong> (rò rỉ bộ nhớ)</td><td><code>head = NULL;</code></td><td><code>while (head) { t = head; head = head-&gt;next; free(t); }</code></td></tr><tr><td><strong>Dangling pointer</strong> (đọc vùng đã giải phóng)</td><td><code>free(p); p = p-&gt;next;</code></td><td><code>t = p-&gt;next; free(p); p = t;</code></td></tr><tr><td><strong>NULL dereference</strong> (truy cập <code>NULL</code>)</td><td><code>if (p-&gt;roll == rno)</code></td><td><code>if (p != NULL &amp;&amp; p-&gt;roll == rno)</code></td></tr><tr><td><strong>Unchecked malloc</strong></td><td><code>n = malloc(...); n-&gt;roll = 5;</code></td><td><code>if (n == NULL) exit(1);</code></td></tr></tbody></table>",
        "code": "void freeList(node **head) {\n    node *p = *head;\n    while (p != NULL) {\n        node *next = p->next; // Luu con tro ke tiep truoc khi free\n        free(p);\n        p = next;\n    }\n    *head = NULL; // Dat lai head = NULL an toan\n}",
        "codeCaption": "Giải phóng toàn bộ danh sách liên kết không bị leak hay dangling pointer"
      },
      {
        "heading": "15.5. Kiểu dữ liệu trừu tượng (ADT) & Ngăn xếp (Stack – LIFO)",
        "content": "<p><strong>ADT (Abstract Data Type)</strong> là kiểu dữ liệu định nghĩa bằng tập các phép toán giao diện (<code>push</code>, <code>pop</code>, <code>isempty</code>...) mà ẩn đi chi tiết cài đặt bên dưới (bằng mảng hay bằng danh sách liên kết đều cho cùng hành vi).</p><ul><li><strong>Stack (Ngăn xếp)</strong> hoạt động theo nguyên tắc <strong>LIFO (Last In, First Out — Vào sau, Ra trước)</strong>.</li><li>Cài đặt bằng danh sách liên kết: mọi thao tác <code>push</code> và <code>pop</code> đều thực hiện ngay tại đầu danh sách (con trỏ <code>top</code>) nên đều đạt độ phức tạp <strong>O(1)</strong> và không bị giới hạn kích thước cố định như Stack dùng mảng (không cần hàm <code>isfull</code>, chỉ dừng khi hết RAM).</li></ul>",
        "code": "typedef struct lifo { int value; struct lifo *next; } Stack;\n\nvoid push(Stack **top, int x) {\n    Stack *n = (Stack *)malloc(sizeof(Stack));\n    if (!n) exit(1);\n    n->value = x;\n    n->next  = *top; // Noi tren dinh cu\n    *top     = n;    // Cap nhat dinh moi\n}\n\nint pop(Stack **top) {\n    if (*top == NULL) exit(1); // Stack rong\n    Stack *p = *top;\n    int val = p->value;\n    *top = p->next;\n    free(p);\n    return val;\n}",
        "codeCaption": "Cài đặt Ngăn xếp (Stack – LIFO) bằng danh sách liên kết trong O(1)"
      },
      {
        "heading": "15.6. Hàng đợi (Queue – FIFO) bằng Danh sách liên kết",
        "content": "<p><strong>Queue (Hàng đợi)</strong> hoạt động theo nguyên tắc <strong>FIFO (First In, First Out — Vào trước, Ra trước)</strong>: thêm phần tử ở cuối (<code>enqueue</code> tại <code>rear</code>) và lấy phần tử ở đầu (<code>dequeue</code> tại <code>front</code>).</p><ul><li>Giữ đồng thời <strong>hai con trỏ <code>front</code> và <code>rear</code></strong> giúp cả <code>enqueue</code> và <code>dequeue</code> đều chạy trong <strong>O(1)</strong> (không phải duyệt hết danh sách khi thêm cuối).</li><li><strong>Chi tiết cực kỳ quan trọng:</strong> Khi <code>dequeue</code> lấy đi phần tử cuối cùng làm <code>q-&gt;front</code> trở thành <code>NULL</code>, bắt buộc phải đặt <strong><code>q-&gt;rear = NULL;</code></strong> theo! Nếu quên, lần <code>enqueue</code> kế tiếp sẽ ghi vào vùng nhớ đã giải phóng.</li><li>So với Queue mảng (phải dùng chỉ số vòng <code>rear = (rear + 1) % MAX</code> và giới hạn sức chứa), Queue danh sách liên kết co giãn tự do.</li></ul>",
        "code": "typedef struct qnode { int value; struct qnode *next; } QNode;\ntypedef struct { QNode *front, *rear; } Queue;\n\nvoid initQueue(Queue *q) { q->front = q->rear = NULL; }\nint  isEmptyQ(Queue *q)  { return q->front == NULL; }\n\nvoid enqueue(Queue *q, int x) {\n    QNode *t = (QNode *)malloc(sizeof(QNode));\n    t->value = x; t->next = NULL;\n    if (q->rear == NULL) q->front = q->rear = t;\n    else { q->rear->next = t; q->rear = t; }\n}\n\nint dequeue(Queue *q) {\n    QNode *t = q->front;\n    int x = t->value;\n    q->front = t->next;\n    if (q->front == NULL) q->rear = NULL; // Bat buoc reset rear!\n    free(t);\n    return x;\n}",
        "codeCaption": "Cài đặt Hàng đợi (Queue – FIFO) O(1) với cặp con trỏ front và rear"
      }
    ],
    "pitfalls": [
      "Truyền node *head thay vì node **head cho hàm chèn đầu/xóa đầu -> mọi thay đổi lên head chỉ có tác dụng cục bộ bên trong hàm, biến head ở main() không hề đổi!",
      "Đảo ngược thứ tự nối con trỏ khi chèn đầu (*head = newNode; newNode->next = *head;) -> tạo vòng lặp vô hạn tự trỏ vào chính nó và làm mất toàn bộ danh sách cũ.",
      "Quên đặt q->rear = NULL khi dequeue phần tử cuối cùng khỏi Queue -> biến rear trở thành con trỏ lơ lửng (dangling pointer).",
      "Kiểm tra Queue rỗng bằng if (q == NULL) thay vì if (q->front == NULL) -> sai hoàn toàn vì q là địa chỉ biến struct Queue ở caller nên luôn khác NULL!",
      "Viết điều kiện vòng lặp while (p->roll != rno && p != NULL) sai thứ tự -> khi p == NULL sẽ giải tham chiếu p->roll trước gây crash! Luôn đặt p != NULL bên trái."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm đảo ngược một danh sách liên kết đơn tại chỗ trong O(n) thời gian và O(1) bộ nhớ phụ (không cấp phát thêm node mới).",
        "hint": "Dùng 3 con trỏ prev = NULL, curr = *head, next; ở mỗi bước lưu next = curr->next, đảo chiều curr->next = prev, rồi tịnh tiến prev = curr; curr = next;. Cuối cùng *head = prev.",
        "solutionCode": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct node { int val; struct node *next; } node;\n\nvoid reverseList(node **head) {\n    node *prev = NULL, *curr = *head, *next = NULL;\n    while (curr != NULL) {\n        next = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = next;\n    }\n    *head = prev;\n}"
      },
      {
        "prompt": "Viết hàm tìm nút chính giữa (middle node) của danh sách liên kết chỉ trong MỘT lượt duyệt.",
        "hint": "Kỹ thuật rùa và thỏ (slow/fast pointers): slow đi 1 bước (slow = slow->next), fast đi 2 bước (fast = fast->next->next). Khi fast chạm cuối, slow đang ở giữa.",
        "solutionCode": "node *findMiddle(node *head) {\n    node *slow = head, *fast = head;\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    return slow;\n}"
      },
      {
        "prompt": "Viết hàm chèn một nút mới vào danh sách liên kết đang được sắp xếp tăng dần theo trường roll sao cho danh sách vẫn giữ nguyên thứ tự tăng dần.",
        "hint": "Nếu danh sách rỗng hoặc newNode->roll <= (*head)->roll thì chèn vào đầu. Ngược lại duyệt tìm nút p cuối cùng thỏa p->next->roll < newNode->roll rồi chèn sau p.",
        "solutionCode": "void insertSorted(node **head, node *newNode) {\n    if (*head == NULL || newNode->val <= (*head)->val) {\n        newNode->next = *head;\n        *head = newNode;\n        return;\n    }\n    node *p = *head;\n    while (p->next != NULL && p->next->val < newNode->val)\n        p = p->next;\n    newNode->next = p->next;\n    p->next = newNode;\n}"
      }
    ]
  },
  {
    "id": "ch16",
    "number": "Chương 16",
    "group": "Nâng cao & Giải thuật",
    "title": "Nhập/Xuất định dạng, Lớp lưu trữ, Enum & Phép toán Bit",
    "subtitle": "printf/scanf nâng cao, auto/static/register/extern, enum, toán tử thao tác bit và lập trình đa tập tin",
    "summary": "Chương 16 tổng hợp các công cụ tinh chỉnh ở mức thấp và tổ chức chương trình lớn trong C: kiểm soát chặt định dạng nhập/xuất bằng độ rộng trường và scanset, 4 lớp lưu trữ quản lý vòng đời và phạm vi biến (đặc biệt là biến cục bộ static rất hay ra thi), kiểu liệt kê enum, các phép toán thao tác bit trực tiếp trên biểu diễn nhị phân và kỹ thuật tách chương trình thành nhiều tập tin .h/.c.",
    "objectives": [
      "Làm chủ các đặc tả định dạng nâng cao của scanf() (độ rộng trường, scanset %[^\\n], khoảng trắng bỏ qua whitespace) và printf() (căn lề, độ chính xác, %e/%g).",
      "Phân biệt vòng đời, phạm vi và giá trị khởi tạo mặc định của 4 lớp lưu trữ: auto, static, register, extern.",
      "Sử dụng enum để thay thế các hằng số rời rạc (magic numbers) giúp mã nguồn rõ ràng.",
      "Vận dụng thành thạo 6 phép toán bit (&, |, ^, ~, <<, >>) để kiểm tra chẵn/lẻ, đếm bit 1, dịch bit và xử lý mặt nạ (bitmask).",
      "Tổ chức chương trình đa tập tin với header guard (#ifndef/#define/#endif) và từ khóa extern."
    ],
    "sections": [
      {
        "heading": "16.1. Định dạng nâng cao với scanf() và printf()",
        "content": "<p>Ngoài <code>%d</code>, <code>%f</code>, <code>%c</code>, <code>%s</code>, thư viện <code>&lt;stdio.h&gt;</code> hỗ trợ nhiều đặc tả tinh chỉnh dữ liệu cực kỳ hữu ích:</p><ul><li><strong>Với <code>scanf()</code>:</strong><ul><li>Các hệ cơ số &amp; kiểu: <code>%u</code> (unsigned), <code>%o</code> (bát phân), <code>%x</code> (thập lục phân), <code>%e/%f/%g</code> (số thực), <code>%hd</code> (short).</li><li><strong>Độ rộng trường:</strong> <code>%3d</code> chỉ đọc tối đa 3 chữ số (chuỗi <code>123456789</code> đọc bằng <code>\"%3d%3d%3d\"</code> tách thành <code>123</code>, <code>456</code>, <code>789</code>).</li><li><strong>Scanset <code>%[...]</code>:</strong> <code>%[A-Z]</code> chỉ nhận chữ in hoa; <code>%[^\\n]</code> đọc tất cả cho đến ký tự xuống dòng (đọc cả dòng có dấu cách).</li><li><strong>Khoảng trắng đầu:</strong> <code>%c</code> <strong>không tự bỏ qua khoảng trắng</strong> — dùng <code>\" %c\"</code> để bỏ ký tự trắng còn thừa. Ký tự thường trong format (như <code>\"%d/%d/%d\"</code>) bắt buộc khớp chính xác đầu vào.</li></ul></li><li><strong>Với <code>printf()</code>:</strong><ul><li><code>%f</code> in thập phân thường (<code>5000.000000</code>), <code>%e</code> in dạng khoa học (<code>5.000000e+03</code>), <code>%g</code> tự chọn dạng gọn hơn và bỏ số 0 thừa; <code>%%</code> in ký tự <code>%</code>.</li><li><strong>Độ rộng &amp; căn lề:</strong> <code>%8.2f</code> (rộng tối thiểu 8, 2 chữ số thập phân); <code>%15s</code> căn phải trong khung 15 ký tự; <code>%-15s</code> căn trái; <code>%.10s</code> cắt tối đa 10 ký tự; kết hợp <code>%-15.10s</code> cắt 10 ký tự rồi căn trái trong khung 15.</li></ul></li></ul>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    // Neu nhap \"123456789\" -> a=123, b=456, c=789\n    scanf(\"%3d%3d%3d\", &a, &b, &c);\n\n    printf(\":%-15.10s:\\n\", \"hello, world\"); // :hello, wor     :\n    printf(\"%8.2f | %e | %%\\n\", 12.345, 5000.0);\n    return 0;\n}",
        "codeCaption": "Tách trường bằng độ rộng scanf và căn lề/cắt chuỗi bằng printf"
      },
      {
        "heading": "16.2. Bốn lớp lưu trữ (Storage Classes): auto, static, register, extern",
        "content": "<p>Lớp lưu trữ quyết định <strong>vùng nhớ</strong>, <strong>giá trị khởi tạo mặc định</strong>, <strong>phạm vi (scope)</strong> và <strong>thời gian sống (lifetime)</strong> của biến:</p><table><thead><tr><th>Lớp lưu trữ</th><th>Mặc định khi không khởi tạo</th><th>Phạm vi</th><th>Thời gian sống &amp; Đặc điểm</th></tr></thead><tbody><tr><td><code>auto</code></td><td><strong>Giá trị rác</strong></td><td>Trong khối lệnh/hàm</td><td>Mặc định của biến cục bộ; tạo mới mỗi lần gọi, hủy khi thoát khối.</td></tr><tr><td><code>static</code> (cục bộ)</td><td><strong>Tự khởi tạo = 0</strong></td><td>Trong hàm khai báo</td><td><strong>Giữ nguyên giá trị giữa các lần gọi hàm!</strong> Tồn tại suốt chương trình.</td></tr><tr><td><code>register</code></td><td>Giá trị rác</td><td>Trong khối lệnh/hàm</td><td>Gợi ý lưu trong thanh ghi CPU cho biến vòng lặp nhanh; <strong>không lấy được địa chỉ <code>&amp;</code></strong>.</td></tr><tr><td><code>extern</code></td><td>(Không cấp mới)</td><td>Toàn cục đa tập tin</td><td>Tham chiếu tới biến/hàm toàn cục đã được định nghĩa ở một file <code>.c</code> khác.</td></tr></tbody></table><p><em>Lưu ý cực quan trọng:</em> Trong các đề thi HCMUT, hai loại biến tự động khởi tạo bằng <code>0</code> khi không gán giá trị là <strong>biến toàn cục</strong> và <strong>biến cục bộ tĩnh (<code>static</code>)</strong>. Hơn nữa, hai hàm khác nhau cùng khai báo <code>static int c;</code> sẽ sở hữu <strong>hai biến độc lập</strong> hoàn toàn!</p>",
        "code": "#include <stdio.h>\n\nvoid f(void) { static int c; printf(\"%d \", ++c); } // c rieng cua f, mac dinh = 0\nvoid g(void) { static int c; printf(\"%d \", ++c); } // c rieng cua g, mac dinh = 0\n\nint main(void) {\n    f(); f(); g(); f(); g(); // In ra: 1 2 1 3 2 (de thi cuoi ky HK251!)\n    return 0;\n}",
        "codeCaption": "Biến cục bộ static tự khởi tạo bằng 0 và giữ giá trị độc lập trong từng hàm"
      },
      {
        "heading": "16.3. Kiểu liệt kê (enum)",
        "content": "<p><code>enum</code> định nghĩa một tập các hằng số nguyên có tên gọi có ý nghĩa, thay thế cho các con số khó hiểu (magic numbers) rải rác trong mã nguồn:</p><ul><li>Mặc định phần tử đầu tiên mang giá trị <code>0</code>, mỗi phần tử kế tiếp tự tăng thêm <code>1</code>.</li><li>Có thể gán giá trị nguyên tường minh cho bất kỳ phần tử nào; các phần tử đứng sau nó sẽ tiếp tục tăng dần từ giá trị đó.</li></ul>",
        "code": "enum Bool { NO, YES };                   // NO = 0, YES = 1\nenum Month { JAN = 1, FEB, MAR, APR };   // FEB = 2, MAR = 3, APR = 4\nenum Status { OK = 0, ERR = -1, WARN = 5, FATAL }; // FATAL = 6",
        "codeCaption": "Khai báo và quy tắc đánh số tự động trong enum"
      },
      {
        "heading": "16.4. Các phép toán thao tác Bit (Bitwise Operators)",
        "content": "<p>Phép toán bit tác động trực tiếp lên từng bit (0 hoặc 1) trong biểu diễn nhị phân của số nguyên — <strong>khác hoàn toàn</strong> với toán tử logic <code>&amp;&amp;</code>, <code>||</code>, <code>!</code> (chỉ trả về 0 hoặc 1):</p><table><thead><tr><th>Toán tử</th><th>Tên</th><th>Quy tắc từng bit</th><th>Ví dụ (8-bit)</th></tr></thead><tbody><tr><td><code>&amp;</code></td><td>Bitwise AND</td><td>1 chỉ khi cả hai bit đều 1</td><td><code>5 &amp; 3 = 0101 &amp; 0011 = 1</code></td></tr><tr><td><code>|</code></td><td>Bitwise OR</td><td>1 khi ít nhất một bit là 1</td><td><code>11 | 29 = 01011 | 11101 = 31</code></td></tr><tr><td><code>^</code></td><td>Bitwise XOR</td><td>1 khi hai bit khác nhau</td><td><code>5 ^ 3 = 0101 ^ 0011 = 6</code></td></tr><tr><td><code>~</code></td><td>Bitwise NOT</td><td>Đảo mọi bit (<code>~x = -x - 1</code> với bù 2)</td><td><code>~0 = -1</code></td></tr><tr><td><code>&lt;&lt;</code></td><td>Dịch trái</td><td>Dịch bit sang trái, thêm 0 bên phải (&times; 2<sup>k</sup>)</td><td><code>5 &lt;&lt; 3 = 40</code></td></tr><tr><td><code>&gt;&gt;</code></td><td>Dịch phải</td><td>Dịch bit sang phải (&divide; 2<sup>k</sup> với số &ge; 0)</td><td><code>32 &gt;&gt; 1 = 16</code></td></tr></tbody></table>",
        "code": "#include <stdio.h>\n\nint main(void) {\n    int n = 42;\n    printf(\"Chan/Le: %s\\n\", (n & 1) ? \"Le\" : \"Chan\");\n    printf(\"Luy thua cua 2? %s\\n\", (n > 0 && (n & (n - 1)) == 0) ? \"Co\" : \"Khong\");\n\n    // In bieu dien nhi phan 32-bit cua so khong dau x\n    unsigned int x = 42, mask = 1u << 31;\n    for (int i = 0; i < 32; i++) {\n        putchar((x & mask) ? '1' : '0');\n        x <<= 1;\n        if (i % 8 == 7) putchar(' ');\n    }\n    putchar('\\n');\n    return 0;\n}",
        "codeCaption": "Các mẹo bit kinh điển: kiểm tra chẵn/lẻ, lũy thừa của 2 và in nhị phân 32-bit"
      },
      {
        "heading": "16.5. Các mẫu bài thi kinh điển về Phép toán Bit",
        "content": "<p>Trong đề thi HTMT &amp; NNLT Bách Khoa, phép toán bit thường kết hợp với mã ASCII và ép kiểu <code>int</code> (integer promotion):</p><ul><li><strong>Đếm số bit 1 trong một ký tự/số nguyên:</strong> dịch mặt nạ <code>b = 1</code> sang trái (<code>b &lt;&lt;= 1</code>) đến khi <code>b == 0</code>, kiểm tra <code>if (a &amp; b) s++;</code>. Ví dụ ký tự <code>'A'</code> = <code>65 = 01000001<sub>2</sub></code> có 2 bit 1; <code>'C'</code> = <code>67 = 01000011<sub>2</sub></code> có 3 bit 1; <code>'0'</code> = <code>48 = 00110000<sub>2</sub></code> có 2 bit 1.</li><li><strong>Mở rộng kiểu số nguyên (Integer Promotion):</strong> với <code>unsigned char i = 0x80;</code> (128), biểu thức <code>i &lt;&lt; 1</code> nâng <code>i</code> lên kiểu <code>int</code> trước khi dịch nên kết quả là <strong><code>256</code></strong> (chứ KHÔNG bị tràn về 0 như 8-bit!).</li><li><strong>Phân biệt <code>b = a &lt;&lt; 2;</code> và <code>b = a &lt;&lt;= 2;</code>:</strong> lệnh đầu giữ nguyên <code>a</code>, lệnh sau gán luôn kết quả dịch vào cả <code>a</code> lẫn <code>b</code>!</li></ul>",
        "code": "// Ham dem so bit 1 (xuat hien trong de 1133 va de HTMT-2)\nint countSetBits(unsigned char a) {\n    int count = 0;\n    for (unsigned char b = 1; b != 0; b <<= 1)\n        if (a & b) count++;\n    return count;\n}\n// countSetBits('A') == 2, countSetBits('C') == 3, countSetBits('0') == 2",
        "codeCaption": "Thuật toán dịch bitmask đếm số bit 1 xuất hiện thường xuyên trong đề thi"
      },
      {
        "heading": "16.6. Lập trình đa tập tin (Multi-File Programming)",
        "content": "<p>Các dự án C thực tế được chia thành nhiều tập tin nguồn <code>.c</code> và tập tin tiêu đề <code>.h</code>:</p><ul><li><strong>Tập tin tiêu đề (<code>.h</code>):</strong> chứa nguyên mẫu hàm (prototype), định nghĩa <code>struct</code>/<code>typedef</code>/<code>enum</code> và khai báo <code>extern</code> cho biến toàn cục dùng chung.</li><li><strong>Include Guard (<code>#ifndef / #define / #endif</code>):</strong> ngăn lỗi định nghĩa trùng khi một file <code>.h</code> bị <code>#include</code> nhiều lần gián tiếp.</li><li><strong>Biên dịch &amp; liên kết cùng lúc:</strong> <code>gcc main.c file1.c file2.c -o program</code>.</li></ul>",
        "code": "// math_utils.h\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\nextern int globalCounter;   // Khai bao tham chieu bien dinh nghia o file .c khac\nint add(int a, int b);\n#endif\n\n// Bien dich: gcc main.c math_utils.c -o app",
        "codeCaption": "Cấu trúc tập tin header chuẩn với Include Guard và từ khóa extern"
      }
    ],
    "pitfalls": [
      "Nhầm toán tử bitwise (&, |) với logic (&&, ||): 11 && 29 cho kết quả 1 (đúng), còn 11 | 29 cho kết quả 31 (OR từng bit)!",
      "Quên nâng kiểu (integer promotion) khi dịch bit biến char: unsigned char i = 0x80; printf(\"%d\", i << 1); in ra 256 chứ KHÔNG phải 0.",
      "Nhầm b = a << 2 (a giữ nguyên 10, b = 40) với b = a <<= 2 (cả a và b đều trở thành 40 — bẫy câu 10 đề 2018 vs câu 25 đề EE2009!).",
      "Viết scanf(\"%c%c%c\", &a, &b, &c) khi nhập \"a b c\" -> b nhận ký tự khoảng trắng ' ' chứ không phải 'b'! Phải thêm dấu cách: \" %c %c %c\".",
      "Dịch bit với số lần dịch âm (32 << -1) hoặc lớn hơn độ rộng kiểu dữ liệu là hành vi không xác định (Undefined Behavior) trong chuẩn C."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm đếm số lượng bit 1 trong biểu diễn nhị phân của một số nguyên không dấu 32-bit bằng cách dùng mẹo Brian Kernighan: n = n & (n - 1).",
        "hint": "Mỗi lần thực hiện n &= (n - 1) sẽ xóa đúng bit 1 thấp nhất của n; đếm số vòng lặp đến khi n == 0.",
        "solutionCode": "#include <stdio.h>\n\nint popcount(unsigned int n) {\n    int count = 0;\n    while (n) {\n        n &= (n - 1);\n        count++;\n    }\n    return count;\n}\n\nint main(void) {\n    printf(\"So bit 1 cua 42: %d\\n\", popcount(42)); // 42 = 101010 -> 3\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm hoán đổi hai số nguyên a và b chỉ bằng toán tử XOR (^) mà không dùng biến tạm.",
        "hint": "Thực hiện tuần tự *a ^= *b; *b ^= *a; *a ^= *b; — nhớ kiểm tra if (a == b) return; để tránh tự XOR về 0 khi hai con trỏ trỏ cùng 1 biến!",
        "solutionCode": "#include <stdio.h>\n\nvoid xorSwap(int *a, int *b) {\n    if (a == b) return;\n    *a ^= *b;\n    *b ^= *a;\n    *a ^= *b;\n}\n\nint main(void) {\n    int x = 15, y = 27;\n    xorSwap(&x, &y);\n    printf(\"x=%d, y=%d\\n\", x, y); // 27, 15\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm nextID() sử dụng biến cục bộ static để mỗi lần gọi sẽ tự động cấp phát một mã số tuần tự duy nhất 1, 2, 3, ... và định nghĩa enum Day in tên thứ trong tuần bằng switch.",
        "hint": "Khai báo static int id = 0; return ++id; bên trong nextID().",
        "solutionCode": "#include <stdio.h>\n\ntypedef enum { MON = 2, TUE, WED, THU, FRI, SAT, SUN } Day;\n\nint nextID(void) {\n    static int id = 0;\n    return ++id;\n}\n\nconst char *dayName(Day d) {\n    switch (d) {\n        case MON: return \"Thu Hai\";\n        case TUE: return \"Thu Ba\";\n        case WED: return \"Thu Tu\";\n        default:  return \"Ngay khac\";\n    }\n}\n\nint main(void) {\n    printf(\"IDs: %d %d %d | %s\\n\", nextID(), nextID(), nextID(), dayName(WED));\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch17",
    "number": "Chương 17",
    "group": "Nâng cao & Giải thuật",
    "title": "Giải thuật Tìm kiếm & Độ phức tạp Big-O",
    "subtitle": "Tìm kiếm tuần tự, tìm kiếm nhị phân (vòng lặp & đệ quy) và phân tích độ phức tạp thời gian",
    "summary": "Chương 17 xây dựng nền tảng phân tích hiệu năng thuật toán bằng ký hiệu tiệm cận Big-O (định nghĩa toán học, quy tắc rút gọn, đếm lệnh vòng lặp và giải hệ thức truy hồi đệ quy) rồi áp dụng trực tiếp để thiết kế và đánh giá hai giải thuật tìm kiếm nền tảng: Tìm kiếm tuần tự O(n) và Tìm kiếm nhị phân O(log n).",
    "objectives": [
      "Cài đặt Tìm kiếm tuần tự (Linear Search) và phân tích trường hợp tốt nhất, xấu nhất, trung bình.",
      "Hiểu định nghĩa hình thức của Big-O (f(n) <= c*g(n) với n >= n0), phân biệt O, Omega và Theta.",
      "Thành thạo quy trình 4 bước xác định Big-O cho các cấu trúc vòng lặp (tuần tự, lồng nhau, chia đôi, bước nhảy căn bậc hai) và hàm đệ quy.",
      "Cài đặt Tìm kiếm nhị phân (Binary Search) bằng cả vòng lặp (chuẩn & cửa sổ [l, r]) lẫn đệ quy, tránh tràn số khi tính mid.",
      "Chứng minh và so sánh vượt trội của O(log n) so với O(n) trên tập dữ liệu lớn."
    ],
    "sections": [
      {
        "heading": "17.1. Bài toán tìm kiếm & Tìm kiếm tuần tự (Linear Search)",
        "content": "<p>Cho mảng <code>a</code> gồm <code>n</code> phần tử và giá trị khóa <code>key</code>, cần xác định chỉ số xuất hiện của <code>key</code> (hoặc trả về <code>-1</code> nếu không tồn tại).</p><ul><li><strong>Tìm kiếm tuần tự (Linear Search):</strong> duyệt từ <code>i = 0</code> đến <code>n - 1</code>, so sánh <code>a[i] == key</code>, dừng ngay khi khớp.</li><li><strong>Ưu điểm:</strong> chạy đúng trên <strong>mọi mảng</strong> (không yêu cầu mảng đã sắp xếp).</li><li><strong>Phân tích số phép so sánh:</strong><ul><li><em>Tốt nhất (Best case):</em> <code>key</code> nằm ngay ở <code>a[0]</code> &rarr; <strong>1</strong> phép so sánh &rarr; <strong>O(1)</strong>.</li><li><em>Xấu nhất (Worst case):</em> <code>key</code> ở <code>a[n-1]</code> hoặc không tồn tại &rarr; <strong>n</strong> phép so sánh &rarr; <strong>O(n)</strong>.</li><li><em>Trung bình (Average case):</em> các vị trí đồng xác suất &rarr; <code>(1 + 2 + ... + n) / n = (n + 1) / 2</code> &rarr; <strong>O(n)</strong>.</li></ul></li></ul>",
        "code": "int linearSearch(const int a[], int n, int key) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == key) return i;\n    return -1;\n}",
        "codeCaption": "Tìm kiếm tuần tự O(n) áp dụng cho mọi mảng"
      },
      {
        "heading": "17.2. Định nghĩa Big-O & Phương pháp 4 bước tính độ phức tạp",
        "content": "<p><strong>Định nghĩa hình thức:</strong> Hàm <code>f(n) = O(g(n))</code> nếu tồn tại các hằng số <code>c &gt; 0</code> và <code>n<sub>0</sub></code> sao cho <code>f(n) &le; c &middot; g(n)</code> với mọi <code>n &ge; n<sub>0</sub></code>.</p><ul><li><strong>O(g):</strong> cận trên (tăng không nhanh hơn <code>g</code>); <strong>&Omega;(g):</strong> cận dưới; <strong>&Theta;(g):</strong> cận chặt (vừa là O vừa là &Omega;).</li><li><em>Ví dụ chứng minh:</em> <code>3n<sup>2</sup> + 5n + 7 = O(n<sup>2</sup>)</code> vì chọn <code>c = 4</code> ta cần <code>n<sup>2</sup> - 5n - 7 &ge; 0</code>, đúng với mọi <code>n &ge; 7</code> (vậy <code>c = 4, n<sub>0</sub> = 7</code>).</li><li><strong>4 bước xác định Big-O:</strong> (1) Chọn phép toán cơ bản (như phép so sánh); (2) Đếm số lần thực thi theo <code>n</code>; (3) Kết hợp khối lệnh (tuần tự thì <strong>cộng</strong> <code>O(max(f,g))</code>, lồng nhau thì <strong>nhân</strong> <code>O(f &middot; g)</code>); (4) Bỏ hệ số hằng và các số hạng bậc thấp hơn (cơ số log không ảnh hưởng: <code>log<sub>2</sub>n</code> hay <code>log<sub>3</sub>n</code> đều là <code>O(log n)</code>).</li></ul><p><strong>Thứ tự tốc độ tăng trưởng (từ nhanh đến chậm):</strong> <code>O(1) &lt; O(log n) &lt; O(&radic;n) &lt; O(n) &lt; O(n log n) &lt; O(n<sup>2</sup>) &lt; O(n<sup>3</sup>) &lt; O(2<sup>n</sup>) &lt; O(n!)</code>.</p>",
        "code": "// Dem tung dong lenh:\nint sumPairs(int a[], int n) {\n    int s = 0;                      // 1 lan\n    for (int i = 0; i < n; i++)     // n + 1 lan kiem tra\n        for (int j = 0; j < n; j++) // n * (n + 1) lan\n            s += a[i] * a[j];       // n^2 lan (phep toan co ban)\n    return s;                       // 1 lan\n}\n// T(n) = 2n^2 + 2n + 3  =>  O(n^2)",
        "codeCaption": "Phân tích từng dòng lệnh để suy ra độ phức tạp O(n²)"
      },
      {
        "heading": "17.3. Các mẫu vòng lặp & Hàm đệ quy thường gặp trong đề thi",
        "content": "<p>Nắm vững bảng mẫu sau giúp nhìn mã nguồn ra ngay Big-O mà không bị mắc bẫy vòng lặp lồng nhau:</p><table><thead><tr><th>Đoạn mã / Hệ thức truy hồi</th><th>Số lần chạy thân</th><th>Độ phức tạp</th></tr></thead><tbody><tr><td><code>for (i = 0; i &lt; n; i += 2)</code></td><td><code>n / 2</code></td><td><strong>O(n)</strong></td></tr><tr><td><code>for (i = 1; i &lt;= n; i *= 3)</code></td><td><code>log<sub>3</sub> n</code></td><td><strong>O(log n)</strong></td></tr><tr><td><code>for (i = 1; i * i &lt;= n; i++)</code></td><td><code>&radic;n</code></td><td><strong>O(&radic;n)</strong></td></tr><tr><td><code>for (i = 0; i &lt; n; i++) for (j = 0; j &lt; 100; j++)</code></td><td><code>100n</code> (cận trong là hằng!)</td><td><strong>O(n)</strong></td></tr><tr><td><code>for (i = 0; i &lt; n; i++) for (j = i; j &lt; n; j++)</code></td><td><code>n(n+1)/2</code></td><td><strong>O(n<sup>2</sup>)</strong></td></tr><tr><td><code>for (i = 0; i &lt; n; i++) for (j = 1; j &lt; n; j *= 2)</code></td><td><code>n log<sub>2</sub> n</code></td><td><strong>O(n log n)</strong></td></tr><tr><td><code>for (i = n; i &gt; 0; i /= 2) for (j = 0; j &lt; i; j++)</code></td><td><code>n + n/2 + n/4 + ... &lt; 2n</code></td><td><strong>O(n)</strong> (Bẫy!)</td></tr><tr><td><code>T(n) = T(n-1) + c</code> (Giai thừa)</td><td><code>n</code> lời gọi</td><td><strong>O(n)</strong></td></tr><tr><td><code>T(n) = T(n/2) + c</code> (Binary Search đệ quy)</td><td><code>log<sub>2</sub> n</code> lời gọi</td><td><strong>O(log n)</strong></td></tr><tr><td><code>T(n) = 2T(n/2) + cn</code> (Merge Sort)</td><td><code>n log<sub>2</sub> n</code></td><td><strong>O(n log n)</strong></td></tr><tr><td><code>T(n) = T(n-1) + T(n-2) + c</code> (Fibonacci ngây thơ)</td><td>&asymp; <code>2<sup>n</sup></code> lời gọi</td><td><strong>O(2<sup>n</sup>)</strong></td></tr></tbody></table>",
        "code": "// Mau bay kinh dien: 2 vong lap long nhau nhung chi la O(n)!\nint count = 0;\nfor (int i = n; i > 0; i /= 2)\n    for (int j = 0; j < i; j++)\n        count++; // Tong so lan = n + n/2 + n/4 + ... < 2n => O(n)",
        "codeCaption": "Hai vòng lặp lồng nhau không phải lúc nào cũng là O(n²)"
      },
      {
        "heading": "17.4. Tìm kiếm nhị phân (Binary Search) — Vòng lặp & Cửa sổ [l, r]",
        "content": "<p><strong>Điều kiện tiên quyết:</strong> Mảng <strong>BẮT BUỘC phải đã được sắp xếp</strong> (tăng dần hoặc giảm dần).</p><ul><li><strong>Ý tưởng chia đôi:</strong> so sánh <code>key</code> với phần tử chính giữa <code>a[mid]</code>. Nếu bằng thì dừng; nếu <code>key &lt; a[mid]</code> bỏ toàn bộ nửa phải; ngược lại bỏ toàn bộ nửa trái.</li><li><strong>Tránh tràn số nguyên (Integer Overflow):</strong> viết <code>int mid = lo + (hi - lo) / 2;</code> thay vì <code>(lo + hi) / 2</code> khi <code>lo + hi</code> có thể vượt <code>INT_MAX</code>.</li><li><strong>Phiên bản cửa sổ thu hẹp <code>while (l != r)</code> trong slide:</strong> giữ bất biến <code>key</code> (nếu có) luôn nằm trong <code>[l, r]</code>. Nếu <code>key &lt;= x[mid]</code> thì <code>r = mid;</code> ngược lại <code>l = mid + 1;</code>. Khi vòng lặp dừng (<code>l == r</code>), kiểm tra 1 lần duy nhất <code>x[l] == key</code>.</li></ul>",
        "code": "// Phien ban chuan (lo <= hi)\nint binarySearch(const int a[], int n, int key) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == key)     return mid;\n        else if (a[mid] < key) lo = mid + 1;\n        else                   hi = mid - 1;\n    }\n    return -1;\n}\n\n// Phien ban cua so [l, r] trong slide HCMUT (tim vi tri dau tien >= key)\nint bsearchWindow(const int x[], int size, int key) {\n    if (size <= 0) return -1;\n    int l = 0, r = size - 1;\n    while (l != r) {\n        int mid = l + (r - l) / 2;\n        if (key <= x[mid]) r = mid;\n        else               l = mid + 1;\n    }\n    return (x[l] == key) ? l : -1;\n}",
        "codeCaption": "Hai phiên bản vòng lặp của Tìm kiếm nhị phân"
      },
      {
        "heading": "17.5. Tìm kiếm nhị phân đệ quy & Phân tích O(log n)",
        "content": "<p>Mỗi bước lặp hoặc mỗi lời gọi đệ quy giảm một nửa kích thước không gian tìm kiếm: <code>n &rarr; n/2 &rarr; n/4 &rarr; ... &rarr; 1</code>.</p><ul><li>Dừng khi còn 1 phần tử: <code>n / 2<sup>k</sup> = 1 &rArr; k = log<sub>2</sub> n</code>.</li><li>Hệ thức truy hồi: <code>T(n) = T(n/2) + 1</code>, <code>T(1) = 1</code> &rArr; <code>T(n) = &lfloor;log<sub>2</sub> n&rfloor; + 1 = <strong>O(log n)</strong></code>.</li><li><strong>Sức mạnh thực tế:</strong> Với <code>1.000.000</code> phần tử đã sắp xếp, Tìm kiếm tuần tự tốn tới 1.000.000 phép so sánh, còn Tìm kiếm nhị phân chỉ tốn tối đa <strong>20 phép so sánh</strong> (<code>log<sub>2</sub> 10<sup>6</sup> &asymp; 19.93</code>)!</li></ul>",
        "code": "int bsearchRec(const int x[], int l, int r, int key) {\n    if (l > r) return -1; // Base case: cua so rong\n    int mid = l + (r - l) / 2;\n    if (key == x[mid]) return mid;\n    if (key < x[mid])  return bsearchRec(x, l, mid - 1, key);\n    else               return bsearchRec(x, mid + 1, r, key);\n}",
        "codeCaption": "Cài đặt Tìm kiếm nhị phân bằng đệ quy O(log n)"
      }
    ],
    "pitfalls": [
      "Áp dụng Binary Search lên mảng CHƯA SẮP XẾP -> trả về kết quả sai hoàn toàn dù code đúng!",
      "Viết sai điều kiện dừng vòng lặp chuẩn thành while (lo < hi) (bỏ sót trường hợp mảng còn đúng 1 phần tử lo == hi) hoặc cập nhật lo = mid thay vì mid + 1 gây lặp vô tận.",
      "Mắc bẫy độ phức tạp: thấy 2 vòng lặp lồng nhau liền kết luận O(n²), quên kiểm tra xem vòng trong có bị chặn bởi hằng số (j < 100 -> O(n)) hay tổng cấp số nhân giảm (n + n/2 + ... -> O(n)).",
      "Nhầm lẫn độ phức tạp trung bình của Linear Search: (n+1)/2 vẫn là O(n), KHÔNG phải O(n/2) vì Big-O luôn bỏ hệ số hằng."
    ],
    "exercises": [
      {
        "prompt": "Cho mảng đã sắp xếp có thể chứa phần tử trùng lặp, viết hàm tìm vị trí xuất hiện ĐẦU TIÊN (lower bound) và CUỐI CÙNG (upper bound) của target trong O(log n), từ đó đếm số lần xuất hiện của target.",
        "hint": "Khi gặp a[mid] == target, không return ngay mà lưu ans = mid rồi tiếp tục ép sang trái (hi = mid - 1) để tìm đầu tiên, hoặc ép sang phải (lo = mid + 1) để tìm cuối cùng.",
        "solutionCode": "#include <stdio.h>\n\nint firstOcc(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1, ans = -1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) { ans = mid; hi = mid - 1; }\n        else if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return ans;\n}\n\nint lastOcc(const int a[], int n, int target) {\n    int lo = 0, hi = n - 1, ans = -1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == target) { ans = mid; lo = mid + 1; }\n        else if (a[mid] < target) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return ans;\n}\n\nint main(void) {\n    int a[] = {1, 2, 2, 2, 5, 7};\n    int f = firstOcc(a, 6, 2), l = lastOcc(a, 6, 2);\n    printf(\"First=%d, Last=%d, Count=%d\\n\", f, l, (f == -1) ? 0 : (l - f + 1));\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm tìm vị trí cần chèn (insertion index / lower bound) của giá trị x vào mảng tăng dần a[] độ dài n sao cho mảng vẫn giữ thứ tự tăng dần, chạy trong O(log n).",
        "hint": "Duy trì khoảng [lo, hi] với lo = 0, hi = n. Nếu a[mid] < x thì lo = mid + 1, ngược lại hi = mid. Trả về lo.",
        "solutionCode": "#include <stdio.h>\n\nint lowerBound(const int a[], int n, int x) {\n    int lo = 0, hi = n;\n    while (lo < hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] < x) lo = mid + 1;\n        else            hi = mid;\n    }\n    return lo;\n}\n\nint main(void) {\n    int a[] = {2, 5, 8, 12, 20};\n    printf(\"Vi tri chen 10: %d\\n\", lowerBound(a, 5, 10)); // 3\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "ch18",
    "number": "Chương 18",
    "group": "Nâng cao & Giải thuật",
    "title": "Giải thuật Sắp xếp (Sorting Algorithms)",
    "subtitle": "Selection Sort, Bubble Sort (tối ưu cờ sớm), Insertion Sort và so sánh tổng quan độ phức tạp",
    "summary": "Sắp xếp tại chỗ (in-place) đưa mảng về thứ tự tăng hoặc giảm dần, làm tiền đề cho tìm kiếm nhị phân và xử lý dữ liệu hiệu quả. Chương này phân tích chi tiết cơ chế, truy vết từng lượt chạy (pass-by-pass), đếm chính xác số phép so sánh/hoán đổi của Selection Sort, Bubble Sort (kèm tối ưu early-exit), Insertion Sort và đặt chúng trong bảng so sánh toàn diện với Merge Sort và Quick Sort.",
    "objectives": [
      "Cài đặt thành thạo 3 thuật toán sắp xếp cơ bản tại chỗ: Selection Sort, Bubble Sort (có cờ tối ưu) và Insertion Sort.",
      "Truy vết chính xác trạng thái mảng sau từng lượt chạy (pass) của Selection Sort và Bubble Sort.",
      "Chứng minh công thức số phép so sánh C(n) = n(n - 1)/2 -> O(n²) và hiểu tác động của tốc độ tăng trưởng khi n lớn.",
      "Phân biệt tính ổn định (stability), số phép hoán đổi và trường hợp tốt nhất của từng thuật toán sắp xếp.",
      "Vận dụng sắp xếp cho các kiểu dữ liệu thực tế như mảng chuỗi (strcmp) và mảng struct (Student)."
    ],
    "sections": [
      {
        "heading": "18.1. Bài toán sắp xếp & Selection Sort (Sắp xếp chọn)",
        "content": "<p>Mục tiêu là sắp xếp tại chỗ (in-place, không dùng mảng phụ) để <code>a[0] &le; a[1] &le; ... &le; a[n-1]</code>.</p><ul><li><strong>Ý tưởng Selection Sort:</strong> ở lượt thứ <code>k</code> (<code>0 .. n-2</code>), tìm chỉ số <code>minIdx</code> của phần tử <strong>nhỏ nhất</strong> trong đoạn chưa sắp xếp <code>a[k .. n-1]</code> rồi hoán đổi nó về đúng vị trí <code>a[k]</code>.</li><li><strong>Truy vết mẫu <code>[3, 9, 6, 5, 8, 2, 1, 7]</code>:</strong><ul><li><code>k=0</code>: min = 1 (tại <code>[6]</code>) &rarr; đổi <code>[0]</code> &harr; <code>[6]</code> &rarr; <code>[<strong>1</strong>, 9, 6, 5, 8, 2, 3, 7]</code> (7 so sánh)</li><li><code>k=1</code>: min = 2 (tại <code>[5]</code>) &rarr; đổi <code>[1]</code> &harr; <code>[5]</code> &rarr; <code>[<strong>1, 2</strong>, 6, 5, 8, 9, 3, 7]</code> (6 so sánh)</li><li><code>k=2</code>: min = 3 (tại <code>[6]</code>) &rarr; đổi <code>[2]</code> &harr; <code>[6]</code> &rarr; <code>[<strong>1, 2, 3</strong>, 5, 8, 9, 6, 7]</code> (5 so sánh)</li></ul></li><li><strong>Đặc điểm:</strong> Luôn thực hiện đúng <code>n(n-1)/2</code> phép so sánh (<strong>&Theta;(n<sup>2</sup>)</strong> ở mọi trường hợp, kể cả khi đã sắp xếp), nhưng chỉ thực hiện tối đa <code>n - 1</code> phép hoán đổi (<strong>O(n) swaps</strong> — cực tốt khi thao tác ghi bộ nhớ đắt đỏ). <strong>Không ổn định (Not stable)</strong>.</li></ul>",
        "code": "void selectionSort(int a[], int n) {\n    for (int k = 0; k < n - 1; k++) {\n        int minIdx = k;\n        for (int j = k + 1; j < n; j++)\n            if (a[j] < a[minIdx]) minIdx = j;\n        if (minIdx != k) {\n            int tmp = a[k]; a[k] = a[minIdx]; a[minIdx] = tmp;\n        }\n    }\n}",
        "codeCaption": "Selection Sort — luôn Θ(n²) so sánh nhưng tối đa chỉ n-1 lần hoán đổi"
      },
      {
        "heading": "18.2. Bubble Sort (Sắp xếp nổi bọt) & Cờ thoát sớm",
        "content": "<p><strong>Ý tưởng Bubble Sort:</strong> liên tục so sánh từng cặp phần tử <strong>kề nhau</strong> <code>a[j]</code> và <code>a[j+1]</code>, nếu sai thứ tự thì hoán đổi.</p><ul><li>Sau mỗi lượt duyệt <code>i</code>, phần tử lớn nhất còn lại sẽ <strong>\"nổi bọt\"</strong> về đúng vị trí cuối đoạn chưa sắp xếp <code>n - 1 - i</code>.</li><li><strong>Truy vết <code>[71, 44, 34, 56, 87, 93, 23, 12]</code>:</strong> Sau pass 1: <code>[44, 34, 56, 71, 87, 23, 12, <strong>93</strong>]</code> (7 so sánh, 5 hoán đổi); sau pass 2: <code>87</code> về <code>[6]</code>; sau pass 7: mảng hoàn chỉnh (tổng 28 so sánh, 17 hoán đổi).</li><li><strong>Tối ưu bằng cờ <code>swapped</code>:</strong> nếu cả một lượt duyệt không xảy ra bất kỳ phép hoán đổi nào thì mảng đã có thứ tự &rarr; <code>break</code> ngay! Nhờ đó trường hợp tốt nhất (mảng đã sắp xếp) giảm từ <code>O(n<sup>2</sup>)</code> xuống <strong><code>O(n)</code></strong> (chỉ <code>n - 1</code> so sánh).</li><li><strong>Tính chất:</strong> <strong>Ổn định (Stable)</strong> vì chỉ hoán đổi khi <code>a[j] &gt; a[j+1]</code> (dấu lớn hơn nghiêm ngặt).</li></ul>",
        "code": "void bubbleSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break; // Da sap xep xong -> dung som O(n)\n    }\n}",
        "codeCaption": "Bubble Sort tối ưu với cờ swapped (Best case O(n), ổn định)"
      },
      {
        "heading": "18.3. Insertion Sort (Sắp xếp chèn)",
        "content": "<p>Hoạt động giống hệt cách người chơi bài xếp từng lá bài mới rút vào đúng vị trí trên tay:</p><ul><li>Coi đoạn <code>a[0..i-1]</code> đã có thứ tự. Lấy <code>key = a[i]</code>, dịch tất cả các phần tử lớn hơn <code>key</code> sang phải 1 ô (<code>a[j + 1] = a[j]</code>), rồi đặt <code>key</code> vào ô trống <code>a[j + 1]</code>.</li><li><strong>Hiệu năng:</strong> Worst/Avg là <code>O(n<sup>2</sup>)</code>, nhưng <strong>Best case là O(n)</strong> và đặc biệt nhanh trên <strong>dữ liệu gần như đã sắp xếp</strong> (nearly-sorted) vì vòng <code>while</code> bên trong hầu như không chạy.</li><li><strong>Tính chất:</strong> Tại chỗ O(1) bộ nhớ phụ, <strong>Ổn định (Stable)</strong>.</li></ul>",
        "code": "void insertionSort(int a[], int n) {\n    for (int i = 1; i < n; i++) {\n        int key = a[i];\n        int j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j]; // Dich phai\n            j--;\n        }\n        a[j + 1] = key;      // Chen key vao dung vi tri\n    }\n}",
        "codeCaption": "Insertion Sort — cực hiệu quả trên mảng nhỏ hoặc gần như đã sắp xếp"
      },
      {
        "heading": "18.4. Chứng minh O(n²) & Tốc độ tăng trưởng thực tế",
        "content": "<p>Ở cả Selection Sort và Bubble Sort (trường hợp xấu nhất), lượt 1 thực hiện <code>n - 1</code> so sánh, lượt 2 thực hiện <code>n - 2</code>, ..., lượt cuối <code>1</code> so sánh:</p><p><code>C(n) = (n - 1) + (n - 2) + ... + 2 + 1 = n(n - 1) / 2 = 0.5n<sup>2</sup> - 0.5n &rArr; <strong>O(n<sup>2</sup>)</strong></code>.</p><p>Khi tăng kích thước <code>n</code> lên 10 lần, thuật toán <code>O(n<sup>2</sup>)</code> tốn công gấp <strong>100 lần</strong>! Xét CPU chạy 10<sup>8</sup> phép toán/giây với <code>n = 1.000.000</code>:</p><table><thead><tr><th>Độ phức tạp</th><th>Thuật toán tiêu biểu</th><th>Số phép toán (n = 10<sup>6</sup>)</th><th>Thời gian ước tính</th></tr></thead><tbody><tr><td><code>O(log n)</code></td><td>Binary Search</td><td>&asymp; 20</td><td>0.2 &micro;s</td></tr><tr><td><code>O(n)</code></td><td>Linear Search</td><td>10<sup>6</sup></td><td>10 ms</td></tr><tr><td><code>O(n log n)</code></td><td>Merge Sort / Quick Sort</td><td>&asymp; 2 &times; 10<sup>7</sup></td><td><strong>0.2 giây</strong></td></tr><tr><td><code>O(n<sup>2</sup>)</code></td><td>Selection / Bubble / Insertion</td><td>10<sup>12</sup></td><td><strong>&asymp; 2.8 giờ!</strong></td></tr></tbody></table>",
        "code": "// Minh hoa sap xep mang chuoi theo thu tu tu dien bang Bubble Sort + strcmp\nvoid sortStrings(char arr[][50], int n) {\n    char tmp[50];\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (strcmp(arr[j], arr[j + 1]) > 0) {\n                strcpy(tmp, arr[j]);\n                strcpy(arr[j], arr[j + 1]);\n                strcpy(arr[j + 1], tmp);\n            }\n        }\n    }\n}",
        "codeCaption": "Áp dụng Bubble Sort để sắp xếp mảng chuỗi với strcmp và strcpy"
      },
      {
        "heading": "18.5. Bảng so sánh toàn diện 5 giải thuật sắp xếp",
        "content": "<p>Tổng hợp kiến thức trọng tâm để trả lời nhanh mọi câu hỏi lý thuyết so sánh giải thuật sắp xếp:</p><table><thead><tr><th>Thuật toán</th><th>Best</th><th>Average</th><th>Worst</th><th>Ổn định (Stable)?</th><th>Đặc điểm nổi bật</th></tr></thead><tbody><tr><td><strong>Selection Sort</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td><strong>Không</strong></td><td>Ít phép hoán đổi nhất: luôn O(n) swaps.</td></tr><tr><td><strong>Bubble Sort (+ flag)</strong></td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td><strong>Có</strong></td><td>Dễ cài đặt; dừng sớm khi mảng đã có thứ tự.</td></tr><tr><td><strong>Insertion Sort</strong></td><td><strong>O(n)</strong></td><td>O(n<sup>2</sup>)</td><td>O(n<sup>2</sup>)</td><td><strong>Có</strong></td><td>Rất nhanh khi mảng gần như đã sắp xếp hoặc n nhỏ.</td></tr><tr><td><strong>Merge Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td><strong>Có</strong></td><td>Đảm bảo O(n log n) mọi trường hợp, tốn O(n) bộ nhớ phụ.</td></tr><tr><td><strong>Quick Sort</strong></td><td>O(n log n)</td><td>O(n log n)</td><td>O(n<sup>2</sup>)</td><td><strong>Không</strong></td><td>Thường nhanh nhất thực tế (in-place, cache-friendly).</td></tr></tbody></table>",
        "code": "// Nhan xet de thi (Cau 39-40 de HTMT-2):\n// Mot vong lap duy nhat: for (i = 1; i < 9; i++) if (ar[i-1] > ar[i]) swap(ar, i-1, i);\n// -> Day chinh la 1 luot (pass 1) cua Bubble Sort, dua phan tu lon nhat (9) ve cuoi mang!",
        "codeCaption": "Nhận diện nhanh 1 lượt Bubble Sort thường gặp trong đề thi trắc nghiệm"
      }
    ],
    "pitfalls": [
      "Truy cập tràn mảng trong Bubble Sort: viết j < n - i thay vì j < n - 1 - i khiến biểu thức a[j + 1] đọc vượt giới hạn mảng a[n]!",
      "Đánh mất tính ổn định (Stability) của Bubble Sort / Insertion Sort khi dùng dấu >= thay vì > (a[j] >= a[j+1] sẽ hoán đổi cả các phần tử bằng nhau).",
      "Nhầm lẫn độ phức tạp trường hợp tốt nhất: Selection Sort LUÔN là O(n²) kể cả khi mảng đã sắp xếp; chỉ Bubble Sort (có cờ swapped) và Insertion Sort mới đạt Best case O(n).",
      "Cho rằng Selection Sort là ổn định: thực tế việc hoán đổi tầm xa a[k] với a[minIdx] có thể làm đảo thứ tự tương đối của các phần tử có khóa bằng nhau."
    ],
    "exercises": [
      {
        "prompt": "Viết hàm sắp xếp mảng sinh viên struct Student { char name[30]; int roll; float cpi; } theo điểm cpi GIẢM DẦN bằng Bubble Sort tối ưu.",
        "hint": "Đổi điều kiện so sánh thành list[j].cpi < list[j + 1].cpi để giá trị nhỏ hơn nổi về cuối; hoán đổi trực tiếp hai biến struct bằng phép gán =.",
        "solutionCode": "#include <stdio.h>\n\ntypedef struct { char name[30]; int roll; float cpi; } Student;\n\nvoid sortByCpiDesc(Student list[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (list[j].cpi < list[j + 1].cpi) {\n                Student tmp = list[j];\n                list[j] = list[j + 1];\n                list[j + 1] = tmp;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n}\n\nint main(void) {\n    Student cls[3] = {{\"An\", 1, 8.9f}, {\"Binh\", 2, 9.4f}, {\"Chi\", 3, 8.2f}};\n    sortByCpiDesc(cls, 3);\n    for (int i = 0; i < 3; i++)\n        printf(\"%s (%.2f)\\n\", cls[i].name, cls[i].cpi);\n    return 0;\n}"
      },
      {
        "prompt": "Viết hàm Bubble Sort vừa sắp xếp tăng dần vừa đếm và trả về tổng số lần hoán đổi (chính là số cặp nghịch thế của mảng ban đầu).",
        "hint": "Tăng biến swaps++ mỗi khi thực hiện hoán đổi hai phần tử kề nhau a[j] > a[j + 1].",
        "solutionCode": "#include <stdio.h>\n\nint bubbleSortCountSwaps(int a[], int n) {\n    int swaps = 0;\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n                swaps++;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n    return swaps;\n}\n\nint main(void) {\n    int a[] = {71, 44, 34, 56, 87, 93, 23, 12};\n    printf(\"Total swaps = %d\\n\", bubbleSortCountSwaps(a, 8)); // 17\n    return 0;\n}"
      }
    ]
  },
  {
    "id": "htmt01",
    "number": "Chuyên đề HTMT 01",
    "group": "Hệ thống máy tính",
    "title": "Biểu diễn Dữ liệu & Mạch Logic số CMOS",
    "subtitle": "Hệ đếm, Số bù 2, Mở rộng dấu SEXT, Chuẩn IEEE 754 32-bit, Bảng mã ASCII, Cổng CMOS và Bộ nhớ",
    "summary": "Chuyên đề tổng hợp toàn bộ kiến thức phần cứng tầng dưới xuất hiện dày đặc trong các đề thi Hệ thống Máy tính & Ngôn ngữ Lập trình ĐH Bách Khoa TP.HCM: chuyển đổi hệ đếm (kể cả phần thập phân), biểu diễn số nguyên có dấu bù 2, quy tắc mở rộng dấu SEXT, chuyển đổi dấu chấm động chuẩn IEEE 754 32-bit, các mốc mã ASCII bắt buộc thuộc, nhận diện cổng logic từ mạch transistor CMOS và các khối mạch số (MUX, Decoder, Thanh ghi/Bộ nhớ).",
    "objectives": [
      "Chuyển đổi thành thạo giữa hệ Thập phân (nguyên & thập phân), Nhị phân và Thập lục phân (Hex).",
      "Biểu diễn số nguyên không dấu, số có dấu Bù 2, xác định chính xác miền giá trị n-bit và nhận biết hiện tượng tràn số (overflow).",
      "Thực hiện chính xác phép mở rộng dấu (SEXT) và phân biệt với mở rộng 0 (ZEXT).",
      "Mã hóa và giải mã thành thạo số thực dấu chấm động 32-bit theo chuẩn IEEE 754 (kiểu float trong C).",
      "Thuộc các mốc mã ASCII quan trọng và nhận diện nhanh cổng logic CMOS (NOT, NAND, NOR, AND, OR), số transistor cùng các khối MUX, Decoder, bộ nhớ."
    ],
    "sections": [
      {
        "heading": "1. Chuyển đổi hệ đếm: Nhị phân, Thập lục phân (Hex) & Phần thập phân",
        "content": "<p>Máy tính biểu diễn mọi thông tin bằng các bit <code>0</code> và <code>1</code>. Hệ thập lục phân (Hex, cơ số 16: <code>0–9, A–F</code>) được dùng để viết gọn dãy nhị phân theo quy tắc <strong>4 bit = 1 chữ số Hex</strong>.</p><ul><li><strong>Thập phân &rarr; Nhị phân (phần nguyên):</strong> chia liên tiếp cho 2, lấy số dư từ dưới lên.</li><li><strong>Thập phân &rarr; Nhị phân (phần lẻ thập phân):</strong> <strong>nhân liên tiếp cho 2</strong>, lấy phần nguyên (0 hoặc 1) từ trên xuống! Ví dụ đề thi 1133 (Câu 1): đổi <code>5.375</code> sang nhị phân:<ul><li>Phần nguyên: <code>5<sub>10</sub> = 101<sub>2</sub></code>.</li><li>Phần lẻ: <code>0.375 &times; 2 = <strong>0</strong>.75</code>; <code>0.75 &times; 2 = <strong>1</strong>.5</code>; <code>0.5 &times; 2 = <strong>1</strong>.0</code> &rArr; <code>.011<sub>2</sub></code>.</li><li>Kết quả: <code>5.375<sub>10</sub> = <strong>101.011<sub>2</sub></strong></code>.</li></ul></li><li><strong>Nhị phân &harr; Hex:</strong> gom từng nhóm 4 bit từ phải sang trái. Ví dụ <code>1110 1000<sub>2</sub> = 0xE8</code>.</li></ul>",
        "code": "// Bang doi nhanh 4-bit <-> Hex\n// 0000=0  0001=1  0010=2  0011=3  0100=4  0101=5  0110=6  0111=7\n// 1000=8  1001=9  1010=A  1011=B  1100=C  1101=D  1110=E  1111=F\n// Vi du: 0x40E80000 = 0100 0000 1110 1000 0000 0000 0000 0000",
        "codeCaption": "Bảng quy đổi nhanh 4-bit nhị phân sang chữ số Thập lục phân (Hex)"
      },
      {
        "heading": "2. Số nguyên không dấu, Bù 2 (2's Complement) & Miền giá trị",
        "content": "<p>Với <code>n</code> bit, cách diễn giải phụ thuộc vào việc số đó có dấu hay không dấu:</p><table><thead><tr><th>Biểu diễn (n bit)</th><th>Miền giá trị</th><th>Với n = 5 bit</th><th>Với n = 8 bit (<code>char</code>)</th><th>Với n = 16 bit (LC-3)</th></tr></thead><tbody><tr><td>Không dấu (Unsigned)</td><td><code>0</code> đến <code>2<sup>n</sup> - 1</code></td><td><code>0 .. 31</code></td><td><code>0 .. 255</code></td><td><code>0 .. 65535</code></td></tr><tr><td>Có dấu Bù 2 (2's Comp)</td><td><code>-2<sup>n-1</sup></code> đến <code>2<sup>n-1</sup> - 1</code></td><td><code>-16 .. +15</code></td><td><code>-128 .. +127</code></td><td><code>-32768 .. +32767</code></td></tr></tbody></table><ul><li><strong>Cách tìm biểu diễn Bù 2 của số âm <code>-X</code>:</strong> (1) Viết nhị phân <code>n</code> bit của <code>+X</code>; (2) Đảo tất cả các bit (bù 1); (3) Cộng thêm <code>1</code>.</li><li><strong>Ví dụ từ đề thi thật:</strong><ul><li>Số <code>-9</code> dùng 8 bit: <code>+9 = 00001001</code> &rarr; đảo bit <code>11110110</code> &rarr; +1 = <strong><code>11110111</code></strong> (đề 2018 câu 33).</li><li>Số <code>-64</code> dùng 8 bit: <code>+64 = 01000000</code> &rarr; đảo bit <code>10111111</code> &rarr; +1 = <strong><code>11000000</code></strong> (đề EE2009 câu 10).</li><li>Số <code>+16</code> dùng 5 bit bù 2: miền 5 bit chỉ tới <code>+15</code> (<code>01111</code>), còn <code>10000</code> là <code>-16</code> &rArr; <strong>KHÔNG biểu diễn được!</strong> (bẫy câu 6 đề HTMT-2!).</li><li>Trong C: <code>char ch = 200;</code> tràn miền <code>[-128, 127]</code> &rarr; <code>200 - 256 = <strong>-56</strong></code> (đề EE2009 câu 11); <code>unsigned char c = -1;</code> &rarr; <code><strong>255</strong></code> (đề HTMT-2 câu 23).</li></ul></li></ul>",
        "code": "// Quy tac tinh nhanh gia tri bu 2 (n bit):\n// Gia tri = -b_{n-1} * 2^{n-1} + b_{n-2}*2^{n-2} + ... + b_0 * 2^0\n// Vi du 8-bit: 11000000 = -128 + 64 = -64\n// Vi du 5-bit: 10000    = -16 (khong phai +16!)",
        "codeCaption": "Công thức trọng số bit dấu để đọc nhanh giá trị số Bù 2"
      },
      {
        "heading": "3. Mở rộng dấu SEXT (Sign Extension) & ZEXT",
        "content": "<p>Khi cần mở rộng một số bù 2 từ <code>m</code> bit lên <code>n</code> bit (ví dụ trong LC-3 mở rộng <code>imm5</code>, <code>offset6</code>, <code>PCoffset9</code> lên 16 bit) mà <strong>không làm thay đổi giá trị</strong>, ta dùng khối <strong>SEXT (Sign Extension)</strong>:</p><ul><li><strong>Quy tắc SEXT:</strong> sao chép <strong>bit dấu ngoài cùng bên trái (MSB)</strong> điền đầy vào tất cả các bit mới mở rộng về phía bên trái.</li><li>Nếu đầu vào bắt đầu bằng <code>0</code> (số dương) &rarr; thêm toàn <code>0</code> bên trái. Ví dụ 9 bit <code><strong>0</strong>00000111</code> &rarr; 16 bit: <code><strong>0000000</strong>000000111</code> (đề HTMT-2 câu 3).</li><li>Nếu đầu vào bắt đầu bằng <code>1</code> (số âm) &rarr; thêm toàn <code>1</code> bên trái. Ví dụ 9 bit <code><strong>1</strong>10010011</code> &rarr; 16 bit: <code><strong>1111111</strong>110010011</code> (đề EE2009 câu 3).</li><li><strong>Phân biệt với ZEXT (Zero Extension):</strong> luôn điền toàn bit <code>0</code> bên trái, dùng cho số không dấu (như <code>trapvect8</code> trong lệnh <code>TRAP</code> của LC-3).</li></ul>",
        "code": "// Vi du SEXT tu 5-bit sang 16-bit (trong lenh ADD R2, R2, #-1):\n// imm5 = -1 = 11111 (5 bit)\n// SEXT(11111) = 1111 1111 1111 1111 = xFFFF = -1 (16 bit)\n// ZEXT(x25)   = 0000 0000 0010 0101 = x0025 (dia chi vector TRAP HALT)",
        "codeCaption": "So sánh mở rộng dấu SEXT (số bù 2) và mở rộng 0 ZEXT (số không dấu)"
      },
      {
        "heading": "4. Số thực dấu chấm động chuẩn IEEE 754 (32-bit / kiểu float)",
        "content": "<p>Chuẩn <strong>IEEE 754 Single Precision (32 bit)</strong> tương ứng chính xác với kiểu <strong><code>float</code></strong> trong ngôn ngữ C (<code>double</code> là 64 bit), chia thành 3 trường:</p><table><thead><tr><th>Trường</th><th>Bit</th><th>Độ rộng</th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><strong>S</strong> (Sign)</td><td>Bit 31</td><td><strong>1 bit</strong></td><td><code>0</code>: số dương, <code>1</code>: số âm</td></tr><tr><td><strong>E</strong> (Exponent)</td><td>Bit 30..23</td><td><strong>8 bit</strong></td><td>Số mũ lệch (biased exponent): <code>E = e + 127</code></td></tr><tr><td><strong>M</strong> (Mantissa / Fraction)</td><td>Bit 22..0</td><td><strong>23 bit</strong></td><td>Phần lẻ sau dấu phẩy của dạng chuẩn hóa <code>1.M</code></td></tr></tbody></table><p><strong>Công thức giải mã (số chuẩn hóa, <code>1 &le; E &le; 254</code>):</strong> <code>V = (-1)<sup>S</sup> &times; (1.M)<sub>2</sub> &times; 2<sup>E - 127</sup></code>.</p><ul><li><strong>Ví dụ 1 — Mã hóa <code>7.25</code> (đề HTMT-2 câu 2):</strong> <code>7.25 = 111.01<sub>2</sub> = 1.1101<sub>2</sub> &times; 2<sup>2</sup></code> &rArr; <code>S = 0</code>; <code>E = 2 + 127 = 129 = 10000001<sub>2</sub></code>; <code>M = 1101000...0</code> &rArr; ghép 32 bit: <code>0 10000001 11010000000000000000000</code> = <strong><code>0x40E80000</code></strong>.</li><li><strong>Ví dụ 2 — Giải mã <code>01000000 00000000 00000000 00000000</code> (đề HTMT-2 câu 1):</strong> <code>S = 0</code>; <code>E = 10000000<sub>2</sub> = 128</code> &rarr; <code>e = 128 - 127 = 1</code>; <code>M = 0</code> &rArr; <code>+1.0 &times; 2<sup>1</sup> = <strong>2.0</strong></code>!</li><li><strong>Trường hợp đặc biệt:</strong> <code>E = 0, M = 0</code> là số <code>0.0</code>; <code>E = 255, M = 0</code> là <code>&plusmn;&infin;</code>; <code>E = 255, M &ne; 0</code> là <code>NaN</code>.</li></ul>",
        "code": "// Kiem tra nhanh IEEE 754 32-bit:\n// 0x00000000 ->  0.0\n// 0x3F800000 ->  1.0  (S=0, E=127=01111111, M=0)\n// 0x40000000 ->  2.0  (S=0, E=128=10000000, M=0)\n// 0x40E80000 ->  7.25 (S=0, E=129=10000001, M=11010...)",
        "codeCaption": "Các mốc IEEE 754 32-bit kinh điển giúp kiểm tra nhẩm nhanh trong phòng thi"
      },
      {
        "heading": "5. Bảng mã ASCII và quy tắc chuyển đổi ký tự",
        "content": "<p>Mã ASCII chuẩn dùng 7 bit (128 ký tự, lưu trong 1 byte <code>char</code>). Khi thi không tài liệu, <strong>bắt buộc thuộc 5 mốc sau</strong> để suy ra mọi ký tự khác:</p><table><thead><tr><th>Ký tự</th><th>Thập phân (Dec)</th><th>Thập lục phân (Hex)</th><th>Nhị phân (8-bit)</th></tr></thead><tbody><tr><td><code>'\\0'</code> (Null) / <code>'\\n'</code> (LF)</td><td><code>0</code> / <code>10</code></td><td><code>0x00</code> / <code>0x0A</code></td><td><code>00000000</code> / <code>00001010</code></td></tr><tr><td><code>' '</code> (Space)</td><td><code>32</code></td><td><code>0x20</code></td><td><code>00100000</code></td></tr><tr><td><code>'0' .. '9'</code></td><td><strong><code>48 .. 57</code></strong></td><td><strong><code>0x30 .. 0x39</code></strong></td><td><code>00110000 .. 00111001</code></td></tr><tr><td><code>'A' .. 'Z'</code></td><td><strong><code>65 .. 90</code></strong></td><td><strong><code>0x41 .. 0x5A</code></strong></td><td><code>01000001 .. 01011010</code></td></tr><tr><td><code>'a' .. 'z'</code></td><td><strong><code>97 .. 122</code></strong></td><td><strong><code>0x61 .. 0x7A</code></strong></td><td><code>01100001 .. 01111010</code></td></tr></tbody></table><ul><li><strong>Chuyển ký tự số &harr; giá trị số:</strong> trừ hoặc cộng <code>48</code> (<code>0x30</code>, tức <code>'0'</code>). Ví dụ nhấn phím <code>'5'</code> cho mã <code>0x35</code> (53).</li><li><strong>Chuyển chữ HOA &harr; chữ thường:</strong> <code>'a' - 'A' = 32 = 0x20</code> (khác nhau đúng 1 bit ở vị trí bit 5!).</li></ul>",
        "code": "// Vi du de thi:\n// char s = '9'; printf(\"%d\", s); -> in 57 (48 + 9)\n// char s = 'a'; printf(\"%d\", s); -> in 97\n// LC-3: OUT voi R0 = 66 (0x42)   -> in ky tu 'B' (65 + 1 = 66, de HTMT-2 cau 12!)",
        "codeCaption": "Ứng dụng bảng mã ASCII giải nhanh câu hỏi C và lệnh OUT của LC-3"
      },
      {
        "heading": "6. Mạch Logic số từ Transistor CMOS (NOT, NAND, NOR, AND, OR)",
        "content": "<p>Mạch tích hợp số xây dựng cổng logic từ hai loại công tắc transistor MOS bù nhau (CMOS):</p><ul><li><strong>pMOS (có vòng tròn ở cực cổng Gate, nằm phía trên nối nguồn V<sub>DD</sub> = 1):</strong> dẫn (đóng mạch) khi ngõ vào <strong><code>0</code></strong>, ngắt khi ngõ vào <code>1</code>.</li><li><strong>nMOS (không vòng tròn, nằm phía dưới nối đất GND = 0):</strong> dẫn (đóng mạch) khi ngõ vào <strong><code>1</code></strong>, ngắt khi ngõ vào <code>0</code>.</li></ul><p><strong>Bảng nhận diện thần tốc mọi câu hỏi hình mạch CMOS trong đề thi Bách Khoa:</strong></p><table><thead><tr><th>Cổng logic</th><th>Cấu trúc pMOS (trên)</th><th>Cấu trúc nMOS (dưới)</th><th>Tổng số Transistor</th><th>Ngõ ra = 1 khi</th></tr></thead><tbody><tr><td><strong>NOT</strong> (Inverter)</td><td>1 pMOS</td><td>1 nMOS</td><td><strong>2</strong></td><td><code>A = 0</code></td></tr><tr><td><strong>NAND</strong></td><td>2 pMOS <strong>song song</strong></td><td>2 nMOS <strong>nối tiếp</strong></td><td><strong>4</strong></td><td>Ít nhất 1 ngõ vào = 0</td></tr><tr><td><strong>NOR</strong></td><td>2 pMOS <strong>nối tiếp</strong></td><td>2 nMOS <strong>song song</strong></td><td><strong>4</strong></td><td>Cả hai ngõ vào = 0</td></tr><tr><td><strong>AND</strong> (NAND + NOT)</td><td>NAND nối tiếp 1 cổng NOT</td><td>4 + 2</td><td><strong>6</strong></td><td>Cả hai ngõ vào = 1</td></tr><tr><td><strong>OR</strong> (NOR + NOT)</td><td>NOR nối tiếp 1 cổng NOT</td><td>4 + 2</td><td><strong>6</strong></td><td>Ít nhất 1 ngõ vào = 1</td></tr></tbody></table><p><em>Mẹo nhớ 3 giây:</em> Nhìn nửa dưới (nMOS nối đất GND): <strong>nối tiếp</strong> (phải cả A=1 VÀ B=1 mới kéo xuống 0) &rarr; đó là <strong>NAND</strong>; <strong>song song</strong> (chỉ cần A=1 HOẶC B=1 đã kéo xuống 0) &rarr; đó là <strong>NOR</strong>! Nếu phía sau có thêm 1 tầng đảo 2 transistor thì bỏ chữ N thành <strong>AND</strong> / <strong>OR</strong>!</p>",
        "code": "// Bang chan tri cac cong co ban (A, B):\n// A B | AND  OR  NAND NOR XOR\n// 0 0 |  0   0    1    1   0\n// 0 1 |  0   1    1    0   1\n// 1 0 |  0   1    1    0   1\n// 1 1 |  1   1    0    0   0",
        "codeCaption": "Bảng chân trị 5 cổng logic cơ bản"
      },
      {
        "heading": "7. Mạch tổ hợp (MUX, Decoder) & Phần tử nhớ (Latch, Thanh ghi, Bộ nhớ)",
        "content": "<p>Từ các cổng logic cơ bản, máy tính lắp ghép thành hai nhóm mạch lớn:</p><ul><li><strong>Mạch tổ hợp (Combinational — ngõ ra chỉ phụ thuộc ngõ vào hiện tại):</strong><ul><li><strong>Bộ giải mã (Decoder <code>n &rarr; 2<sup>n</sup></code>):</strong> nhận <code>n</code> bit địa chỉ, kích hoạt <strong>duy nhất 1</strong> trong <code>2<sup>n</sup></code> đường ngõ ra lên <code>1</code> (dùng để chọn đúng 1 ô nhớ hoặc 1 thanh ghi).</li><li><strong>Bộ dồn kênh (MUX — Multiplexer <code>2<sup>n</sup> &rarr; 1</code>):</strong> có <code>2<sup>n</sup></code> ngõ vào dữ liệu, <code>n</code> đường chọn (select lines) để nối đúng 1 ngõ vào ra ngõ ra duy nhất.</li><li><strong>Bộ cộng (Full Adder):</strong> cộng 2 bit và bit nhớ vào <code>C<sub>in</sub></code>, cho tổng <code>S</code> và bit nhớ ra <code>C<sub>out</sub></code>; ghép nối tiếp 16 bộ tạo thành bộ cộng 16-bit trong ALU.</li></ul></li><li><strong>Mạch tuần tự (Sequential — có trạng thái nhớ):</strong><ul><li><strong>R-S Latch &amp; Gated D-Latch:</strong> lưu trữ 1 bit trạng thái nhờ hồi tiếp hai cổng NAND/NOR; cho phép ghi bit <code>D</code> mới chỉ khi đường viết <code>WE = 1</code>.</li><li><strong>Thanh ghi (Register):</strong> ghép song song <code>m</code> phần tử D-Latch dùng chung đường <code>WE</code> để lưu 1 từ dữ liệu (LC-3 dùng thanh ghi 16-bit).</li><li><strong>Bộ nhớ (Memory <code>2<sup>k</sup> &times; m</code>):</strong> có <code>k</code> bit địa chỉ (không gian địa chỉ = <code>2<sup>k</sup></code> ô nhớ), mỗi ô nhớ rộng <code>m</code> bit (addressability). Bộ nhớ LC-3 là <strong><code>2<sup>16</sup> &times; 16</code> bit</strong> = 65.536 ô nhớ &times; 2 byte = 128 KB.</li></ul></li></ul>",
        "code": "// Thong so to chuc bo nho LC-3:\n// So bit dia chi (MAR): k = 16 bit -> 2^16 = 65,536 o nho (x0000 .. xFFFF)\n// Do rong moi o nho (MDR): m = 16 bit (word-addressable)\n// Dung luong: 65,536 * 16 bit = 1,048,576 bit = 128 KB",
        "codeCaption": "Thông số không gian địa chỉ và độ rộng từ nhớ của máy tính LC-3"
      }
    ],
    "pitfalls": [
      "Nhầm miền giá trị số bù 2: số +16 KHÔNG biểu diễn được bằng 5 bit bù 2 (miền 5 bit chỉ là [-16, +15]); mẫu bit 10000 là -16 chứ không phải +16!",
      "Mở rộng dấu SEXT nhưng luôn điền 0 bên trái: nếu bit dấu MSB là 1 thì phải điền toàn bit 1 (SEXT(110010011) = 1111111110010011).",
      "Quên trừ bias 127 khi giải mã IEEE 754 32-bit, hoặc quên cộng thêm bit ẩn 1 trước dấu phẩy (1.M) dẫn đến nhầm 01000000... thành 1.0 thay vì 2.0!",
      "Nhầm cấu trúc cổng NAND (4 transistor) và AND (6 transistor): trong công nghệ CMOS, các cổng đảo (NOT=2, NAND=4, NOR=4) luôn ít transistor hơn cổng không đảo (AND=6, OR=6)!",
      "Nhầm số nguyên 66 với chuỗi \"66\" khi gặp lệnh OUT trong LC-3: lệnh OUT in ký tự ASCII có mã bằng R0, nên R0 = 66 sẽ in chữ 'B' chứ không phải số 66!"
    ],
    "exercises": [
      {
        "prompt": "Hãy chuyển số thực -13.625 sang biểu diễn dấu chấm động 32-bit chuẩn IEEE 754 (viết cả dạng nhị phân và Hex).",
        "hint": "13 = 1101₂; 0.625 = 0.5 + 0.125 = .101₂ -> 13.625 = 1101.101₂ = 1.101101 × 2³. Dấu âm nên S = 1, E = 3 + 127 = 130.",
        "solutionCode": "// Buoc 1: Doi phan nguyen & phan le\n// 13 = 1101_2, 0.625 = .101_2 => 13.625 = 1101.101_2\n// Buoc 2: Chuan hoa => 1.101101_2 * 2^3\n// Buoc 3: Xac dinh S, E, M:\n//   S = 1 (so am)\n//   E = 3 + 127 = 130 = 10000010_2\n//   M = 10110100000000000000000 (23 bit)\n// Buoc 4: Ghep 32 bit:\n//   1 10000010 10110100000000000000000\n//   = 1100 0001 0101 1010 0000 0000 0000 0000\n//   = 0xC15A0000"
      },
      {
        "prompt": "Giải thích kết quả của biểu thức 8-bit bù 2: tính (-45) + (-90) bằng 8 bit và kiểm tra có xảy ra tràn số (overflow) hay không.",
        "hint": "Miền 8-bit bù 2 là [-128, +127]. Tràn số xảy ra khi cộng 2 số cùng dấu nhưng kết quả có bit dấu ngược lại.",
        "solutionCode": "// +45 = 00101101 => -45 = 11010011 (bu 2)\n// +90 = 01011010 => -90 = 10100110 (bu 2)\n// Cong 8-bit:\n//     11010011 (-45)\n//   + 10100110 (-90)\n//   ----------\n//   1 01111001 (bo bit nho thu 9 -> 01111001 = +121!)\n// Nhan xet: Cong hai so AM nhung bit dau ket qua = 0 (DUONG) => TRAN SO (OVERFLOW)!\n// Ly do: -135 < -128 (vuot ngoai mien [-128, +127] cua 8-bit bu 2)."
      }
    ]
  },
  {
    "id": "htmt02",
    "number": "Chuyên đề HTMT 02",
    "group": "Hệ thống máy tính",
    "title": "Kiến trúc Von Neumann & Hợp ngữ LC-3",
    "subtitle": "Chu kỳ lệnh, PC/IR/MAR/MDR/ALU, chế độ định địa chỉ, tập lệnh LC-3, dịch mã máy 16-bit và mẫu lập trình",
    "summary": "Chuyên đề hệ thống hóa toàn bộ kiến trúc máy tính Von Neumann và mô hình máy tính giáo dục LC-3 (Little Computer 3) — phần chiếm trọng số lớn trong cả trắc nghiệm (dịch mã máy 16-bit, truy vết thanh ghi/ô nhớ) lẫn bài tự luận viết hợp ngữ LC-3 của đề thi Bách Khoa TP.HCM.",
    "objectives": [
      "Hiểu 5 khối kiến trúc Von Neumann và vai trò của các thanh ghi chuyên dụng: PC, IR, MAR, MDR, R0–R7 và cờ N/Z/P.",
      "Nắm vững 6 pha của chu kỳ thực thi lệnh (đặc biệt là thời điểm PC tự tăng +1 ở cuối pha Fetch).",
      "Phân biệt chính xác 5 chế độ định địa chỉ của LC-3 và phạm vi truy cập của PC-Relative (512 ô nhớ) so với Indirect (toàn bộ bộ nhớ).",
      "Dịch chính xác 100% giữa Hợp ngữ LC-3 và Mã máy nhị phân 16-bit cho mọi lệnh: ADD, AND, NOT, LD, LDI, LDR, LEA, ST, STI, STR, BR, JMP, JSR, TRAP.",
      "Viết được các chương trình hợp ngữ LC-3 hoàn chỉnh theo chuẩn đề thi: nhập/xuất ký tự, chuyển ASCII, phép nhân, OR bit (De Morgan), dịch trái và tính trung bình."
    ],
    "sections": [
      {
        "heading": "1. Mô hình Von Neumann & Các thành phần cốt lõi của LC-3",
        "content": "<p>Kiến trúc <strong>Von Neumann</strong> hoạt động theo nguyên lý <em>chương trình được lưu trữ (stored-program)</em>: cả lệnh máy lẫn dữ liệu đều nằm chung trong bộ nhớ chính, gồm 5 khối chức năng:</p><ul><li><strong>Bộ nhớ (Memory):</strong> giao tiếp qua 2 thanh ghi đặc biệt: <strong>MAR</strong> (Memory Address Register — giữ địa chỉ ô nhớ cần đọc/ghi) và <strong>MDR</strong> (Memory Data Register — giữ dữ liệu vừa đọc ra hoặc chuẩn bị ghi vào). LC-3 có không gian 16-bit (<code>x0000..xFFFF</code>), mỗi ô nhớ rộng 16 bit.</li><li><strong>Khối xử lý (Processing Unit):</strong> gồm <strong>ALU</strong> (thực hiện trực tiếp 3 phép toán: <code>ADD</code>, <code>AND</code>, <code>NOT</code> — lưu ý LC-3 <strong>chỉ hỗ trợ trực tiếp phép cộng</strong> về mặt số học!) và <strong>Tập thanh ghi (Register File)</strong> gồm 8 thanh ghi đa dụng 16-bit <code>R0–R7</code>.</li><li><strong>Khối điều khiển (Control Unit):</strong> chứa <strong>PC</strong> (Program Counter — địa chỉ lệnh sắp thực thi tiếp theo), <strong>IR</strong> (Instruction Register — mã lệnh 16-bit đang thực thi) và máy trạng thái hữu hạn FSM.</li><li><strong>Cờ trạng thái (Condition Codes — N, Z, P):</strong> 3 flip-flop 1-bit phản ánh dấu của kết quả vừa ghi vào thanh ghi (<code>N=1</code> nếu âm, <code>Z=1</code> nếu bằng 0, <code>P=1</code> nếu dương; tại mọi thời điểm chỉ có đúng 1 cờ bằng 1).</li><li><strong>Vào / Ra (Input / Output):</strong> bàn phím (KBDR/KBSR) và màn hình (DDR/DSR), giao tiếp thuận tiện qua các lệnh <code>TRAP</code>.</li></ul>",
        "code": "; Khong gian bo nho LC-3:\n; x0000 - x00FF : Bang vector TRAP\n; x0100 - x01FF : Bang vector ngat (Interrupt)\n; x0200 - x2FFF : He dieu hanh va cac ham dich vu TRAP\n; x3000 - xFDFF : Vung chuong trinh nguoi dung (mac dinh .ORIG x3000)\n; xFE00 - xFFFF : Dia chi thanh ghi thiet bi I/O (Memory-mapped I/O)",
        "codeCaption": "Bản đồ phân vùng bộ nhớ 16-bit của máy tính LC-3"
      },
      {
        "heading": "2. Chu kỳ lệnh 6 pha & 5 Chế độ định địa chỉ",
        "content": "<p>Mỗi lệnh LC-3 đi qua tối đa <strong>6 pha</strong> trong một chu kỳ lệnh (Instruction Cycle):</p><ol><li><strong>FETCH (Nạp lệnh):</strong> <code>MAR &larr; PC</code>; <code>MDR &larr; MEM[MAR]</code>; <code>IR &larr; MDR</code>; <strong><code>PC &larr; PC + 1</code></strong>. <em>(Cực kỳ quan trọng: PC luôn tăng lên +1 ngay cuối pha Fetch, nên mọi phép tính offset theo PC đều tính từ <code>Địa_chỉ_lệnh + 1</code>!)</em></li><li><strong>DECODE (Giải mã):</strong> phân tích 4 bit Opcode <code>IR[15:12]</code>.</li><li><strong>EVALUATE ADDRESS (Tính địa chỉ):</strong> tính địa chỉ ô nhớ đích (ví dụ <code>PC + SEXT(PCoffset9)</code>).</li><li><strong>FETCH OPERANDS (Lấy toán hạng):</strong> đọc dữ liệu từ thanh ghi hoặc bộ nhớ.</li><li><strong>EXECUTE (Thực thi):</strong> thực hiện tính toán trong ALU.</li><li><strong>STORE RESULT (Lưu kết quả):</strong> ghi kết quả vào thanh ghi đích <code>DR</code> (và cập nhật cờ N/Z/P) hoặc ghi ra bộ nhớ.</li></ol><p><strong>5 Chế độ định địa chỉ trong LC-3:</strong></p><table><thead><tr><th>Chế độ</th><th>Lệnh tiêu biểu</th><th>Cơ chế &amp; Phạm vi</th></tr></thead><tbody><tr><td><strong>Immediate</strong> (Tức thì)</td><td><code>ADD/AND</code> (bit 5 = 1)</td><td>Hằng số có dấu 5-bit <code>imm5</code> (<code>-16 .. +15</code>) nằm ngay trong lệnh.</td></tr><tr><td><strong>Register</strong> (Thanh ghi)</td><td><code>ADD/AND</code> (bit 5 = 0), <code>NOT</code></td><td>Toán hạng nằm trong các thanh ghi <code>R0..R7</code>.</td></tr><tr><td><strong>PC-Relative</strong> (Tương đối PC)</td><td><code>LD, ST, LEA, BR</code></td><td><code>Addr = (PC+1) + SEXT(PCoffset9)</code>. <strong>Nhược điểm:</strong> <code>PCoffset9</code> 9-bit bù 2 (<code>-256 .. +255</code>) nên chỉ vươn tới <strong>512 ô nhớ</strong> xung quanh PC!</td></tr><tr><td><strong>Indirect</strong> (Gián tiếp)</td><td><code>LDI, STI</code></td><td>Đọc ô nhớ tại <code>(PC+1)+offset9</code> để lấy <em>địa chỉ thật</em>, rồi truy cập bộ nhớ lần 2 tại địa chỉ thật đó &rarr; tiếp cận <strong>toàn bộ 64K ô nhớ</strong>!</td></tr><tr><td><strong>Base + Offset</strong> (Cơ sở)</td><td><code>LDR, STR</code></td><td><code>Addr = BaseR + SEXT(offset6)</code> (<code>-32 .. +31</code>), dùng để duyệt mảng/struct/stack.</td></tr></tbody></table>",
        "code": "; So sanh 4 lenh nap trong LC-3:\nLD  R1, LABEL      ; R1 <- MEM[Addr(LABEL)]       (1 lan truy cap bo nho)\nLDI R1, PTR        ; R1 <- MEM[MEM[Addr(PTR)]]    (2 lan truy cap bo nho)\nLDR R1, R2, #4     ; R1 <- MEM[R2 + 4]            (dung con tro BaseR)\nLEA R1, LABEL      ; R1 <- Addr(LABEL)            (KHONG truy cap bo nho!)",
        "codeCaption": "Phân biệt bản chất của 4 lệnh nạp LD, LDI, LDR và LEA"
      },
      {
        "heading": "3. Bảng mã lệnh (Opcode) & Cấu trúc nhị phân 16-bit của LC-3",
        "content": "<p>Mọi lệnh LC-3 dài đúng 16 bit: 4 bit cao <code>[15:12]</code> là <strong>Opcode</strong>, mỗi số hiệu thanh ghi <code>R0..R7</code> chiếm đúng 3 bit (<code>000..111</code>):</p><table><thead><tr><th>Lệnh</th><th>Opcode</th><th>Cấu trúc 16 bit <code>[15:0]</code></th><th>Ý nghĩa</th></tr></thead><tbody><tr><td><code>ADD</code> (Reg)</td><td><code>0001</code></td><td><code>0001 | DR(3) | SR1(3) | 0 | 00 | SR2(3)</code></td><td><code>DR &larr; SR1 + SR2</code> (set CC)</td></tr><tr><td><code>ADD</code> (Imm)</td><td><code>0001</code></td><td><code>0001 | DR(3) | SR1(3) | 1 | imm5(5)</code></td><td><code>DR &larr; SR1 + SEXT(imm5)</code> (set CC)</td></tr><tr><td><code>AND</code> (Reg)</td><td><code>0101</code></td><td><code>0101 | DR(3) | SR1(3) | 0 | 00 | SR2(3)</code></td><td><code>DR &larr; SR1 &amp; SR2</code> (set CC)</td></tr><tr><td><code>AND</code> (Imm)</td><td><code>0101</code></td><td><code>0101 | DR(3) | SR1(3) | 1 | imm5(5)</code></td><td><code>DR &larr; SR1 &amp; SEXT(imm5)</code> (set CC)</td></tr><tr><td><code>NOT</code></td><td><code>1001</code></td><td><code>1001 | DR(3) | SR(3) | 111111</code></td><td><code>DR &larr; ~SR</code> (đảo bit, set CC)</td></tr><tr><td><code>LD</code> / <code>ST</code></td><td><code>0010</code> / <code>0011</code></td><td><code>Op(4) | DR/SR(3) | PCoffset9(9)</code></td><td>Nạp / Lưu PC-relative</td></tr><tr><td><code>LDI</code> / <code>STI</code></td><td><code>1010</code> / <code>1011</code></td><td><code>Op(4) | DR/SR(3) | PCoffset9(9)</code></td><td>Nạp / Lưu gián tiếp 2 bậc</td></tr><tr><td><code>LDR</code> / <code>STR</code></td><td><code>0110</code> / <code>0111</code></td><td><code>Op(4) | DR/SR(3) | BaseR(3) | offset6(6)</code></td><td>Nạp / Lưu qua thanh ghi nền</td></tr><tr><td><code>LEA</code></td><td><code>1110</code></td><td><code>1110 | DR(3) | PCoffset9(9)</code></td><td>Nạp địa chỉ hiệu dụng vào <code>DR</code></td></tr><tr><td><code>BR[n][z][p]</code></td><td><code>0000</code></td><td><code>0000 | n(1) | z(1) | p(1) | PCoffset9(9)</code></td><td>Rẽ nhánh có điều kiện theo N, Z, P</td></tr><tr><td><code>JMP</code> / <code>RET</code></td><td><code>1100</code></td><td><code>1100 | 000 | BaseR(3) | 000000</code></td><td><code>PC &larr; BaseR</code> (<code>RET</code> là <code>JMP R7</code>)</td></tr><tr><td><code>JSR</code></td><td><code>0100</code></td><td><code>0100 | 1 | PCoffset11(11)</code></td><td>Gọi chương trình con: <code>R7 &larr; PC</code>, nhảy</td></tr><tr><td><code>TRAP</code></td><td><code>1111</code></td><td><code>1111 | 0000 | trapvect8(8)</code></td><td>Gọi dịch vụ hệ thống (I/O, HALT)</td></tr></tbody></table>",
        "code": "; Cac lenh TRAP va chi thi hop dich (Pseudo-ops) bat buoc nho:\n; GETC = TRAP x20 : Doc 1 ky tu tu ban phim vao R0 (KHONG hien ra man hinh)\n; OUT  = TRAP x21 : In ky tu co ma ASCII trong R0[7:0] ra man hinh\n; PUTS = TRAP x22 : In chuoi ky tu bat dau tu dia chi R0 den khi gap x0000\n; IN   = TRAP x23 : Hien nhac, doc 1 ky tu vao R0 VA hien ky tu len man hinh\n; HALT = TRAP x25 : Dung chuong trinh\n;\n; .ORIG x3000   : Dia chi nap chuong trinh (khong chiem o nho!)\n; .FILL x0003   : Cap 1 o nho chua gia tri hang (x=Hex, #=Dec)\n; .BLKW 5       : Cap 5 o nho trong lien tiep\n; .STRINGZ \"AB\" : Cap (do_dai + 1) o nho ('A', 'B', x0000)\n; .END          : Danh dau ket thuc file ma nguon (khong chiem o nho!)",
        "codeCaption": "Các lệnh TRAP thông dụng và 5 chỉ thị hợp dịch (Pseudo-ops) của LC-3"
      },
      {
        "heading": "4. Quy trình dịch tay Hợp ngữ LC-3 &harr; Mã máy 16-bit (Sát đề thi)",
        "content": "<p>Dạng câu hỏi chiếm 4–5 câu trong mọi đề thi trắc nghiệm Bách Khoa. Thực hiện chính xác theo 3 bước:</p><ol><li><strong>Đánh số địa chỉ từng dòng:</strong> dòng lệnh đầu tiên sau <code>.ORIG x3000</code> nằm tại <strong><code>x3000</code></strong>. Mỗi lệnh thường, <code>TRAP</code> hay <code>.FILL</code> chiếm <strong>1 ô nhớ</strong>; <code>.BLKW k</code> chiếm <code>k</code> ô nhớ; <code>.STRINGZ \"...\"</code> chiếm <code>strlen + 1</code> ô nhớ; nhãn (label) đứng chung dòng lệnh không chiếm thêm ô nhớ; <code>.ORIG</code> và <code>.END</code> không chiếm ô nhớ.</li><li><strong>Tính <code>PCoffset9</code> cho <code>LD/ST/LDI/STI/LEA/BR</code>:</strong><br/><strong><code>offset = Địa_chỉ(Label) - (Địa_chỉ_lệnh_hiện_tại + 1)</code></strong><br/>Sau đó đổi <code>offset</code> sang số nguyên có dấu <strong>bù 2 đúng 9 bit</strong>!</li><li><strong>Ghép bit:</strong> ghép <code>Opcode (4) + DR/SR hoặc nzp (3) + các bit còn lại (9)</code> thành đủ 16 bit.</li></ol>",
        "code": "; Vi du giai truc tiep tu de thi that:\n; 1) ADD R2, R2, #-1 (de HTMT-2 cau 11):\n;    Opcode=0001, DR=010(R2), SR1=010(R2), bit5=1(Imm), imm5=-1=11111\n;    => 0001 010 010 1 11111 = 0001010010111111\n;\n; 2) AND R1, R1, #0 (de 2018 cau 36):\n;    Opcode=0101, DR=001, SR1=001, bit5=1, imm5=00000\n;    => 0101 001 001 1 00000 = 0101001001100000\n;\n; 3) BRnp LAP (de 1133 cau 38): gia su LAP o x3009, BRnp o x300D\n;    offset = x3009 - (x300D + 1) = x3009 - x300E = -5\n;    -5 (9-bit bu 2): +5 = 000000101 -> dao 111111010 -> +1 = 111111011\n;    Opcode=0000, n=1, z=0, p=1 => 0000 101 111111011\n;\n; 4) LEA R1, MC (de EE2009 cau 39): LEA o x3003, MC o x3008\n;    offset = x3008 - (x3003 + 1) = +4 = 000000100\n;    Opcode=1110, DR=001 => 1110 001 000000100",
        "codeCaption": "Hướng dẫn từng bước dịch tay 4 câu mã máy LC-3 trích từ đề thi thật"
      },
      {
        "heading": "5. Các thủ thuật lập trình Hợp ngữ LC-3 bắt buộc biết",
        "content": "<p>Vì LC-3 chỉ có 3 lệnh tính toán <code>ADD</code>, <code>AND</code>, <code>NOT</code>, mọi thao tác khác đều được tổng hợp bằng các mẫu kinh điển sau:</p><table><thead><tr><th>Thao tác cần làm</th><th>Mẫu lệnh LC-3 tương đương</th></tr></thead><tbody><tr><td>Xóa thanh ghi về 0 (<code>R1 = 0</code>)</td><td><code>AND R1, R1, #0</code></td></tr><tr><td>Sao chép thanh ghi (<code>R2 = R1</code>)</td><td><code>ADD R2, R1, #0</code></td></tr><tr><td>Đảo dấu số nguyên (<code>R1 = -R1</code>)</td><td><code>NOT R1, R1</code> rồi <code>ADD R1, R1, #1</code></td></tr><tr><td>Phép trừ (<code>R3 = R1 - R2</code>)</td><td>Đảo dấu <code>R2</code> rồi <code>ADD R3, R1, R2</code></td></tr><tr><td>Phép <strong>OR bit</strong> (<code>R3 = R1 | R2</code>, De Morgan)</td><td><code>NOT R1, R1</code>; <code>NOT R2, R2</code>; <code>AND R3, R1, R2</code>; <code>NOT R3, R3</code></td></tr><tr><td>Dịch trái 1 bit (<code>R1 = R1 &lt;&lt; 1 = R1 * 2</code>)</td><td><code>ADD R1, R1, R1</code> (lặp 8 lần để đưa vào byte cao!)</td></tr><tr><td>Nhân 2 số nguyên dương (<code>R0 = R1 * R2</code>)</td><td>Cộng <code>R0 &larr; R0 + R1</code> lặp <code>R2</code> lần (giảm <code>R2</code>, <code>BRp LOOP</code>)</td></tr><tr><td>Kiểm tra bằng nhau (<code>R1 == R2</code>)</td><td>Tính <code>R4 = R1 - R2</code> rồi rẽ nhánh <code>BRz EQUAL</code></td></tr><tr><td>Lưu vào địa chỉ xa (như <code>x5000</code>)</td><td>Dùng <code>STI R1, ADDR</code> với <code>ADDR .FILL x5000</code></td></tr></tbody></table>",
        "code": "; Mau chuong trinh: Nhap ky tu so ('0'-'9'), chuyen sang gia tri so, luu vao x4000\n        .ORIG x3000\n        IN                 ; R0 <- ma ASCII ky tu vua nhap (vi du '5' = x0035)\n        LD  R1, NEG_ZERO   ; R1 <- -48 (-x30)\n        ADD R2, R0, R1     ; R2 <- gia tri so (5)\n        STI R2, DEST       ; MEM[x4000] <- R2\n        HALT\nNEG_ZERO .FILL x-30        ; Hoac .FILL #-48\nDEST     .FILL x4000\n        .END",
        "codeCaption": "Mẫu hoàn chỉnh nhập ký tự số, đổi từ ASCII sang giá trị và lưu vào ô nhớ x4000"
      }
    ],
    "pitfalls": [
      "Quên cộng +1 vào địa chỉ lệnh khi tính PCoffset9: công thức ĐÚNG là offset = Addr(Label) - (Addr(Instr) + 1), KHÔNG phải Addr(Label) - Addr(Instr)!",
      "Nhầm lệnh LEA với LD: LEA KHÔNG đọc bộ nhớ mà chỉ nạp ĐỊA CHỈ của nhãn vào thanh ghi; muốn đọc dữ liệu tại nhãn phải dùng LD.",
      "Nhầm lệnh ST với STI: ST R1, DC ghi R1 ĐÈ LÊN chính ô nhớ nhãn DC (x300B), còn STI R1, DC đọc địa chỉ lưu bên trong DC (ví dụ x4001) rồi ghi R1 vào ô nhớ x4001!",
      "Quên rằng toán hạng imm5 trong ADD/AND chỉ từ -16 đến +15: viết ADD R1, R0, #-48 là SAI cú pháp (tràn 5 bit)! Phải khai báo hằng .FILL #-48 rồi dùng LD nạp vào thanh ghi.",
      "Lệnh IN / GETC lưu MÃ ASCII vào R0 (nhấn phím '5' thì R0 = x0035 = 53, không phải 5); muốn lấy số 5 phải trừ x30 (48). Tương tự lệnh OUT in KÝ TỰ ASCII ứng với R0."
    ],
    "exercises": [
      {
        "prompt": "Viết chương trình hợp ngữ LC-3 (đề thi tự luận EE2009): nhập lần lượt 2 ký tự từ bàn phím, lưu mã ASCII vào x5000 và x5001; tính AND bit và OR bit của 2 mã ASCII đó rồi lưu vào x5002 và x5003.",
        "hint": "Dùng GETC/IN đọc vào R0, lưu vào R1 và R2, dùng STI để ghi ra các ô nhớ x5000..x5003. Để tính OR bit, áp dụng định luật De Morgan: R1 | R2 = ~((~R1) & (~R2)).",
        "solutionCode": "        .ORIG x3000\n        IN                 ; Nhap ky tu 1 -> R0\n        ADD R1, R0, #0     ; R1 <- ky tu 1\n        STI R1, A5000      ; Luu vao x5000\n\n        IN                 ; Nhap ky tu 2 -> R0\n        ADD R2, R0, #0     ; R2 <- ky tu 2\n        STI R2, A5001      ; Luu vao x5001\n\n        AND R3, R1, R2     ; R3 <- R1 AND R2\n        STI R3, A5002      ; Luu vao x5002\n\n        NOT R4, R1         ; De Morgan: R1 OR R2 = NOT(NOT(R1) AND NOT(R2))\n        NOT R5, R2\n        AND R6, R4, R5\n        NOT R6, R6\n        STI R6, A5003      ; Luu vao x5003\n        HALT\n\nA5000   .FILL x5000\nA5001   .FILL x5001\nA5002   .FILL x5002\nA5003   .FILL x5003\n        .END"
      },
      {
        "prompt": "Viết chương trình hợp ngữ LC-3 (đề thi tự luận 2018): nhập 2 ký tự từ bàn phím, lưu mã ASCII ký tự đầu vào byte cao (bit 15..8) của R1 và ký tự thứ 2 vào byte thấp (bit 7..0) của R1.",
        "hint": "Dịch trái ký tự đầu đi 8 bit bằng vòng lặp 8 lần lệnh ADD R1, R1, R1 (mỗi lần nhân 2 = dịch trái 1 bit), sau đó cộng thêm ký tự thứ 2 (vốn nằm ở 8 bit thấp).",
        "solutionCode": "        .ORIG x3000\n        IN                 ; Nhap ky tu 1 -> R0\n        ADD R1, R0, #0     ; R1 <- ky tu 1\n        AND R2, R2, #0\n        ADD R2, R2, #8     ; Bo dem 8 lan dich trai\nSHIFT   ADD R1, R1, R1     ; Dich trai 1 bit (R1 = R1 * 2)\n        ADD R2, R2, #-1\n        BRp SHIFT          ; Sau 8 lan, ky tu 1 nam o bit 15..8\n\n        IN                 ; Nhap ky tu 2 -> R0 (nam o bit 7..0)\n        ADD R1, R1, R0     ; Ghep vao byte thap cua R1\n        HALT\n        .END"
      },
      {
        "prompt": "Viết chương trình hợp ngữ LC-3 (đề thi tự luận HK211): đọc 2 số nguyên dương lưu tại x4000 và x4001, tính giá trị trung bình nguyên (tổng chia nguyên cho 2) và lưu kết quả vào x4002.",
        "hint": "Dùng LDI đọc 2 số vào R1, R2; tính tổng R3 = R1 + R2. Chia nguyên cho 2 bằng vòng lặp trừ dần cho 2 (ADD R3, R3, #-2) và tăng biến đếm thương R4 khi R3 >= 0.",
        "solutionCode": "        .ORIG x3000\n        LDI R1, A4000      ; R1 <- MEM[x4000]\n        LDI R2, A4001      ; R2 <- MEM[x4001]\n        ADD R3, R1, R2     ; R3 <- tong (gia su >= 0)\n        AND R4, R4, #0     ; R4 <- thuong = 0\nDIV2    ADD R3, R3, #-2    ; Tru 2\n        BRn DONE           ; Neu < 0 thi dung\n        ADD R4, R4, #1     ; Tang thuong them 1\n        BRnzp DIV2\nDONE    STI R4, A4002      ; MEM[x4002] <- trung binh nguyen\n        HALT\n\nA4000   .FILL x4000\nA4001   .FILL x4001\nA4002   .FILL x4002\n        .END"
      }
    ]
  }
];
