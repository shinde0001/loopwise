#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

Cabin make_cabin(int number) {
    return Cabin(number);
}

void show(const Cabin& c) {
    std::cout << "Cabin " << c.number_ << " is ready\n";
}

int main() {
    int number = 0;
    while (std::cin >> number) {
        Cabin c = make_cabin(number);
        show(c);
    }
    return 0;
}
