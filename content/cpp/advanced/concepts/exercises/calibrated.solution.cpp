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
    int speed = 0;
    int read() const { return speed; }
    std::string name() const { return "wind"; }
};

struct Thermometer {
    double value = 0;
    double correction = 0;
    double read() const { return value; }
    std::string name() const { return "lake"; }
    double offset() const { return correction; }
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
    std::string kind;
    while (std::cin >> kind) {
        if (kind == "wind") {
            int speed = 0;
            std::cin >> speed;
            report(Wind{speed});
        } else if (kind == "lake") {
            double value = 0;
            double correction = 0;
            std::cin >> value >> correction;
            report(Thermometer{value, correction});
        }
    }
    return 0;
}
