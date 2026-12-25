#include <concepts>
#include <iostream>
#include <string>

template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
    { s.name() } -> std::convertible_to<std::string>;
};

struct Wind {
    int read() const { return 62; }
    std::string name() const { return "wind"; }
};

struct Door {
    bool open() const { return true; }
    std::string name() const { return "gate 3"; }
};

static_assert(Sensor<Wind>);
static_assert(Sensor<Door>, "a Door must be usable as a Sensor");

int main() {
    std::cout << "All sensors checked\n";
    return 0;
}
