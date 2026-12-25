#include <functional>
#include <iostream>
#include <vector>

class WindSensor {
public:
    void on_alarm(std::function<void(int)> listener) {
        listeners_.push_back(listener);
    }

    void measure(int speed) {
        if (speed > 60) {
            for (const auto& listener : listeners_) {
                listener(speed);
            }
        }
    }

private:
    std::vector<std::function<void(int)>> listeners_;
};

int main() {
    WindSensor sensor;
    sensor.on_alarm([](int speed) { std::cout << "Display: wind " << speed << "\n"; });
    sensor.on_alarm([](int) { std::cout << "Brake: slow down\n"; });
    sensor.measure(40);
    sensor.measure(75);
    return 0;
}
