#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const { return "car"; }
    virtual int seats() const { return 8; }
};

class Cabin : public Car {
public:
    std::string kind() const override { return "cabin"; }
    int seats() const override { return 8; }
};

class Gondola : public Car {
public:
    std::string kind() const override { return "gondola"; }
    // seats: forgotten
};

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    fleet.push_back(std::make_unique<Cabin>());
    fleet.push_back(std::make_unique<Gondola>());
    fleet.push_back(std::make_unique<Car>());
    for (const auto& car : fleet) {
        std::cout << car->kind() << ": " << car->seats() << " seats\n";
    }
    return 0;
}
