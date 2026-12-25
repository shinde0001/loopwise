#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    auto a = std::make_unique<Cabin>(4);
    auto b = a;
    std::cout << b->number_ << "\n";
    return 0;
}
