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
    std::string label() const { return "Car " + std::to_string(number_); }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
};

class GoodsCar : public Car {
public:
    GoodsCar(int number, int seats, int max_kg) : Car(number, seats), max_kg_(max_kg) {}

    bool load(int kg) {
        if (kg < 1 || load_kg_ + kg > max_kg_) {
            return false;
        }
        load_kg_ += kg;
        return true;
    }
    int load_kg() const { return load_kg_; }

private:
    int max_kg_ = 0;
    int load_kg_ = 0;
};

int main() {
    GoodsCar g(7, 2, 500);
    g.board(1);
    g.board(4);
    g.load(300);
    g.load(300);
    std::cout << g.label() << ": " << g.guests() << " guest, " << g.load_kg() << " kg\n";
    return 0;
}
