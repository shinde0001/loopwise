#include <iomanip>
#include <iostream>
#include <optional>
#include <string>

std::optional<float> prepare(const std::string& text) {
    float visitors = std::stof(text);
    return (visitors - 250) / 100;
}

int main() {
    std::string text;
    std::getline(std::cin, text);
    std::optional<float> x = prepare(text);
    if (x) {
        std::cout << std::fixed << std::setprecision(2) << "x " << *x << "\n";
    } else {
        std::cout << "refused\n";
    }
    return 0;
}
