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

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    std::string word;
    while (std::cin >> word) {
        if (word == "cabin") {
            fleet.push_back(std::make_unique<Cabin>());
        } else if (word == "gondola") {
            fleet.push_back(std::make_unique<Gondola>());
        }
    }
    int total = 0;
    for (const auto& car : fleet) {
        std::cout << car->kind() << ": " << car->seats() << "\n";
        total += car->seats();
    }
    std::cout << "total: " << total << "\n";
    return 0;
}
