#include <iostream>
#include <memory>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {}
    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\n"; }
};

void show(const Cabin& c) {
    std::cout << "Cabin " << c.number_ << " looks fine\n";
}

int main() {
    auto mine = std::make_unique<Cabin>(5);
    show(*mine);
    show(*mine);
    std::cout << "Still mine: " << mine->number_ << "\n";
    return 0;
}
