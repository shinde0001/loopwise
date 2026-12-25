#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

Cabin* make_cabin(int number) {
    Cabin* c = new Cabin(number);
    return c;
}

void show(Cabin* c) {
    std::cout << "Cabin " << c->number_ << " is ready\n";
    delete c;
}

int main() {
    int number = 0;
    while (std::cin >> number) {
        Cabin* c = make_cabin(number);
        show(c);
        delete c;
    }
    return 0;
}
