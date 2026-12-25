#include <iostream>
#include <stdexcept>
#include <string>

class SensorError : public std::runtime_error {
public:
    explicit SensorError(const std::string& message) : std::runtime_error(message) {}
};

int read_wind(int raw) {
    if (raw == -999) {
        throw SensorError("the wind sensor sends -999");
    }
    return raw;
}

int main() {
    try {
        std::cout << read_wind(35) << "\n";
        std::cout << read_wind(-999) << "\n";
    } catch (const SensorError& e) {
        std::cout << "Sensor problem: " << e.what() << "\n";
    }
    return 0;
}
