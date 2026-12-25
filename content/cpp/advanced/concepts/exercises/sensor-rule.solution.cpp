#include <concepts>
#include <iostream>
#include <string>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
    { s.name() } -> std::convertible_to<std::string>;
};

struct Wind {
    int speed = 0;
    int read() const { return speed; }
    std::string name() const { return "wind"; }
};

struct Snow {
    double depth = 0;
    double read() const { return depth; }
    std::string name() const { return "snow"; }
};

template <Sensor S>
void report(const S& s) {
    std::cout << s.name() << ": " << s.read() << "\n";
}

int main() {
    int speed = 0;
    double depth = 0;
    std::cin >> speed >> depth;
    report(Wind{speed});
    report(Snow{depth});
    return 0;
}
