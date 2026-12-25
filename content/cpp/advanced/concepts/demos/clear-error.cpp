#include <concepts>
#include <iostream>
#include <string>
#include <vector>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
};

struct Wind {
    int read() const { return 62; }
};

struct Snow {
    std::string read() const { return "12 cm"; }
};

template <Sensor S>
double average(const std::vector<S>& sensors) {
    double total = 0;
    for (const S& s : sensors) {
        total += s.read();
    }
    return total / sensors.size();
}

int main() {
    std::vector<Wind> winds = {Wind{}, Wind{}};
    std::vector<Snow> snow = {Snow{}};
    std::cout << average(winds) << "\n";
    std::cout << average(snow) << "\n";
    return 0;
}
