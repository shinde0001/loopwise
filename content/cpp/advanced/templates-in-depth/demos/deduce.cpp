#include <iostream>
#include <string>
#include <utility>
#include <vector>

template <typename T>
class Reading {
public:
    Reading(std::string sensor, T value) : sensor_(std::move(sensor)), value_(value) {}
    T value() const { return value_; }

private:
    std::string sensor_;
    T value_;
};

int main() {
    std::vector winds = {40, 55, 62};
    std::pair gust{"Summit", 71};
    Reading temperature{"Lake", -2.5};
    Reading door{"Gate 3", true};
    std::cout << winds.size() << " " << gust.second << " " << temperature.value() << " " << door.value() << "\n";
    return 0;
}
