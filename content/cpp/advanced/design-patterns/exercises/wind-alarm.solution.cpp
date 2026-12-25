#include <functional>
#include <iostream>
#include <vector>

class WindSensor {
public:
    void on_alarm(std::function<void(int)> listener) {
        listeners_.push_back(listener);
    }

    void measure(int speed) {
        if (speed <= 60) {
            return;
        }
        alarms_++;
        for (const auto& listener : listeners_) {
            listener(speed);
        }
    }

    int alarms() const { return alarms_; }

private:
    std::vector<std::function<void(int)>> listeners_;
    int alarms_ = 0;
};

int main() {
    WindSensor sensor;
    sensor.on_alarm([](int speed) { std::cout << "Display: wind " << speed << "\n"; });
    sensor.on_alarm([](int speed) {
        if (speed > 80) {
            std::cout << "Brake: stop the cabins\n";
        } else {
            std::cout << "Brake: slow down\n";
        }
    });
    int speed = 0;
    while (std::cin >> speed) {
        sensor.measure(speed);
    }
    std::cout << "Alarms: " << sensor.alarms() << "\n";
    return 0;
}
