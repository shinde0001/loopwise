#include <iostream>
#include <string>

template <int Limit>
class Alarm {
public:
    void check(int value) {
        if (value > Limit) {
            ++alarms_;
        }
    }
    int alarms() const { return alarms_; }

private:
    int alarms_ = 0;
};

int main() {
    Alarm<60> wind;
    Alarm<40> snow;
    std::string sensor;
    int value = 0;
    while (std::cin >> sensor >> value) {
        if (sensor == "wind") {
            wind.check(value);
        } else if (sensor == "snow") {
            snow.check(value);
        }
    }
    std::cout << "wind alarms: " << wind.alarms() << "\n";
    std::cout << "snow alarms: " << snow.alarms() << "\n";
    return 0;
}
