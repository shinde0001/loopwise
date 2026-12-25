#include <string>
#include <vector>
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
    std::vector<SensorPtr> running;
    std::string order;
    int id = 0;
    while (std::cin >> order >> id) {
        if (order == "start") {
            SensorPtr s(sensor_open(id));
            if (!s) {
                std::cout << "no free sensor for " << id << "\n";
                continue;
            }
            running.push_back(std::move(s));
        } else if (order == "stop") {
            bool found = false;
            for (std::size_t i = 0; i < running.size(); ++i) {
                if (running[i]->id == id) {
                    running.erase(running.begin() + static_cast<long>(i));
                    found = true;
                    break;
                }
            }
            if (!found) {
                std::cout << "sensor " << id << " is not running\n";
            }
        }
    }
    std::cout << running.size() << " running\n";
    return 0;
}
