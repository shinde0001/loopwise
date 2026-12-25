#include <iostream>
#include <string>

class Car {
public:
    Car(int number, int seats) : number_(number), seats_(seats) {}

    bool board(int n) {
        if (n < 1 || guests_ + n > seats_) {
            return false;
        }
        guests_ += n;
        return true;
    }
    int guests() const { return guests_; }
    int seats() const { return seats_; }
    std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
};

class HeatedCar : public Car {
public:
    HeatedCar(int number, int seats, int degrees) : Car(number, seats), degrees_(degrees) {}

    bool set_heat(int degrees) {
        if (degrees < 5 || degrees > 25) {
            return false;
        }
        degrees_ = degrees;
        return true;
    }
    int heat() const { return degrees_; }

private:
    int degrees_ = 0;
};

int main() {
    HeatedCar car(4, 6, 18);
    std::string order;
    int n = 0;
    while (std::cin >> order >> n) {
        if (order == "board") {
            std::cout << (car.board(n) ? "ok" : "refused") << "\n";
        }
        if (order == "heat") {
            std::cout << (car.set_heat(n) ? "ok" : "refused") << "\n";
        }
    }
    std::cout << car.label() << ": " << car.guests() << " guests, " << car.heat() << " degrees\n";
    return 0;
}
