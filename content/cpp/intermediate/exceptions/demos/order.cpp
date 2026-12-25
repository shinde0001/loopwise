#include <iostream>
#include <stdexcept>
#include <string>

int main() {
    try {
        int n = std::stoi("abc");
        std::cout << n << "\n";
    } catch (const std::exception& e) {
        std::cout << "Something went wrong\n";
    } catch (const std::invalid_argument& e) {
        std::cout << "Not a number\n";
    }
    return 0;
}
