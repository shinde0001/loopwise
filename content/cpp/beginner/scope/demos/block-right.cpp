#include <iostream>

int main() {
    int age = 12;
    int price = 1800;
    if (age < 16) {
        price = 900;
    }
    std::cout << price << "\n";
    return 0;
}
