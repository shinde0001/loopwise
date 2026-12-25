#include <iostream>
#include <string>

template <typename T>
struct Reading {
    std::string station;
    T value{};
};

int main() {
    Reading<int> wind{"valley", 35};
    Reading<double> temperature{"summit", -8.5};
    Reading<std::string> message{"summit", "door 3 slow"};
    std::cout << wind.station << ": " << wind.value << "\n";
    std::cout << temperature.station << ": " << temperature.value << "\n";
    std::cout << message.station << ": " << message.value << "\n";
    return 0;
}
