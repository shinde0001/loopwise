#include <iostream>

int main() {
    int age = 12;
    int price = 1800;
    if (age < 16) {
        int price = 900;
        std::cout << "Child price: " << price << "\n";
    }
    std::cout << "To pay: " << price << "\n";
    return 0;
}
