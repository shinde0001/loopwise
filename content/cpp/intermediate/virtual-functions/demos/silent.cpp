#include <iostream>
#include <string>

class Car {
public:
    virtual ~Car() = default;
    virtual std::string label() const { return "Car"; }
};

class GoodsCar : public Car {
public:
    std::string label() { return "Goods car"; }   // no override
};

int main() {
    GoodsCar g;
    const Car& c = g;
    std::cout << c.label() << "\n";
    return 0;
}
