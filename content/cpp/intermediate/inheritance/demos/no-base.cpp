#include <iostream>

class Car {
public:
    explicit Car(int seats) : seats_(seats) {}
    int seats() const { return seats_; }

private:
    int seats_ = 0;
};

class GoodsCar : public Car {
public:
    explicit GoodsCar(int max_kg) : max_kg_(max_kg) {}

private:
    int max_kg_ = 0;
};

int main() {
    GoodsCar g(500);
    std::cout << g.seats() << "\n";
    return 0;
}
