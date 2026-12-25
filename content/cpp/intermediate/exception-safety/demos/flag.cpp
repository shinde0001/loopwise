#include <iostream>
#include <stdexcept>
#include <string>

class Sensor {
public:
    int read(const std::string& text) {
        if (busy_) {
            throw std::runtime_error("sensor busy");
        }
        busy_ = true;
        int value = std::stoi(text);
        busy_ = false;
        return value;
    }

private:
    bool busy_ = false;
};

int main() {
    Sensor sensor;
    for (std::string text : {"35", "storm", "40"}) {
        try {
            std::cout << sensor.read(text) << "\n";
        } catch (const std::exception& e) {
            std::cout << text << ": " << e.what() << "\n";
        }
    }
    return 0;
}
