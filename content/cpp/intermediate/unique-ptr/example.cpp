#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

std::unique_ptr<Cabin> order_cabin(int number) {
    auto c = std::make_unique<Cabin>(number);
    std::cout << "Cabin " << number << " ordered\n";
    return c;
}

void to_workshop(std::unique_ptr<Cabin> c) {
    std::cout << "Cabin " << c->number_ << " in the workshop\n";
}

int main() {
    std::unique_ptr<Cabin> mine = order_cabin(2);
    std::cout << "I own cabin " << mine->number_ << "\n";
    to_workshop(std::move(mine));
    if (!mine) {
        std::cout << "mine is empty now\n";
    }
    std::cout << "End of main\n";
    return 0;
}
