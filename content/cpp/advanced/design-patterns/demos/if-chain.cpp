#include <iostream>
#include <string>

int price(const std::string& fare, int base) {
    if (fare == "adult") {
        return base;
    } else if (fare == "child") {
        return base / 2;
    } else if (fare == "winter") {
        return base + 5;
    } else if (fare == "group") {
        return base * 8 / 10;
    }
    return -1;
}

int main() {
    std::cout << "child: " << price("child", 40) << "\n";
    std::cout << "student: " << price("student", 40) << "\n";
    return 0;
}
