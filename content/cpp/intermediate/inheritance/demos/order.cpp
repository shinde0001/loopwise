#include <iostream>

class Car {
public:
    Car() { std::cout << "Car: made\n"; }
    ~Car() { std::cout << "Car: gone\n"; }
};

class GoodsCar : public Car {
public:
    GoodsCar() { std::cout << "GoodsCar: made\n"; }
    ~GoodsCar() { std::cout << "GoodsCar: gone\n"; }
};

int main() {
    std::cout << "start\n";
    {
        GoodsCar g;
        std::cout << "working\n";
    }
    std::cout << "end\n";
    return 0;
}
