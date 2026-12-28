#include <iomanip>
#include <iostream>
#include <optional>
#include <string>

std::optional<float> prepare(const std::string& text) {
    std::size_t used = 0;
    float visitors = 0;
    try {
        visitors = std::stof(text, &used);
    } catch (const std::exception&) {
        return std::nullopt;
    }
    if (used != text.size() || !(visitors >= 100 && visitors <= 400)) {
        return std::nullopt;
    }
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
