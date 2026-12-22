#include <iostream>
#include <string>

int main() {
    int age = 0;
    std::string card = "";
    std::cin >> age >> card;

    if (age < 6 || age >= 75 || card == "staff") {
        std::cout << "Free\n";
    } else {
        std::cout << "Pay\n";
    }

    return 0;
}
