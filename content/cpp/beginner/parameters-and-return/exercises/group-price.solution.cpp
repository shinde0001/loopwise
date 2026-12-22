#include <iostream>

int price(int age) {
    if (age < 6) {
        return 0;
    }
    if (age < 16) {
        return 900;
    }
    if (age >= 65) {
        return 1200;
    }
    return 1800;
}

int main() {
    int count = 0;
    std::cin >> count;
    int total = 0;
    for (int i = 1; i <= count; i++) {
        int age = 0;
        std::cin >> age;
        total += price(age);
    }
    std::cout << "Total: " << total << "\n";
    return 0;
}
