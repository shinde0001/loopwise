#include <string>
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
    std::shared_ptr<Sensor> control;
    std::shared_ptr<Sensor> workshop;
    std::string order;
    while (std::cin >> order) {
        if (order == "watch") {
            int id = 0;
            std::cin >> id;
            std::shared_ptr<Sensor> s(sensor_open(id), sensor_close);
            control = s;
            workshop = s;
        } else if (order == "control") {
            control.reset();
        } else if (order == "workshop") {
            workshop.reset();
        } else if (order == "show") {
            std::cout << "control " << (control ? control->id : 0) << ", workshop " << (workshop ? workshop->id : 0) << "\n";
        }
    }
    control.reset();
    workshop.reset();
    sensor_report();
    return 0;
}
