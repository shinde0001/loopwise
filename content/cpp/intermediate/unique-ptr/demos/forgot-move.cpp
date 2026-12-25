#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void to_workshop(std::unique_ptr<Cabin> c) {
    std::cout << "Cabin " << c->number_ << " in the workshop\n";
}

int main() {
    auto mine = std::make_unique<Cabin>(2);
    to_workshop(mine);
    return 0;
}
