#include <compare>
#include <iostream>
#include <stdexcept>
#include <vector>

class Celsius {
public:
    explicit Celsius(int value) : value_(value) {
        if (value < -273) {
            throw std::invalid_argument("impossible");
        }
    }
    int value() const { return value_; }
    auto operator<=>(const Celsius&) const = default;

private:
    int value_ = 0;
};

int main() {
    std::vector<Celsius> readings;
    int n = 0;
    while (std::cin >> n) {
        try {
            Celsius c(n);
            readings.push_back(c);
            std::cout << c.value() << " C\n";
        } catch (const std::invalid_argument& e) {
            std::cout << n << ": " << e.what() << "\n";
        }
    }
    if (readings.empty()) {
        std::cout << "No readings\n";
    } else {
        Celsius coldest = readings[0];
        for (const Celsius& c : readings) {
            if (c < coldest) {
                coldest = c;
            }
        }
        std::cout << "Coldest: " << coldest.value() << " C\n";
    }
    return 0;
}
