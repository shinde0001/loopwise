#include <concepts>
#include <iostream>
#include <string>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
};

template <typename S>
concept Calibrated = Sensor<S> && requires(const S& s) {
    { s.offset() } -> std::convertible_to<double>;
};

struct Wind {
    int read() const { return 62; }
};

struct Thermometer {
    double read() const { return -2.5; }
    double offset() const { return 0.3; }
};

template <Sensor S>
class Station {
public:
    explicit Station(S sensor) : sensor_(sensor) {}
    double raw() const { return sensor_.read(); }
    double corrected() const requires Calibrated<S> { return sensor_.read() + sensor_.offset(); }

private:
    S sensor_;
};

int main() {
    Station summit{Wind{}};
    Station lake{Thermometer{}};
    std::cout << summit.raw() << " " << lake.raw() << " " << lake.corrected() << "\n";
    return 0;
}
