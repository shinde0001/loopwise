#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string label() const { return "Car"; }
};

class GoodsCar : public Car {
public:
    std::string label() const override { return "Goods car"; }
};

void by_reference(const Car& c) {
    std::cout << "reference: " << c.label() << "\n";
}

void by_value(Car c) {
    std::cout << "copy: " << c.label() << "\n";
}

int main() {
    GoodsCar g;
    by_reference(g);
    by_value(g);
    return 0;
}
