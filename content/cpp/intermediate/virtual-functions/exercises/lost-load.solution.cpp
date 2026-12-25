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

class GoodsCar : public Car {
public:
    GoodsCar(int number, int max_kg) : Car(number), max_kg_(max_kg) {}
    std::string label() const override {
        return "Goods car " + std::to_string(number()) + ", " + std::to_string(max_kg_) + " kg";
    }

private:
    int max_kg_ = 0;
};

void show(const Car& c) {
    std::cout << c.label() << "\n";
}

int main() {
    std::vector<std::unique_ptr<Car>> fleet;
    std::string kind;
    int number = 0;
    while (std::cin >> kind >> number) {
        if (kind == "goods") {
            fleet.push_back(std::make_unique<GoodsCar>(number, 500));
        } else {
            fleet.push_back(std::make_unique<Car>(number));
        }
    }
    for (const auto& car : fleet) {
        show(*car);
    }
    std::cout << fleet.size() << " cars\n";
    return 0;
}
