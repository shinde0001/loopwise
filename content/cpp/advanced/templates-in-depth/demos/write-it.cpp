#include <iostream>
#include <string>

template <typename T, int Limit = 50>
class Alarm {
public:
    void check(T value) {
        if (value > Limit) {
            ++alarms_;
        }
    }
    int alarms() const { return alarms_; }

private:
    int alarms_ = 0;
};

int main() {
    Alarm<int, 60> wind;
    for (int w : {40, 65, 62, 58}) {
        wind.check(w);
    }
    Alarm<double> heat;
    heat.check(51.5);
    std::cout << "Wind alarms: " << wind.alarms() << "\n";
    std::cout << "Heat alarms: " << heat.alarms() << "\n";
    return 0;
}
