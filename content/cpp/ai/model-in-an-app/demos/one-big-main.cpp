#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

int main() {
    const std::vector<std::string> requests = {"300", "3OO", "4000", ""};
    std::cout << std::fixed << std::setprecision(1);
    for (const std::string& text : requests) {
        float visitors = 0;
        try {
            visitors = std::stof(text);
        } catch (const std::exception&) {
            visitors = 0;
        }
        float x = (visitors - 250) / 100;
        std::cout << "\"" << text << "\" -> " << 2 * x + 6 << " minutes\n";
    }
    return 0;
}
