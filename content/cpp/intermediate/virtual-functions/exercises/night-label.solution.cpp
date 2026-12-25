#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Car {
public:
    explicit Car(int number) : number_(number) {}
    virtual ~Car() = default;

    int number() const { return number_; }
    virtual std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
};

class NightCar : public Car {
public:
    explicit NightCar(int number) : Car(number) {}
    std::string label() const override { return "Night car " + std::to_string(number()) + " (lamps on)"; }
};

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    std::string kind;
    int number = 0;
    while (std::cin >> kind >> number) {
        if (kind == "night") {
            fleet.push_back(std::make_unique<NightCar>(number));
        } else {
            fleet.push_back(std::make_unique<Car>(number));
        }
    }
    for (const auto& car : fleet) {
        std::cout << car->label() << "\n";
    }
    return 0;
}
