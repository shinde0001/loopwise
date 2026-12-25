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

void check(int id) {
    Sensor* s = sensor_open(id);
    int value = sensor_read(s);
    if (value > 50) {
        std::cout << "sensor " << id << ": too high\n";
        return;
    }
    std::cout << "sensor " << id << ": " << value << "\n";
    sensor_close(s);
}

int main() {
    check(4);
    check(7);
    sensor_report();
    return 0;
}
