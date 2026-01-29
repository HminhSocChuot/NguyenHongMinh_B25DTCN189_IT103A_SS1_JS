let originBook = "Mười vạn câu hỏi vì sao"
let stt = 1
let afterBook = originBook.trim().toUpperCase()
let bookID = `LIB - ${afterBook} - ${stt}`
console.log("Tên sách gốc: ", originBook);
console.log("Mã sách sau khi chuẩn hóa: ", bookID);