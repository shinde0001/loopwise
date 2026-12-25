#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Sensor {
public:
    virtual ~Sensor() = default;
    virtual std::string name() const = 0;
    virtual int value() const = 0;
};

class WindSensor : public Sensor {
public:
    std::string name() const override { return "wind"; }
    int value() const override { return 35; }
};

class SnowSensor : public Sensor {
public:
    std::string name() const override { return "snow"; }
    int value() const override { return 120; }
};

int main() {
    std::vector<std::unique_ptr<Sensor>> sensors;
    sensors.push_back(std::make_unique<WindSensor>());
    sensors.push_back(std::make_unique<SnowSensor>());
    for (const auto& s : sensors) {
        std::cout << s->name() << " = " << s->value() << "\n";
    }
    return 0;
}
