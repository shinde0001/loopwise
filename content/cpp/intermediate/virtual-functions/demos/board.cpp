#include <iostream>
#include <string>

class Car {
public:
    explicit Car(int number) : number_(number) {}
    int number() const { return number_; }
    std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
};

class GoodsCar : public Car {
public:
    GoodsCar(int number, int max_kg) : Car(number), max_kg_(max_kg) {}
    std::string label() const {
        return "Goods car " + std::to_string(number()) + ", " + std::to_string(max_kg_) + " kg";
    }

private:
    int max_kg_ = 0;
};

void show(const Car& c) {
    std::cout << c.label() << "\n";
}

int main() {
    Car c(3);
    GoodsCar g(7, 500);
    std::cout << g.label() << "\n";
    show(c);
    show(g);
    return 0;
}
