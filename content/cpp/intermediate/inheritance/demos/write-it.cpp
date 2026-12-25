#include <iostream>
#include <string>

class Car {
public:
    Car(int number, int seats) : number_(number), seats_(seats) {}
    int number() const { return number_; }
    int seats() const { return seats_; }

private:
    int number_ = 0;
    int seats_ = 0;
};

class RescueCar : public Car {
public:
    RescueCar(int number, int seats, int stretchers)
        : Car(number, seats), stretchers_(stretchers) {}
    int stretchers() const { return stretchers_; }

private:
    int stretchers_ = 0;
};

int main() {
    RescueCar r(9, 4, 2);
    std::cout << "Car " << r.number() << ": " << r.seats() << " seats, "
              << r.stretchers() << " stretchers\n";
    return 0;
}
