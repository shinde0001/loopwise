#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

int main() {
    auto a = std::make_unique<Cabin>(4);
    auto b = std::move(a);
    std::cout << "b owns cabin " << b->number_ << "\n";
    std::cout << "a owns cabin " << a->number_ << "\n";
    return 0;
}
