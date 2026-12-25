#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    int number = 0;
    while (std::cin >> number) {
        Cabin* c = new Cabin(number);
        if (c->number_ == 13) {
            std::cout << "Cabin 13 is not used\n";
            continue;
        }
        std::cout << "Cabin " << c->number_ << " is ready\n";
        delete c;
    }
    return 0;
}
