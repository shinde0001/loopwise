#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
};

Cabin* order_cabin(int number) {
    return new Cabin(number);
}

void to_workshop(Cabin* c) {
    std::cout << "Cabin " << c->number_ << " in the workshop\n";
    delete c;
}

int main() {
    Cabin* c = order_cabin(2);
    to_workshop(c);
    delete c;
    return 0;
}
