#include <iostream>
#include <stdexcept>
#include <string>

class BusyGuard {
public:
    explicit BusyGuard(bool& busy) : busy_(busy) { busy_ = true; }
    ~BusyGuard() { busy_ = false; }
    BusyGuard(const BusyGuard&) = delete;
    BusyGuard& operator=(const BusyGuard&) = delete;

private:
    bool& busy_;
};

class Sensor {
public:
    int read(const std::string& text) {
        if (busy_) {
            throw std::runtime_error("sensor busy");
        }
        BusyGuard guard(busy_);
        return std::stoi(text);
    }

private:
    bool busy_ = false;
};

int main() {
    Sensor sensor;
    std::string text;
    while (std::cin >> text) {
        try {
            std::cout << sensor.read(text) << "\n";
        } catch (const std::exception& e) {
            std::cout << text << ": " << e.what() << "\n";
        }
    }
    return 0;
}
