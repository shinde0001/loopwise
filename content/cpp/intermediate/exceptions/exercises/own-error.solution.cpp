#include <iostream>
#include <stdexcept>
#include <string>

class SensorError : public std::runtime_error {
public:
    explicit SensorError(const std::string& message) : std::runtime_error(message) {}
};

int read_value(const std::string& sensor, int value) {
    if (sensor != "wind" && sensor != "temp") {
        throw std::invalid_argument("unknown sensor " + sensor);
    }
    if (value == -999) {
        throw SensorError(sensor + " sends -999");
    }
    return value;
}

int main() {
    std::string sensor;
    int value = 0;
    while (std::cin >> sensor >> value) {
        try {
            int good = read_value(sensor, value);
            std::cout << sensor << ": " << good << "\n";
        } catch (const SensorError& e) {
            std::cout << "Sensor problem: " << e.what() << "\n";
        } catch (const std::invalid_argument& e) {
            std::cout << "Input problem: " << e.what() << "\n";
        }
    }
    return 0;
}
