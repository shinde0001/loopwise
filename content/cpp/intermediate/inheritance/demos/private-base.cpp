#include <iostream>
#include <string>

class Car {
public:
    explicit Car(int seats) : seats_(seats) {}
    int guests() const { return guests_; }

private:
    int seats_ = 0;
    int guests_ = 0;
};

class GoodsCar : public Car {
public:
    explicit GoodsCar(int seats) : Car(seats) {}
    void unload_all() {
        guests_ = 0;   // the goods car wants to empty the car
    }
};

int main() {
    GoodsCar g(2);
    g.unload_all();
    std::cout << g.guests() << "\n";
    return 0;
}
