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
    int id = 0;
    while (std::cin >> id) {
        SensorPtr s(sensor_open(id));
        if (id == 13) {
            std::cout << "sensor 13 is not used\n";
            continue;
        }
        std::cout << "sensor " << id << ": " << sensor_read(s.get()) << "\n";
    }
    sensor_report();
    return 0;
}
