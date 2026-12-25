#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void check_cabin(int number, int wind) {
    auto c = std::make_unique<Cabin>(number);
    if (wind > 60) {
        std::cout << "Cabin " << c->number_ << ": too windy\n";
        return;
    }
    std::cout << "Cabin " << c->number_ << ": checked\n";
}

int main() {
    check_cabin(3, 20);
    check_cabin(7, 75);
    return 0;
}
