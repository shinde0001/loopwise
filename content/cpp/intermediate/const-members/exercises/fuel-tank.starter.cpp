#include <iostream>
#include <string>

int main() {
    std::string order;
    int litres = 0;
    while (std::cin >> order) {
        if (order != "show") {
            std::cin >> litres;
        }
    }
    return 0;
}
