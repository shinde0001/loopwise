#include <concepts>
#include <iostream>
#include <string>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
    { s.name() } -> std::convertible_to<std::string>;
};

template <typename S>
concept Calibrated = Sensor<S> && requires(const S& s) {
    { s.offset() } -> std::convertible_to<double>;
};

struct Wind {
    int read() const { return 62; }
    std::string name() const { return "wind"; }
};

struct Thermometer {
    double read() const { return -2.5; }
    std::string name() const { return "lake"; }
    double offset() const { return 0.3; }
};

template <Sensor S>
void report(const S& s) {
    std::cout << s.name() << ": " << s.read() << "\n";
}

template <Calibrated S>
void report(const S& s) {
    std::cout << s.name() << ": " << s.read() + s.offset() << " (calibrated)\n";
}

int main() {
    report(Wind{});
    report(Thermometer{});
    std::cout << "Wind is calibrated: " << Calibrated<Wind> << "\n";
    return 0;
}
