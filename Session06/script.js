let taiKhoan = "admin";
let matKhau = "12345";
let count = 0;
let daDangNhap = false;
while (count < 3) {
    let user = prompt("Mời bạn nhập tài khoản: ");
    let pass = prompt("Mời bạn nhập mật khẩu: ");
    if (user === taiKhoan && pass === matKhau) {
        alert("Đăng nhập thành công!");
        daDangNhap = true;
        break;
    } else {
        count = count + 1;
        let conLai = 3 - count;
        alert(`Sai rồi! Bạn còn   ${conLai} lần thử`);
    }
}
if (daDangNhap === true) {
    let thuVien = ["Toán", "Văn", "Anh"];
    let choice;
    do {
        choice = prompt(
            "===== MENU QUẢN LÝ SÁCH =====\n" +
            "1. Nhập thêm sách mới\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược kệ sách\n" +
            "6. Gộp kho sách\n" +
            "7. Thoát\n" +
            "Nhập lựa chọn của bạn (1-7):"
        );
        if (choice === "1") {
            let tenSach = prompt("Nhập tên sách muốn thêm:");
            if (tenSach !== "") {
                thuVien.push(tenSach); 
                alert("Đã thêm sách: " + tenSach);
                console.log("Hành động: Thêm sách " + tenSach);
            }

        } else if (choice === "2") {
            console.log("--- DANH SÁCH SÁCH TRONG KHO ---");
            for (let i = 0; i < thuVien.length; i++) {
                console.log(`Vị trí  ${i} ${thuVien[i]}`);
            }
            alert("Đã in danh sách ra Console (F12)!");

        } else if (choice === "3") {
            let timSach = prompt("Nhập tên sách cần tìm:");
            let timThay = false;
            for (let i = 0; i < thuVien.length; i++) {
                if (thuVien[i] === timSach) {
                    alert(`Tìm thấy sách ${timSach} ở vị trí: ${i}`);
                    timThay = true;
                    break;
                }
            }
            if (timThay === false) {
                alert("Không tìm thấy sách này!");
            }
        } else if (choice === "4") {
            let tenCu = prompt("Nhập tên sách muốn sửa:");
            let timThayDeSua = false;
            for (let i = 0; i < thuVien.length; i++) {
                if (thuVien[i] === tenCu) {
                    let tenMoi = prompt("Nhập tên mới:");
                    thuVien[i] = tenMoi;
                    alert("Đã sửa thành công!");
                    timThayDeSua = true;
                    break;
                }
            }
            if (timThayDeSua === false) {
                alert("Không có sách nào tên là: " + tenCu);
            }
        } else if (choice === "5") {
            thuVien.reverse();
            alert("Đã đảo ngược kệ sách!");
            console.log("Kệ sách sau khi đảo: " + thuVien);
        } else if (choice === "6") {
            let khoKhac = ["Sách Kỹ Năng", "Truyện Tranh"];
            for (let i = 0; i < khoKhac.length; i++) {
                thuVien.push(khoKhac[i]);
            }
            alert("Đã gộp kho thành công!");
        } else if (choice === "7") {
            alert("Đang thoát hệ thống...");
        } else {
            alert("vui lòng chọn lại!");
        }
    } while (choice !== "7");
}