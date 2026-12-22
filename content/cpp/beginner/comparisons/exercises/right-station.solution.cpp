#include <iostream>
#include <string>

int main() {
    std::string planned = "";
    std::string shown = "";
    std::cin >> planned >> shown;

    std::cout << std::boolalpha;
    std::cout << "Right station: " << (planned == shown) << "\n";
    std::cout << "Same length: " << (planned.size() == shown.size()) << "\n";

    return 0;
}
