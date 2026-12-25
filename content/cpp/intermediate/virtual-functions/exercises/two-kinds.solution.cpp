#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string kind() const { return "car"; }
    virtual int max_guests() const { return 8; }
};

class GoodsCar : public Car {
public:
    std::string kind() const override { return "goods car"; }
    int max_guests() const override { return 2; }
};

class RescueCar : public Car {
public:
    std::string kind() const override { return "rescue car"; }
    int max_guests() const override { return 3; }
};

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    std::string word;
    while (std::cin >> word) {
        if (word == "car") {
            fleet.push_back(std::make_unique<Car>());
        } else if (word == "goods") {
            fleet.push_back(std::make_unique<GoodsCar>());
        } else if (word == "rescue") {
            fleet.push_back(std::make_unique<RescueCar>());
        } else {
            std::cout << "unknown: " << word << "\n";
        }
    }
    int total = 0;
    for (const auto& car : fleet) {
        std::cout << car->kind() << ": " << car->max_guests() << "\n";
        total += car->max_guests();
    }
    std::cout << "total: " << total << " guests\n";
    return 0;
}
