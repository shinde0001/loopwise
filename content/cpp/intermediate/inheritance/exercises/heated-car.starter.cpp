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

// Write the class HeatedCar here.

int main() {
    Car car(4, 6);   // make this a HeatedCar with 18 degrees
    std::string order;
    int n = 0;
    while (std::cin >> order >> n) {
        if (order == "board") {
            std::cout << (car.board(n) ? "ok" : "refused") << "\n";
        }
        // the order heat
    }
    std::cout << car.label() << ": " << car.guests() << " guests\n";
    return 0;
}
