#include <iostream>
#include <string>

class Car {
public:
    explicit Car(int number) : number_(number) {}
    virtual ~Car() = default;
    virtual std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
};

class RescueCar : public Car {
public:
    explicit RescueCar(int number) : Car(number) {}
    std::string label() const override { return Car::label() + " (rescue)"; }
};

void show(const Car& c) {
    std::cout << c.label() << "\n";
}

int main() {
    RescueCar r(9);
    show(r);
    return 0;
}
