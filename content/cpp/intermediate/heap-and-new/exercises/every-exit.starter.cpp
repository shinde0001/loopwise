#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void inspect(int number, int wind) {
    Cabin* c = new Cabin(number);
    if (number < 1 || number > 12) {
        std::cout << number << ": no such cabin\n";
        return;
    }
    if (wind > 60) {
        std::cout << "Cabin " << c->number_ << ": too windy, stays in the hall\n";
        return;
    }
    std::cout << "Cabin " << c->number_ << ": goes out\n";
    delete c;
}

int main() {
    int number = 0;
    int wind = 0;
    while (std::cin >> number >> wind) {
        inspect(number, wind);
    }
    return 0;
}
