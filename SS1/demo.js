// Cách khai báo biến: var(trước năm 2015 đến nay), let, const (từ 2015 đến nay)
// Các kiểu đặt tên biến: camel case (userName), snack case (user_name), pascal case (UserName)
// 1. Từ khóa var
var userName = "Nguyễn Văn A";

console.log("Giá trị của userName: ", userName);

// 1.1. Tiêu chí khai báo lại (có)
var userName = "Lê Văn B";
console.log("Giá trị của userName sau khi khai báo lại: ", userName);

// 1.2. Tiêu chí gán lại giá trị (có)
userName = "Nguyễn Văn C";
console.log("Giá trị của userName sau khi gán lại: ", userName);

// 1.3. Phạm vi của biến (global - Toàn cục)

// 1.4. Cơ thế hoisting - Có thể sử dụng biến trước khi khai báo (có)
age = 10;
console.log("age", age); //sử dụng

var age = 20;

// 2. Từ khóa let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address: ", address);

// 2.1. Khai báo lại (không)
// let address = "ncnc";

// 2.2. Gắn lại giá trị (có)
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi gắn lại là: ", address);

// 2.3. Phạm vi của biến (block)

// 2.4. Cơ thế hoisting (có - tuy nhiên biến được lưu trữ trong TDZ)
// console.log("email: ", email);
// let email = "nva@gmail.com"

// 3. Từ khóa const
const gender = "Nam";

// 3.1. Khai báo lại (không)

// 3.2. Gắn lại giá trị (không)

// 3.3. Phạm vi của biến (block) {}

// 3.4. Cơ thế hoisting (có - Tương tự như let)

// Các kiểu dữ liệu cơ bản trong javascript
// number, string, boolean, underfined, null, NaN (Not a Number)

let firstNumber = 10;
let secondNumber = 30;

console.log(firstNumber + "+" + secondNumber + "=", firstNumber + secondNumber);
console.log(firstNumber + "-" + secondNumber + "=", firstNumber - secondNumber);
console.log(firstNumber + "*" + secondNumber + "=", firstNumber * secondNumber);
console.log(firstNumber + "/" + secondNumber + "=", firstNumber / secondNumber);
console.log(firstNumber + "%" + secondNumber + "=", firstNumber % secondNumber);

// 2. Kiểu dữ liệu chuỗiưn4
let positionName = "Giám đốc";
let departmantName = "Phòng marketing";

// Output: Vị trí: Giám đốc - Phòng ban: Phòng marketing
console.log("Vị trí: " + positionName + "-" + "Phòng ban: " + departmantName);

// Lấy ra chiều dài của 1 chuỗi
console.log("Chiều dài của Phòng marketing: ", departmantName.length);


// Template string: Kí tự
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${departmantName.toLowerCase}`);

// 3. Kiểu dữ liệu boolean (true/false)

// 4. Kiểu dữ liệu null (đc use khi 1 biến đc khai báo nhưng chưa xác định đc giá trị của nó là gì, nên gắn là null)

// 5. Kiểu dữ liệu underfined
let email;
console.log("Email: ",email);

// 6. Kiểu dữ liệu NaN (Not a Number)
console.log("Result: ", 10 / "abc");

// // Cơ chế nhập dữ liệu (Lấy dữ liệu từ người dùng)
// let phoneNumber = prompt("Vui lòng nhập số điện thoại: ");

// console.log("phoneNumber: ", typeof phoneNumber);

// // Xuất dữ liệu theo dạng hộp thoại ()
// alert("Xin chào các bạn: ");

// Lấy xác nhận từ ng dùng
// let isConfirm = confirm("Bạn có chắc chắn đăng xuất không?");

// console.log("isConfirm: ", isConfirm);

// Chuyển đổi dữ liệu tường minh
let thirdNumber = 20;
// console.log("Kiểu dữ liệu: ", String(thirdNumber));
console.log("Kiểu dữ liệu: ", thirdNumber.toString());

// Chuyển đổi từ chuỗi sang số
let numberString = "1234";
// console.log("Kết quả sau khi chuyển đổi: ", Number(numberString));
// console.log("Kết quả sau khi chuyển đổi: ", parseInt(numberString));
console.log("Kết quả sau khi chuyển đổi: ", +numberString);

// Chuyển đổi dữ liệu kiểu boolean
console.log("Kết quả sau khi chuyển đổi: ", Boolean(1)); // True
console.log("Kết quả sau khi chuyển đổi: ", Boolean(0)); // False
console.log("Kết quả sau khi chuyển đổi: ", Boolean()); // False
console.log("Kết quả sau khi chuyển đổi: ", Boolean(null)); // False
console.log("Kết quả sau khi chuyển đổi: ", Boolean(undefined)); // False
console.log("Kết quả sau khi chuyển đổi: ", Boolean(NaN)); // False
console.log("Kết quả sau khi chuyển đổi: ", Boolean(false)); // False

// Đối tượng Math
console.log("PI: ", Math.PI);
console.log("Số ramdom: ", Math.random()); // 0 -> 1
console.log("Số làm tròn trên: ", Math.cell(2.1)); // 3
console.log("Số làm tròn dưới: ", Math.floor(2.9)); // 2
console.log("Số tròn khi thập phân >= 5: ", Math.round(2.5)); // 3





