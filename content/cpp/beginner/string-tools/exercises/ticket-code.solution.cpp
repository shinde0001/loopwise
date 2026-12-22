#include <iostream>
#include <string>

int main() {
    std::string code;
    std::cin >> code;
    std::size_t dash = code.find('-');
    std::cout << "Station: " << code.substr(0, dash) << "\n";
    std::cout << "Number: " << code.substr(dash + 1) << "\n";
    return 0;
}
