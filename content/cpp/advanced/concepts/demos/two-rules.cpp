#include <concepts>
#include <iostream>
#include <string>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
};

template <typename S>
concept Calibrated = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
    { s.offset() } -> std::convertible_to<double>;
};

struct Thermometer {
    double read() const { return -2.5; }
    double offset() const { return 0.3; }
};

template <Sensor S>
void report(const S& s) {
    std::cout << s.read() << "\n";
}

template <Calibrated S>
void report(const S& s) {
    std::cout << s.read() + s.offset() << " (calibrated)\n";
}

int main() {
    report(Thermometer{});
    return 0;
}
