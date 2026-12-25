#include <iostream>
#include <string>

class Car {
public:
    explicit Car(int number) : number_(number) {}
    std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
};

class GoodsCar : public Car {
public:
    GoodsCar(int number, int max_kg) : Car(number), max_kg_(max_kg) {}
    std::string label() const {
        return Car::label() + " (goods, " + std::to_string(max_kg_) + " kg)";
    }

private:
    int max_kg_ = 0;
};

void announce(const Car& c) {
    std::cout << c.label() << " is leaving\n";
}

int main() {
    GoodsCar g(7, 500);
    std::cout << g.label() << "\n";
    announce(g);
    return 0;
}
