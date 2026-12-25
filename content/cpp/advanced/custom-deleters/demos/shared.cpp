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

int main() {
    std::shared_ptr<Sensor> control(sensor_open(6), sensor_close);
    std::shared_ptr<Sensor> workshop = control;
    std::cout << "owners: " << control.use_count() << "\n";
    control.reset();
    std::cout << "control screen closed\n";
    workshop.reset();
    std::cout << "workshop screen closed\n";
    sensor_report();
    return 0;
}
