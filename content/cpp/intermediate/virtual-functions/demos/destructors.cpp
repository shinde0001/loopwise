#include <iostream>
#include <memory>

class Car {
public:
    virtual ~Car() { std::cout << "Car: gone\n"; }
};

class GoodsCar : public Car {
public:
    ~GoodsCar() override { std::cout << "GoodsCar: gone\n"; }
};

int main() {
    std::unique_ptr<Car> p = std::make_unique<GoodsCar>();
    std::cout << "end of main\n";
    return 0;
}
