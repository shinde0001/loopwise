#include <iostream>
#include <string>

int main() {
    std::string order;
    int count = 0;
    while (std::cin >> order >> count) {
        std::cout << "Refused\n";
    }
    return 0;
}
