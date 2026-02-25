const squad = [
    ["Nguyen Van A", 10, "FW"],
    ["Tran Van B", 5, "MF"],
    ["Le Van C", 2, "DF"],
    ["Pham Van D", 12, "FW"],
    ["Hoang Van E", 0, "GK"],
    ["Dang Van F", 7, "MF"]
];
let choice;
do {
    choice = +prompt(
        "--- QUẢN LÝ ĐỘI BÓNG ---\n" +
        "1. Xem danh sách\n" +
        "2. Tìm kiếm\n" +
        "3. Lọc theo vị trí\n" +
        "4. Tổng bàn thắng\n" +
        "5. Kiểm tra hiệu suất\n" +
        "0. Thoát\n" +
        "Mời nhập lựa chọn của bạn:"
    );
    switch (choice) {
        case 1:
            displayPlayer();
            break;
        case 2:
            searchPlayer();
            break;
        case 3:
            filterByPosition();
            break;
        case 4:
            totalGoals();
            break;
        case 5:
            checkPerformance();
            break;
        case 0:
            alert("Đã thoát chương trình!");
            break;
        default:
            alert("Lựa chọn không hợp lệ!");
            break;
    }
} while (choice != 0);
function displayPlayer() {
    squad.forEach((value, index, arr) => {
        console.log(`${value[0]} (${value[2]}): ${value[1]} bàn thắng`);
    });
}
function searchPlayer() {
    let name = prompt("Nhập tên cầu thủ cần tìm:");
    let result = squad.find((value) => {
        return value[0].toLowerCase() == name.toLowerCase();
    });
    if (result) {
        console.log(`Tìm thấy cầu thủ ${result}`);
    } else {
        console.log(`Không tìm thấy cầu thủ!`);
    }
}
function filterByPosition() {
    let position = prompt("Nhập vị trí cần lọc:");
    let result = squad.filter((value) => {
        return value[2] == position;
    });
    console.log("KẾT QUẢ LỌC:", result);
}
function totalGoals() {
    let total = squad.reduce((acc, player) => {
        return acc + player[1]; 
    }, 0); 
    console.log(`Tổng số bàn thắng hiện tại là: ${total}`);
}
function checkPerformance() {
    let hasZeroGoal = squad.some(player => {
        return player[1] === 0;
    });
    if (hasZeroGoal) {
        console.log("Có cầu thủ chưa ghi bàn.");
    }
    let allScored = squad.every(player => {
        return player[1] > 0;
    });
    if (allScored) {
        console.log("Tất cả cầu thủ đều đã ghi bàn.");
    } else {
        console.log("Không phải tất cả cầu thủ đều đã ghi bàn.");
    }
}