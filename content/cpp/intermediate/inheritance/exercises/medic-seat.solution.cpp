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

class RescueCar : public Car {
public:
    RescueCar(int number, int seats) : Car(number, seats) {}

    bool board(int n) {
        if (guests() + n > seats() - 1) {
            return false;
        }
        return Car::board(n);
    }
};

int main() {
    RescueCar r(9, 4);
    int n = 0;
    while (std::cin >> n) {
        std::cout << (r.board(n) ? "ok" : "refused") << "\n";
    }
    std::cout << r.label() << ": " << r.guests() << " guests\n";
    return 0;
}
