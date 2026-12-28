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
    float weight = 0;
    float bias = 0;
    std::cin >> weight >> bias >> std::ws;
    std::cout << std::fixed << std::setprecision(1);
    std::string text;
    while (std::getline(std::cin, text)) {
        std::optional<float> x = prepare(text);
        if (!x) {
            std::cout << "refused\n";
            continue;
        }
        float minutes = weight * *x + bias;
        std::cout << "queue " << minutes << "\n";  // Not finished: decide, and print the totals.
    }
    return 0;
}
