#include <array>
#include <iostream>
#include <memory>

struct Sensor {
    int id = 0;
    bool open = false;
};
std::array<Sensor, 3> pool{};
Sensor* sensor_open(int id) {
    for (Sensor& s : pool) {
        if (!s.open) {
            s = Sensor{id, true};
            std::cout << "lib: sensor " << id << " open\n";
            return &s;
        }
    }
    return nullptr;
}
int sensor_read(const Sensor* s) {
    return s->id * 10;
}
void sensor_close(Sensor* s) {
    std::cout << "lib: sensor " << s->id << " closed\n";
    s->open = false;
}
void sensor_report() {
    int open = 0;
    for (const Sensor& s : pool) {
        if (s.open) {
            ++open;
        }
    }
    std::cout << "lib: " << open << " still open\n";
}

struct CloseSensor {
    void operator()(Sensor* s) const {
        sensor_close(s);
    }
};

using SensorPtr = std::unique_ptr<Sensor, CloseSensor>;

int main() {
    SensorPtr a(sensor_open(1));
    SensorPtr b(sensor_open(2));
    SensorPtr c(sensor_open(3));
    SensorPtr d(sensor_open(4));
    if (!d) {
        std::cout << "no free sensor for 4\n";
    }
    return 0;
}
