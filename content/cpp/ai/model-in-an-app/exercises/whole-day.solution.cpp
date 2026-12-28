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
    int asked = 0;
    int refused = 0;
    int second = 0;
    std::string text;
    while (std::getline(std::cin, text)) {
        ++asked;
        std::optional<float> x = prepare(text);
        if (!x) {
            ++refused;
            std::cout << "refused\n";
            continue;
        }
        float minutes = weight * *x + bias;
        if (minutes < 0 || minutes > 20) {
            std::cout << "queue " << minutes << ": person\n";
        } else if (minutes >= 8) {
            ++second;
            std::cout << "queue " << minutes << ": second gate\n";
        } else {
            std::cout << "queue " << minutes << ": one gate\n";
        }
    }
    std::cout << "asked " << asked << ", refused " << refused << ", second gate " << second << "\n";
    return 0;
}
