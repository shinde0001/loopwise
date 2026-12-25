#include <iostream>
#include <stdexcept>
#include <string>

class Lamp {
public:
    explicit Lamp(const std::string& name) : name_(name) {
        std::cout << name_ << " on\n";
    }
    ~Lamp() {
        std::cout << name_ << " off\n";
    }

private:
    std::string name_;
};

int read_sensor() {
    Lamp busy("sensor lamp");
    throw std::runtime_error("sensor is silent");
    std::cout << "never printed\n";
    return 0;
}

int main() {
    try {
        Lamp room("room lamp");
        read_sensor();
        std::cout << "never printed either\n";
    } catch (const std::runtime_error& e) {
        std::cout << "Caught: " << e.what() << "\n";
    }
    return 0;
}
