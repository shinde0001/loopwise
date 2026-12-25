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

class GoodsCar : public Car {
public:
    GoodsCar(int number, int seats, int max_kg) : max_kg_(max_kg) {
        number_ = number;
        seats_ = seats;
    }

    bool load(int kg) {
        if (kg < 1 || load_kg_ + kg > max_kg_) {
            return false;
        }
        load_kg_ += kg;
        return true;
    }
    int free_seats() const { return seats_ - guests_; }
    int load_kg() const { return load_kg_; }

private:
    int max_kg_ = 0;
    int load_kg_ = 0;
};

int main() {
    GoodsCar g(7, 3, 400);
    std::string order;
    int n = 0;
    while (std::cin >> order >> n) {
        bool done = false;
        if (order == "board") {
            done = g.board(n);
        } else if (order == "load") {
            done = g.load(n);
        }
        std::cout << (done ? "ok" : "refused") << "\n";
    }
    std::cout << g.label() << ": " << g.free_seats() << " of " << g.seats() << " seats free, " << g.load_kg() << " kg\n";
    return 0;
}
