#include <iostream>

struct Cabin {
    int number_ = 0;
    int guests_ = 0;
    Cabin(int number, int guests) : number_(number), guests_(guests) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    int number = 0;
    int guests = 0;
    while (std::cin >> number >> guests) {
        Cabin* c = new Cabin(number, guests);
        delete c;
        std::cout << "Cabin " << c->number_ << ": " << c->guests_ << " guests\n";
    }
    return 0;
}
