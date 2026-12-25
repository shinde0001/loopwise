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

// Write GoodsCar and RescueCar here.

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    std::string word;
    while (std::cin >> word) {
        if (word == "car") {
            fleet.push_back(std::make_unique<Car>());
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
