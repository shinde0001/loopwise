#include <iostream>
#include <map>
#include <string>

int main() {
    std::string kind = "";
    while (std::cin >> kind) {
        if (kind == "wind") {
            int value = 0;
            std::cin >> value;
        } else if (kind == "status") {
            std::string value = "";
            std::cin >> value;
        }
    }
    std::cout << "wind: ?\n";
    std::cout << "status: ?\n";
    return 0;
}
