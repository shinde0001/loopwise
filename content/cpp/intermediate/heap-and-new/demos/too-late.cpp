#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
};

int main() {
    Cabin* c = new Cabin(4);
    delete c;
    std::cout << "Cabin " << c->number_ << " is ready\n";
    return 0;
}
