#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

int main() {
    std::vector<int> winds = {35, 40};
    for (std::string text : {"1", "abc", "5"}) {
        try {
            int n = std::stoi(text);
            int wind = winds.at(n);
            std::cout << n << ": " << wind << "\n";
        } catch (const std::exception& e) {
            std::cout << text << " failed: " << e.what() << "\n";
        }
    }
    return 0;
}
