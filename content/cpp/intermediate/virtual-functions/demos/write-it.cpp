#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Car {
public:
    virtual ~Car() = default;
    virtual int seats() const { return 8; }
    virtual std::string kind() const { return "car"; }
};

class RescueCar : public Car {
public:
    int seats() const override { return 3; }
    std::string kind() const override { return "rescue car"; }
};

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    fleet.push_back(std::make_unique<Car>());
    fleet.push_back(std::make_unique<RescueCar>());
    fleet.push_back(std::make_unique<Car>());
    int total = 0;
    for (const auto& car : fleet) {
        std::cout << car->kind() << ": " << car->seats() << " seats\n";
        total += car->seats();
    }
    std::cout << "total: " << total << "\n";
    return 0;
}
