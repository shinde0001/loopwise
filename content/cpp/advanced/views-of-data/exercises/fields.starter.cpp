#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string line;
    while (std::cin >> line) {
        std::cout << line << "\n";
    }
    return 0;
}
