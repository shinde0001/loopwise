#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const = 0;
    virtual int seats() const = 0;
};

class Cabin : public Car {
public:
    std::string kind() const override { return "cabin"; }
    int seats() const override { return 8; }
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
    int seats() const override { return 4; }
};

void report(const Car& c) {
    std::cout << c.kind() << ": " << c.seats() << " seats\n";
}

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    fleet.push_back(std::make_unique<Cabin>());
    fleet.push_back(std::make_unique<Gondola>());
    for (const auto& car : fleet) {
        report(*car);
    }
    return 0;
}
